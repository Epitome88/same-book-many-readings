// TEST BUILD ONLY (python3 tools/build.py --test). Never part of the public app.
// Testers: a feedback form, then a chat with the app owner, plus a button that opens
// claude.ai's own comment box on the part of the page they are looking at.
// Owner: every form note is a feedback session, with Open/Resolved filter, replies and status.
// Data (two writers never share a document):
//   feedback/<testerId>  {notes:[{tab,view,dev,w,task,issue,rate,t} | {kind:"msg",text,t}]}  written by that tester only
//   replies/<testerId>   {items:[{text,t}], resolved:{<noteT>:<time>}}                       written by the owner only
(function(){
"use strict";
const BUILD_DATE="__TEST_BUILD_DATE__";
const FB={db:null,user:null,me:null,owner:false,canWrite:null,comments:null,
  mine:{notes:[]},rep:{items:[],resolved:{}},all:{},allRep:{},
  got:false,filter:"open",cur:null,busy:false,open:false,draft:{},status:"",fallback:null};
const $=(t,a,txt)=>{const e=document.createElement(t);if(a)for(const k in a){if(k==="class")e.className=a[k];else e.setAttribute(k,a[k])}if(txt!=null)e.textContent=txt;return e};
const when=t=>{try{return new Date(t).toLocaleString([], {month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}catch(e){return ""}};
const short=id=>String(id||"").slice(-4);
const isNote=n=>n&&n.kind!=="msg";
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

// ---------- button and sheet ----------
const btn=$("button",{class:"fbbtn",id:"fbBtn","aria-haspopup":"dialog","aria-controls":"fbSheet"});
btn.append($("span",null,"Feedback"),$("span",{class:"fbdot",id:"fbDot",hidden:""}));
const sheet=$("section",{class:"fbsheet",id:"fbSheet",role:"dialog","aria-modal":"false","aria-labelledby":"fbTitle",hidden:""});
const x=$("button",{class:"fbx","aria-label":"Close feedback"},"\u00d7");
const head=$("h3",{id:"fbTitle"},"Feedback");
const sub=$("p",{class:"fbsub"},`Test version, built ${BUILD_DATE}. Your notes go only to the app's owner.`);
const body=$("div",{id:"fbBody"});
sheet.append(x,head,sub,body);
document.body.append(btn,sheet);
btn.addEventListener("click",()=>{FB.open?close():openSheet()});
x.addEventListener("click",close);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&FB.open)close()});
function openSheet(){FB.open=true;sheet.hidden=false;btn.setAttribute("aria-expanded","true");markSeen();render();const f=sheet.querySelector("textarea,select,button.fbx");if(f)f.focus()}
function close(){FB.open=false;sheet.hidden=true;btn.setAttribute("aria-expanded","false");btn.focus()}

// ---------- context sent with each note ----------
function ctx(){
  const t=document.querySelector('.tab[aria-selected="true"]');
  const ua=navigator.userAgent;const dev=(ua.match(/iPhone|iPad|Android|Macintosh|Windows|Linux|CrOS/)||["Other"])[0].replace("Macintosh","Mac");
  return {tab:t?t.textContent.trim():"",view:location.hash||"",dev,w:innerWidth};
}

// ---------- unread dot ----------
function unread(){
  if(FB.owner){const seen=lsGet("fbSeenOwner",0);let n=0;for(const id in FB.all)(FB.all[id].notes||[]).forEach(m=>{if(m.t>seen&&id!==FB.me)n++});return n}
  const seen=lsGet("fbSeen_"+FB.me,0);return (FB.rep.items||[]).filter(i=>i.t>seen).length;
}
function dot(){document.getElementById("fbDot").hidden=!(unread()>0)}
function markSeen(){ // always hides the dot, even with nothing new
  lsSet(FB.owner?"fbSeenOwner":"fbSeen_"+FB.me,Date.now());document.getElementById("fbDot").hidden=true;
}

// ---------- drafts survive re-renders ----------
document.addEventListener("input",e=>{const k=e.target&&e.target.dataset&&e.target.dataset.k;if(k&&sheet.contains(e.target))FB.draft[k]=e.target.value});
function field(tag,k,attrs){const e=$(tag,Object.assign({"data-k":k,id:"fb_"+k},attrs||{}));if(FB.draft[k]!=null)e.value=FB.draft[k];return e}

// ---------- render ----------
function render(){
  dot();
  if(!FB.open)return;
  const a=document.activeElement,ak=a&&a.dataset&&a.dataset.k,sel=ak&&a.selectionStart!=null?[a.selectionStart,a.selectionEnd]:null;
  body.textContent="";
  if(!FB.db){renderOffline();}
  else if(!FB.got){body.append($("p",{class:"fbnote"},FB.slow?"Still connecting. If this doesn't change, close and reopen the app.":"Connecting\u2026"))}
  else if(FB.owner)renderOwner();
  else renderTester();
  if(FB.status){const s=$("p",{class:"fbstatus",role:"status"},FB.status);body.append(s)}
  if(ak){const e=body.querySelector(`[data-k="${ak}"]`);if(e){e.focus();if(sel)try{e.setSelectionRange(sel[0],sel[1])}catch(_){}}}
}

function commentButton(){
  if(!FB.comments)return null;
  const wrap=$("div",{class:"fbpin"});
  const b=$("button",{class:"btn ghost",type:"button"},"Comment on the screen");
  const p=$("p",{class:"fbnote"},"Closes this box and opens a comment pinned to the part of the page you are looking at.");
  b.addEventListener("click",async()=>{
    const sec=[...document.querySelectorAll("main section, section")].find(s=>!s.hidden&&s.id&&s.id!=="fbSheet"&&s.getClientRects().length)||document.querySelector("header");
    close();
    try{const r=await FB.comments.openComposer({element:sec});if(!r||!r.opened){FB.status="The comment box didn't open. Use the comment button above the page instead.";render()}}
    catch(e){FB.status="Comments can't be opened from here. Use the comment button above the page instead.";render()}
  });
  wrap.append(b,p);return wrap;
}

function renderForm(){
  const f=$("form",{class:"fbform"});
  f.append($("label",{for:"fb_task"},"What were you trying to do?"),field("textarea","task",{rows:"2",maxlength:"1000"}));
  f.append($("label",{for:"fb_issue"},"What went wrong, or what should change?"),field("textarea","issue",{rows:"3",maxlength:"2000"}));
  const fs=$("fieldset",{class:"fbrate"});fs.append($("legend",null,"How easy was it? 1 = very hard, 5 = very easy"));
  for(let i=1;i<=5;i++){const id="fbR"+i;const r=$("input",{type:"radio",name:"fbrate",id,value:String(i)});if(String(FB.draft.rate)===String(i))r.checked=true;r.addEventListener("change",()=>{FB.draft.rate=i});const l=$("label",{for:id},String(i));fs.append(r,l)}
  f.append(fs);
  const c=ctx();f.append($("p",{class:"fbnote"},`Also sent: the tab you are on (${c.tab||"none"}), your screen width (${c.w}px) and device type (${c.dev}).`));
  const send=$("button",{class:"btn",type:"submit"},"Send note");f.append(send);
  f.addEventListener("submit",e=>{e.preventDefault();sendNote()});
  return f;
}

function renderTester(){
  const notes=FB.mine.notes||[];
  if(notes.length){
    const box=$("div",{class:"fbchat"});box.append($("h4",null,"Chat with the app owner"));
    box.append(timeline(FB.me,notes,FB.rep,null,false));
    const m=$("form",{class:"fbmsg"});const ta=field("textarea","msg",{rows:"2",maxlength:"1500","aria-label":"Message to the app owner"});
    m.append(ta,$("button",{class:"btn",type:"submit"},"Send message"));
    m.addEventListener("submit",e=>{e.preventDefault();sendMsg()});
    box.append(m,$("p",{class:"fbnote"},"For a new problem, use the form below so it is tracked on its own."));
    body.append(box);
  }else body.append($("p",{class:"fbnote"},"Tell the owner what was confusing, broken or missing. One problem per note works best."));
  if(FB.canWrite===false)body.append($("p",{class:"fbwarn"},"This copy is view-only for you, so notes can't be saved in the app. Write your note and use Copy, or use Comment on the screen."));
  body.append($("h4",null,notes.length?"Send another note":"Send a note"),renderForm());
  if(FB.fallback)body.append(fallbackBox(FB.fallback));
  const cb=commentButton();if(cb)body.append(cb);
}

function renderOffline(){
  body.append($("p",{class:"fbnote"},"Notes can't be saved here (you may be signed out). Write your note, then copy it or save it as a file and send it to the owner."));
  body.append(renderForm());if(FB.fallback)body.append(fallbackBox(FB.fallback));
}

function noteText(n){return `Same Book, Many Readings test (${BUILD_DATE})\nTab: ${n.tab}\nView: ${n.view}\nDevice: ${n.dev}, ${n.w}px\nTrying to: ${n.task}\nProblem: ${n.issue}\nEase (1-5): ${n.rate||"-"}\nTime: ${new Date(n.t).toString()}`}
function fallbackBox(n){
  const d=$("div",{class:"fbfall"});d.append($("p",null,"Your note wasn't saved in the app. Send it another way:"));
  const pre=$("pre",{class:"fbpre"},noteText(n));
  const c=$("button",{class:"btn",type:"button"},"Copy note");
  c.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(noteText(n));c.textContent="Copied"}catch(e){c.textContent="Select the text and copy it"}});
  const s=$("button",{class:"btn ghost",type:"button"},"Save as file");
  s.addEventListener("click",async()=>{try{const dl=window.claude?await claude.use("downloads"):null;if(!dl)throw 0;await dl.save({filename:"feedback.txt",data:noteText(n)});s.textContent="Saved"}catch(e){s.textContent="Can't save here; use Copy"}});
  d.append(pre,c,s);return d;
}

