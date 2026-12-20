// Catechism tab: the outline of the Catechism of the Catholic Church with paragraph ranges, so any paragraph
// number can be sent to the official text. The Catechism's text itself is not copied here: it is copyright
// Libreria Editrice Vaticana (and, for the U.S. English translation, the USCCB) and may not be reprinted.
// Ranges follow Felix Just, S.J., "CCC Table of Contents with paragraph numbers" (Catholic Resources), with
// overlaps corrected; boundaries were spot-checked against the Vatican and USCCB editions.
// p: the page's path on vatican.va/content/catechism/en/ (a chapter page ends .index.html, others .html).
// Numbered "Paragraph" headings inside articles have no predictable page address, so they link to their article.
const CCC_TOC=[
 {n:"Prologue",r:[1,25],url:"https://www.usccb.org/catechism/prologue"},
 {n:"Part One: The Profession of Faith",r:[26,1065],p:"part_one",k:[
  {n:"Section One: \u201cI Believe\u201d \u2013 \u201cWe Believe\u201d",r:[26,184],p:"part_one/section_one",k:[
   {n:"Chapter One: Man's Capacity for God",r:[27,49],p:"part_one/section_one/chapter_one",ch:1},
   {n:"Chapter Two: God Comes to Meet Man",r:[50,141],p:"part_one/section_one/chapter_two",ch:1,k:[
    {n:"Article 1: The Revelation of God",r:[51,73],p:"part_one/section_one/chapter_two/article_1"},
    {n:"Article 2: The Transmission of Divine Revelation",r:[74,100],p:"part_one/section_one/chapter_two/article_2"},
    {n:"Article 3: Sacred Scripture",r:[101,141],p:"part_one/section_one/chapter_two/article_3"}]},
   {n:"Chapter Three: Man's Response to God",r:[142,184],p:"part_one/section_one/chapter_three",ch:1,k:[
    {n:"Article 1: I Believe",r:[144,165],p:"part_one/section_one/chapter_three/article_1"},
    {n:"Article 2: We Believe",r:[166,184],p:"part_one/section_one/chapter_three/article_2"}]}]},
  {n:"Section Two: The Profession of the Christian Faith (the Creeds)",r:[185,1065],p:"part_one/section_two",k:[
   {n:"Chapter One: I Believe in God the Father",r:[198,421],p:"part_one/section_two/chapter_one",ch:1,k:[
    {n:"Article 1: \u201cI Believe in God the Father Almighty, Creator of Heaven and Earth\u201d",r:[199,421],p:"part_one/section_two/chapter_one/article_1",k:[
     {n:"Paragraph 1. I Believe in God",r:[199,231]},
     {n:"Paragraph 2. The Father",r:[232,267]},
     {n:"Paragraph 3. The Almighty",r:[268,278]},
     {n:"Paragraph 4. The Creator",r:[279,324]},
     {n:"Paragraph 5. Heaven and Earth",r:[325,354]},
     {n:"Paragraph 6. Man",r:[355,384]},
     {n:"Paragraph 7. The Fall",r:[385,421]}]}]},
   {n:"Chapter Two: I Believe in Jesus Christ, the Only Son of God",r:[422,682],p:"part_one/section_two/chapter_two",ch:1,k:[
    {n:"Article 2: \u201cAnd in Jesus Christ, His Only Son, Our Lord\u201d",r:[430,455],p:"part_one/section_two/chapter_two/article_2"},
    {n:"Article 3: \u201cHe Was Conceived by the Power of the Holy Spirit, and Was Born of the Virgin Mary\u201d",r:[456,570],p:"part_one/section_two/chapter_two/article_3",k:[
     {n:"Paragraph 1. The Son of God Became Man",r:[456,483]},
     {n:"Paragraph 2. \u201cConceived by the Power of the Holy Spirit and Born of the Virgin Mary\u201d",r:[484,511]},
     {n:"Paragraph 3. The Mysteries of Christ's Life",r:[512,570]}]},
    {n:"Article 4: \u201cJesus Christ Suffered under Pontius Pilate, Was Crucified, Died, and Was Buried\u201d",r:[571,630],p:"part_one/section_two/chapter_two/article_4",k:[
     {n:"Paragraph 1. Jesus and Israel",r:[574,594]},
     {n:"Paragraph 2. Jesus Died Crucified",r:[595,623]},
     {n:"Paragraph 3. Jesus Christ Was Buried",r:[624,630]}]},
    {n:"Article 5: \u201cHe Descended into Hell. On the Third Day He Rose Again\u201d",r:[631,658],p:"part_one/section_two/chapter_two/article_5",k:[
     {n:"Paragraph 1. Christ Descended into Hell",r:[632,637]},
     {n:"Paragraph 2. On the Third Day He Rose from the Dead",r:[638,658]}]},
    {n:"Article 6: \u201cHe Ascended into Heaven and Is Seated at the Right Hand of the Father\u201d",r:[659,667],p:"part_one/section_two/chapter_two/article_6"},
    {n:"Article 7: \u201cFrom Thence He Will Come Again to Judge the Living and the Dead\u201d",r:[668,682],p:"part_one/section_two/chapter_two/article_7"}]},
   {n:"Chapter Three: I Believe in the Holy Spirit",r:[683,1065],p:"part_one/section_two/chapter_three",ch:1,k:[
    {n:"Article 8: \u201cI Believe in the Holy Spirit\u201d",r:[687,747],p:"part_one/section_two/chapter_three/article_8"},
    {n:"Article 9: \u201cI Believe in the Holy Catholic Church\u201d",r:[748,975],p:"part_one/section_two/chapter_three/article_9",k:[
     {n:"Paragraph 1. The Church in God's Plan",r:[751,780]},
     {n:"Paragraph 2. The Church \u2013 People of God, Body of Christ, Temple of the Holy Spirit",r:[781,810]},
     {n:"Paragraph 3. The Church Is One, Holy, Catholic, and Apostolic",r:[811,870]},
     {n:"Paragraph 4. Christ's Faithful \u2013 Hierarchy, Laity, Consecrated Life",r:[871,945]},
     {n:"Paragraph 5. The Communion of Saints",r:[946,962]},
     {n:"Paragraph 6. Mary \u2013 Mother of Christ, Mother of the Church",r:[963,975]}]},
    {n:"Article 10: \u201cI Believe in the Forgiveness of Sins\u201d",r:[976,987],p:"part_one/section_two/chapter_three/article_10"},
    {n:"Article 11: \u201cI Believe in the Resurrection of the Body\u201d",r:[988,1019],p:"part_one/section_two/chapter_three/article_11"},
    {n:"Article 12: \u201cI Believe in Life Everlasting\u201d",r:[1020,1065],p:"part_one/section_two/chapter_three/article_12"}]}]}]},
 {n:"Part Two: The Celebration of the Christian Mystery",r:[1066,1690],p:"part_two",k:[
  {n:"Section One: The Sacramental Economy",r:[1076,1209],p:"part_two/section_one",k:[
   {n:"Chapter One: The Paschal Mystery in the Age of the Church",r:[1077,1134],p:"part_two/section_one/chapter_one",ch:1,k:[
    {n:"Article 1: The Liturgy \u2013 Work of the Holy Trinity",r:[1077,1112],p:"part_two/section_one/chapter_one/article_1"},
    {n:"Article 2: The Paschal Mystery in the Church's Sacraments",r:[1113,1134],p:"part_two/section_one/chapter_one/article_2"}]},
   {n:"Chapter Two: The Sacramental Celebration of the Paschal Mystery",r:[1135,1209],p:"part_two/section_one/chapter_two",ch:1,k:[
    {n:"Article 1: Celebrating the Church's Liturgy",r:[1136,1199],p:"part_two/section_one/chapter_two/article_1"},
    {n:"Article 2: Liturgical Diversity and the Unity of the Mystery",r:[1200,1209],p:"part_two/section_one/chapter_two/article_2"}]}]},
  {n:"Section Two: The Seven Sacraments of the Church",r:[1210,1690],p:"part_two/section_two",k:[
   {n:"Chapter One: The Sacraments of Christian Initiation",r:[1212,1419],p:"part_two/section_two/chapter_one",ch:1,k:[
    {n:"Article 1: The Sacrament of Baptism",r:[1213,1284],p:"part_two/section_two/chapter_one/article_1"},
    {n:"Article 2: The Sacrament of Confirmation",r:[1285,1321],p:"part_two/section_two/chapter_one/article_2"},
    {n:"Article 3: The Sacrament of the Eucharist",r:[1322,1419],p:"part_two/section_two/chapter_one/article_3"}]},
   {n:"Chapter Two: The Sacraments of Healing",r:[1420,1532],p:"part_two/section_two/chapter_two",ch:1,k:[
    {n:"Article 4: The Sacrament of Penance and Reconciliation",r:[1422,1498],p:"part_two/section_two/chapter_two/article_4"},
    {n:"Article 5: The Anointing of the Sick",r:[1499,1532],p:"part_two/section_two/chapter_two/article_5"}]},
   {n:"Chapter Three: The Sacraments at the Service of Communion",r:[1533,1666],p:"part_two/section_two/chapter_three",ch:1,k:[
    {n:"Article 6: The Sacrament of Holy Orders",r:[1536,1600],p:"part_two/section_two/chapter_three/article_6"},
    {n:"Article 7: The Sacrament of Matrimony",r:[1601,1666],p:"part_two/section_two/chapter_three/article_7"}]},
   {n:"Chapter Four: Other Liturgical Celebrations",r:[1667,1690],p:"part_two/section_two/chapter_four",ch:1,k:[
    {n:"Article 1: Sacramentals",r:[1667,1679],p:"part_two/section_two/chapter_four/article_1"},
    {n:"Article 2: Christian Funerals",r:[1680,1690],p:"part_two/section_two/chapter_four/article_2"}]}]}]},
 {n:"Part Three: Life in Christ",r:[1691,2557],p:"part_three",k:[
  {n:"Section One: Man's Vocation: Life in the Spirit",r:[1699,2051],p:"part_three/section_one",k:[
   {n:"Chapter One: The Dignity of the Human Person",r:[1700,1876],p:"part_three/section_one/chapter_one",ch:1,k:[
    {n:"Article 1: Man: The Image of God",r:[1701,1715],p:"part_three/section_one/chapter_one/article_1"},
    {n:"Article 2: Our Vocation to Beatitude",r:[1716,1729],p:"part_three/section_one/chapter_one/article_2"},
    {n:"Article 3: Man's Freedom",r:[1730,1748],p:"part_three/section_one/chapter_one/article_3"},
    {n:"Article 4: The Morality of Human Acts",r:[1749,1761],p:"part_three/section_one/chapter_one/article_4"},
    {n:"Article 5: The Morality of the Passions",r:[1762,1775],p:"part_three/section_one/chapter_one/article_5"},
    {n:"Article 6: Moral Conscience",r:[1776,1802],p:"part_three/section_one/chapter_one/article_6"},
    {n:"Article 7: The Virtues",r:[1803,1845],p:"part_three/section_one/chapter_one/article_7"},
    {n:"Article 8: Sin",r:[1846,1876],p:"part_three/section_one/chapter_one/article_8"}]},
   {n:"Chapter Two: The Human Community",r:[1877,1948],p:"part_three/section_one/chapter_two",ch:1,k:[
    {n:"Article 1: The Person and Society",r:[1878,1896],p:"part_three/section_one/chapter_two/article_1"},
    {n:"Article 2: Participation in Social Life",r:[1897,1927],p:"part_three/section_one/chapter_two/article_2"},
    {n:"Article 3: Social Justice",r:[1928,1948],p:"part_three/section_one/chapter_two/article_3"}]},
   {n:"Chapter Three: God's Salvation: Law and Grace",r:[1949,2051],p:"part_three/section_one/chapter_three",ch:1,k:[
    {n:"Article 1: The Moral Law",r:[1950,1986],p:"part_three/section_one/chapter_three/article_1"},
    {n:"Article 2: Grace and Justification",r:[1987,2029],p:"part_three/section_one/chapter_three/article_2"},
    {n:"Article 3: The Church, Mother and Teacher",r:[2030,2051],p:"part_three/section_one/chapter_three/article_3"}]}]},
  {n:"Section Two: The Ten Commandments",r:[2052,2557],p:"part_three/section_two",k:[
   {n:"Chapter One: \u201cYou Shall Love the Lord Your God with All Your Heart\u2026\u201d",r:[2083,2195],p:"part_three/section_two/chapter_one",ch:1,k:[
    {n:"Article 1: The First Commandment",r:[2084,2141],p:"part_three/section_two/chapter_one/article_1"},
    {n:"Article 2: The Second Commandment",r:[2142,2167],p:"part_three/section_two/chapter_one/article_2"},
    {n:"Article 3: The Third Commandment",r:[2168,2195],p:"part_three/section_two/chapter_one/article_3"}]},
   {n:"Chapter Two: \u201cYou Shall Love Your Neighbor as Yourself\u201d",r:[2196,2557],p:"part_three/section_two/chapter_two",ch:1,k:[
    {n:"Article 4: The Fourth Commandment",r:[2197,2257],p:"part_three/section_two/chapter_two/article_4"},
    {n:"Article 5: The Fifth Commandment",r:[2258,2330],p:"part_three/section_two/chapter_two/article_5"},
    {n:"Article 6: The Sixth Commandment",r:[2331,2400],p:"part_three/section_two/chapter_two/article_6"},
    {n:"Article 7: The Seventh Commandment",r:[2401,2463],p:"part_three/section_two/chapter_two/article_7"},
    {n:"Article 8: The Eighth Commandment",r:[2464,2513],p:"part_three/section_two/chapter_two/article_8"},
    {n:"Article 9: The Ninth Commandment",r:[2514,2533],p:"part_three/section_two/chapter_two/article_9"},
    {n:"Article 10: The Tenth Commandment",r:[2534,2557],p:"part_three/section_two/chapter_two/article_10"}]}]}]},
 {n:"Part Four: Christian Prayer",r:[2558,2865],p:"part_four",k:[
  {n:"Section One: Prayer in the Christian Life",r:[2558,2758],p:"part_four/section_one",k:[
   {n:"Chapter One: The Revelation of Prayer",r:[2566,2649],p:"part_four/section_one/chapter_one",ch:1,k:[
    {n:"Article 1: In the Old Testament",r:[2568,2597],p:"part_four/section_one/chapter_one/article_1"},
    {n:"Article 2: In the Fullness of Time",r:[2598,2622],p:"part_four/section_one/chapter_one/article_2"},
    {n:"Article 3: In the Age of the Church",r:[2623,2649],p:"part_four/section_one/chapter_one/article_3"}]},
   {n:"Chapter Two: The Tradition of Prayer",r:[2650,2696],p:"part_four/section_one/chapter_two",ch:1,k:[
    {n:"Article 1: At the Wellsprings of Prayer",r:[2652,2662],p:"part_four/section_one/chapter_two/article_1"},
    {n:"Article 2: The Way of Prayer",r:[2663,2682],p:"part_four/section_one/chapter_two/article_2"},
    {n:"Article 3: Guides for Prayer",r:[2683,2696],p:"part_four/section_one/chapter_two/article_3"}]},
   {n:"Chapter Three: The Life of Prayer",r:[2697,2758],p:"part_four/section_one/chapter_three",ch:1,k:[
    {n:"Article 1: Expressions of Prayer",r:[2700,2724],p:"part_four/section_one/chapter_three/article_1"},
    {n:"Article 2: The Battle of Prayer",r:[2725,2745],p:"part_four/section_one/chapter_three/article_2"},
    {n:"Article 3: The Prayer of the Hour of Jesus",r:[2746,2758],p:"part_four/section_one/chapter_three/article_3"}]}]},
  {n:"Section Two: The Lord's Prayer: \u201cOur Father!\u201d",r:[2759,2865],p:"part_four/section_two",k:[
   {n:"Article 1: \u201cThe Summary of the Whole Gospel\u201d",r:[2761,2776],p:"part_four/section_two/article_1"},
   {n:"Article 2: \u201cOur Father Who Art in Heaven\u201d",r:[2777,2802],p:"part_four/section_two/article_2"},
   {n:"Article 3: The Seven Petitions",r:[2803,2854],p:"part_four/section_two/article_3"},
   {n:"Article 4: The Final Doxology",r:[2855,2865],p:"part_four/section_two/article_4"}]}]}
];
const CCC_INFO={
  intro:"The Catechism of the Catholic Church (1992; second edition 1997) is the Church's official summary of what Catholics believe, celebrate, live and pray, in 2,865 numbered paragraphs. Its text is copyrighted and may not be reprinted, so this tab is a guide to it: type any paragraph number, or open the outline, and the link takes you to that place in the official text on vatican.va.",
  src:[
    ["Catechism of the Catholic Church (official English text), vatican.va","https://www.vatican.va/content/catechism/en.html"],
    ["Catechism of the Catholic Church, U.S. edition, USCCB","https://www.usccb.org/catechism/prologue"],
    ["Felix Just, S.J., CCC Table of Contents with paragraph numbers (Catholic Resources)","https://null.catholic-resources.org/ADLA-DF/Yr2/2022-01-08_CCC-Contents-full.pdf"],
    ["Copyright notice: Libreria Editrice Vaticana and USCCB (Catechism front matter)","https://usccb.org/sites/default/files/flipbooks/catechism/VI"]
  ]
};