// one tester's notes + the owner's replies, in time order
function timeline(id,notes,rep,highlightT,ownerView){
  const items=[...(notes||[]).map(n=>({who:"t",n})),...((rep&&rep.items)||[]).map(r=>({who:"o",n:r}))].sort((a,b)=>a.n.t-b.n.t);
  const list=$("ol",{class:"fbtl"});
  if(!items.length)list.append($("li",{class:"fbnote"},"No messages yet."));
  items.forEach(({who,n})=>{
    const mine=ownerView?who==="o":who==="t";
    const li=$("li",{class:"fbb "+(mine?"me":"them")+(isNote(n)&&who==="t"&&n.t===highlightT?" hl":"")});
    const lab=$("span",{class:"fblab"},(mine?"You":ownerView?"Tester":"App owner")+" \u00b7 "+when(n.t));
    li.append(lab);
    if(who==="t"&&isNote(n)){
      li.append($("b",null,"Note"));
      if(n.task)li.append($("p",null,"Trying to: "+n.task));
      li.append($("p",null,"Problem: "+(n.issue||"")));
      li.append($("p",{class:"fbmeta"},`Ease ${n.rate||"-"}/5 \u00b7 ${n.tab||"?"} \u00b7 ${n.dev||"?"}, ${n.w||"?"}px`));
      if(rep&&rep.resolved&&rep.resolved[n.t])li.append($("span",{class:"fbres"},"\u2713 Resolved"));
    }else li.append($("p",null,n.text||""));
    list.append(li);
  });
  return list;
}

// ---------- owner ----------
function sessions(){
  const out=[];const testers=Object.keys(FB.all).filter(id=>(FB.all[id].notes||[]).some(isNote));
  const first=id=>Math.min(...FB.all[id].notes.filter(isNote).map(n=>n.t));
  testers.sort((a,b)=>first(a)-first(b));
  testers.forEach((id,i)=>{(FB.all[id].notes||[]).filter(isNote).forEach(n=>{
    const res=!!((FB.allRep[id]||{}).resolved||{})[n.t];
    out.push({id,num:i+1,n,res,key:id+":"+n.t});
  })});
  return out;
}
function renderOwner(){
  const all=sessions(),open=all.filter(s=>!s.res),done=all.filter(s=>s.res);
  if(!all.length){body.append($("p",{class:"fbnote"},"No feedback yet. Share this test copy with your testers as Contributors (Contributor or Editor is needed to save notes). Their notes appear here."));const cb=commentButton();if(cb)body.append(cb);return}
  const pick=FB.filter==="open"?open:FB.filter==="resolved"?done:all;
  const bar=$("div",{class:"fbbar"});
  const fl=$("label",{for:"fbFilter"},"Show");const f=$("select",{id:"fbFilter"});
  [["open",`Open (${open.length})`],["resolved",`Resolved (${done.length})`],["all",`All (${all.length})`]].forEach(([v,t])=>{const o=$("option",{value:v},t);if(v===FB.filter)o.selected=true;f.append(o)});
  f.addEventListener("change",()=>{FB.filter=f.value;FB.cur=null;render()});
  bar.append(fl,f);
  const sl=$("label",{for:"fbSess"},"Feedback session");const s=$("select",{id:"fbSess"});
  if(!pick.length)s.append($("option",{value:""},"None here"));
  const groups={};pick.forEach(x=>{(groups[x.id]=groups[x.id]||[]).push(x)});
  Object.values(groups).forEach(list=>{const g=$("optgroup",{label:`Tester ${list[0].num} (\u2026${short(list[0].id)})`});list.forEach(x=>{const o=$("option",{value:x.key},`${when(x.n.t)}: ${(x.n.issue||"").slice(0,48)}`);g.append(o)});s.append(g)});
  if(!pick.some(x=>x.key===FB.cur))FB.cur=pick.length?pick[0].key:null;
  if(FB.cur)s.value=FB.cur;
  s.addEventListener("change",()=>{FB.cur=s.value;render()});
  bar.append(sl,s);body.append(bar);
  const cur=pick.find(x=>x.key===FB.cur);if(!cur)return;
  const d=$("div",{class:"fbsess"});
  d.append($("h4",null,`Tester ${cur.num} (\u2026${short(cur.id)}), ${when(cur.n.t)}`));
  const dl=$("dl",{class:"fbdl"});
  [["Trying to",cur.n.task||"-"],["Problem",cur.n.issue||"-"],["Ease",(cur.n.rate||"-")+" / 5"],["Tab",cur.n.tab||"-"],["View",cur.n.view||"-"],["Device",`${cur.n.dev||"-"}, ${cur.n.w||"-"}px`],["Status",cur.res?"Resolved "+when(FB.allRep[cur.id].resolved[cur.n.t]):"Open"]].forEach(([k,v])=>{dl.append($("dt",null,k),$("dd",null,v))});
  d.append(dl);
  const rb=$("button",{class:"btn ghost",type:"button"},cur.res?"Reopen":"Mark resolved");
  rb.addEventListener("click",()=>setResolved(cur.id,cur.n.t,!cur.res,pick));
  d.append(rb,$("p",{class:"fbnote"},"The tester sees \u201c\u2713 Resolved\u201d on this note. Mark it only when it is fixed."));
  d.append($("h4",null,"Chat with this tester"),timeline(cur.id,FB.all[cur.id].notes,FB.allRep[cur.id],cur.n.t,true));
  const m=$("form",{class:"fbmsg"});const k="reply_"+cur.id;
  m.append(field("textarea",k,{rows:"2",maxlength:"1500","aria-label":"Reply to this tester"}),$("button",{class:"btn",type:"submit"},"Send reply"));
  m.addEventListener("submit",e=>{e.preventDefault();reply(cur.id,k)});
  d.append(m);body.append(d);
}

// ---------- writes (read, change, write the whole doc; one at a time) ----------
async function sendNote(){
  const n=Object.assign(ctx(),{task:(FB.draft.task||"").trim(),issue:(FB.draft.issue||"").trim(),rate:FB.draft.rate?+FB.draft.rate:null,t:Date.now()});
  if(!n.issue){FB.status="Please say what went wrong or what should change.";render();return}
  FB.fallback=null;
  if(!FB.db||!FB.me||FB.canWrite===false){FB.fallback=n;FB.status="";render();return}
  if(FB.busy)return;FB.busy=true;FB.status="Sending\u2026";render();
  const saved={...FB.draft};FB.draft.task="";FB.draft.issue="";FB.draft.rate=null;
  try{
    const ref=FB.db.doc("feedback/"+FB.me);const snap=await ref.get();const cur=snap.exists?snap.data():{};
    const notes=[...((cur&&cur.notes)||[]),n].slice(-200);
    await ref.set({...cur,notes});
    FB.status="Thank you. Your note was sent.";
  }catch(e){FB.draft=saved;FB.fallback=n;FB.status=e&&e.code==="quota_exceeded"?"The feedback store is full.":"Your note wasn't saved.";if(e&&e.code==="invalid_argument")FB.canWrite=false}
  FB.busy=false;render();
}
async function sendMsg(){
  const text=(FB.draft.msg||"").trim();if(!text||FB.busy)return;
  FB.busy=true;FB.draft.msg="";render();
  try{const ref=FB.db.doc("feedback/"+FB.me);const snap=await ref.get();const cur=snap.exists?snap.data():{};
    await ref.set({...cur,notes:[...((cur&&cur.notes)||[]),{kind:"msg",text,t:Date.now()}].slice(-200)});FB.status=""}
  catch(e){FB.draft.msg=text;FB.status="Your message wasn't sent. Try again."}
  FB.busy=false;render();
}
async function reply(id,k){
  const text=(FB.draft[k]||"").trim();if(!text||FB.busy)return;
  FB.busy=true;FB.draft[k]="";render(); // clear before the write: the snapshot re-renders during it
  try{const ref=FB.db.doc("replies/"+id);const snap=await ref.get();const cur=snap.exists?snap.data():{};
    await ref.set({...cur,items:[...((cur&&cur.items)||[]),{text,t:Date.now()}].slice(-200),resolved:(cur&&cur.resolved)||{}});FB.status=""}
  catch(e){FB.draft[k]=text;FB.status="Your reply wasn't sent. Try again."}
  FB.busy=false;render();
}
async function setResolved(id,noteT,on,pick){
  if(FB.busy)return;FB.busy=true;
  const idx=pick.findIndex(x=>x.key===id+":"+noteT);
  try{const ref=FB.db.doc("replies/"+id);const snap=await ref.get();const cur=snap.exists?snap.data():{};
    const resolved={...((cur&&cur.resolved)||{})};if(on)resolved[noteT]=Date.now();else delete resolved[noteT];
    await ref.set({...cur,items:(cur&&cur.items)||[],resolved});
    if(on&&FB.filter==="open"){const next=pick[idx+1]||pick[idx-1];FB.cur=next?next.key:null}
    FB.status=on?"Marked resolved.":"Reopened.";
  }catch(e){FB.status="That didn't save. Try again."}
  FB.busy=false;render();
}

// ---------- start ----------
(async function start(){
  if(!window.claude||!claude.use){render();return}
  const slow=setTimeout(()=>{FB.slow=true;render()},10000);
  let db=null,user=null,cm=null;
  try{[db,user,cm]=await Promise.all([claude.use("db"),claude.use("user"),claude.use("comments")])}catch(e){}
  FB.comments=cm||null;
  try{FB.me=user?await user.id():null}catch(e){}
  try{FB.owner=user?!!(await user.isOwner()):false}catch(e){}
  try{const c=user&&user.can?await user.can("data.write"):null;FB.canWrite=c===null||c===undefined?null:!!c}catch(e){}
  if(!db||!FB.me){clearTimeout(slow);render();return}
  FB.db=db;
  const done=()=>{if(!FB.got){FB.got=true;clearTimeout(slow)}render()};
  if(FB.owner){
    db.collection("feedback").onSnapshot(s=>{FB.all={};s.docs.forEach(d=>{FB.all[d.id]=d.data()||{}});done()},()=>{FB.status="Couldn't load feedback.";done()});
    db.collection("replies").onSnapshot(s=>{FB.allRep={};s.docs.forEach(d=>{FB.allRep[d.id]=d.data()||{}});render()},()=>{});
  }else{
    db.doc("feedback/"+FB.me).onSnapshot(s=>{FB.mine=s.exists?(s.data()||{notes:[]}):{notes:[]};done()},()=>done());
    db.doc("replies/"+FB.me).onSnapshot(s=>{FB.rep=s.exists?(s.data()||{items:[],resolved:{}}):{items:[],resolved:{}};render()},()=>{});
  }
})();
})();
