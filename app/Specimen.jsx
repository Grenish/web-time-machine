// Original, period-inspired exhibition art. Not archival screenshots or replicas of the named sources.
const entries = [
/* 1990 */ ["hyper","World Wide Web laboratory","A proposal for linked information","Times New Roman","#f5f5ee","#171a18","#292ab6","NeXT-style document window"],
["paper","The Hypertext Project","Browse an open graph of documents","Times New Roman","#fff","#151515","#0000b5","early public hypertext"],
["terminal","TEXTNET","A line-mode information service","monospace","#162421","#caebaf","#f1c872","character terminal"],
["mosaic","NET OBSERVER","The picture is part of the page","Times New Roman","#d2d2ca","#101009","#25269d","graphical browser"],
["directory","S I T E  I N D E X","Find an address in the growing web","Times New Roman","#f5f4ed","#100c14","#3607a8","hand-built directory"],
["personal","MY LITTLE CORNER","A personal homepage with badges","Comic Sans MS","#faf4d8","#491660","#a3189a","home-page maximalism"],
["table","WORLD EXPRESS","News formatted in a page grid","Arial","#e9e7dc","#101d2e","#a52c29","table-based news layout"],
["portal","WELCOME TO INFOGATE","A single start page for everything","Verdana","#eae9f3","#161455","#2c27a1","search portal"],
["search","seek.","A single box to index the web","Times New Roman","#fff","#12161b","#2654c9","minimal search"],
["splash","OVERTURE","An entrance before the page","Arial","#100b23","#f3e3fb","#ff733d","Flash introduction"],
/* 2000 */ ["lab","ORBITAL STUDIO","An interface as a multimedia stage","monospace","#102328","#beeed4","#57f2ad","Flash interface"],
["journal","FIELD LOG","A little site that updates daily","Georgia","#f6efd9","#261f17","#923b2b","browser-native weblog"],
["shop","THE DISC SHOP","Find, compare, add to basket","Verdana","#eeeef0","#253653","#b24a05","catalog storefront"],
["editorial","The Style Almanac","One document, an entirely different skin","Georgia","#e1dbc1","#362c1b","#9b4c42","CSS showcase"],
["photos","pixelstream","Your photos, organized by people","Arial","#fff","#19191b","#d12577","photo sharing"],
["map","City Atlas","Move the map without reloading","Arial","#dce9e0","#173731","#235cb9","asynchronous map"],
["social","peoplebook","The profile becomes a platform","Verdana","#e9eef0","#273850","#365e95","network profile"],
["gloss","iTempo","An interface you want to touch","Arial","#142230","#f5f8fc","#50c5fd","gloss and skeuomorphism"],
["grid","The reading room","Readable rhythm, reusable columns","Georgia","#faf1df","#333021","#ab5026","typographic grid"],
["feed","what's new?","The stream is the homepage","Arial","#d6edf9","#17394a","#1681ba","live social feed"],
/* 2010 */ ["responsive","A Flexible Life","The same content at many widths","Georgia","#e6f0ed","#142d2a","#aa3b22","responsive layout"],
["pins","Pinboard","An uneven, image-led grid","Arial","#efede8","#312927","#ab282a","masonry"],
["metro","Explore today","Bold tiles over simulated materials","Arial","#e8edf4","#111722","#0061af","flat tile grid"],
["hero","EVER TOWARD","The landing page becomes a photograph","Arial","#25372c","#fff7e8","#bedb86","cinematic hero"],
["material","Trails","Objects, elevation and one main action","Arial","#edf1f2","#20353b","#00786d","Material design"],
["story","A RIVER’S MEMORY","The browser as an editorial canvas","Georgia","#473b38","#fff3d6","#e7ac74","multimedia longform"],
["brutal","DIRECTORY//0","Meaning through deliberately raw structure","monospace","#f9ecc7","#190d30","#5400ff","neo-brutalist web"],
["systems","Module / design","The product has a visual vocabulary","Arial","#e3eaf7","#182946","#153baf","design system"],
["saas","Launch your workflow","The illustration-led product site","Arial","#eff0ff","#201d4a","#5c37d6","software landing page"],
["dark","Sonic Session","A dark canvas for luminous content","Arial","#171922","#f3f2f9","#c7ed49","dark interface"],
/* 2020 */ ["soft","Very Local","Panels shaped by subtle light","Arial","#e7e9eb","#222f48","#626de4","soft UI"],
["blocks","Getting work done","A public site composed like a document","Georgia","#f4f1e8","#272723","#6d5086","modular document"],
["type","V E R S I O N   N E X T","Type as interaction and identity","Arial","#ece5f8","#2a1543","#4927f5","expressive variable type"],
["bento","Everything in reach","A set of different-size product moments","Arial","#111722","#f4f6fc","#d9fe9b","bento composition"],
["layers","Studio Spatial","Depth without the loading screen","Arial","#202049","#f4efea","#df98f4","layered interface"],
["express","Make it yours","Soft shape and expressive color return","Arial","#ece4ff","#241838","#663ec8","expressive design systems"],
["adaptive","SIGNAL / STUDIO","Design reacts to its container, not just the screen","Arial","#141722","#f9f0e3","#f9aa7b","adaptive components"],
];

const H=548,W=900;
const box=(x,y,w,h,fill,stroke="none",rx=0,opacity=1)=><rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} opacity={opacity}/>;
const line=(x1,y1,x2,y2,stroke,w=1)=><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={w}/>;
const dot=(x,y,r,fill,stroke="none",opacity=1)=><circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} opacity={opacity}/>;
const text=(x,y,s,txt,fill,font="Arial",weight=400,align="start")=><text x={x} y={y} fill={fill} fontFamily={font} fontSize={s} fontWeight={weight} textAnchor={align}>{txt}</text>;
const path=(d,fill,stroke="none",w=1)=><path d={d} fill={fill} stroke={stroke} strokeWidth={w}/>;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=><g key={i}>{fn(i)}</g>);
const chips=(x,y,l,ink,accent,font="Arial")=>l.map((a,i)=><g key={a}>{box(x+i*117,y,109,30,"none",accent,3)}{text(x+54+i*117,y+20,12,a,ink,font,700,"middle")}</g>);
const ruled=(x,y,ww,n,col,gap=19)=>repeat(n,i=>line(x,y+i*gap,x+ww*(i===n-1?.65:1-(i%3)*.065),y+i*gap,col,2));
const titlebar=(name,style)=> <g>
{box(0,0,W,50,style==="mid"?"#162333":style==="black"?"#2b2432":"#ddddde")}
{line(0,49,W,49,style==="black"?"#74536a":"#85858a")}
{(style==="mid"||style==="black")?repeat(3,i=>dot(19+i*16,23,4,["#e78a86","#e6c77c","#9abe9a"][i])):<g>{box(10,11,18,16,"#eaeaea","#858587",1)}{path("M22 14l-6 5 6 5","none","#171717",1.3)}{box(32,11,18,16,"#eaeaea","#858587",1)}{path("M39 14l6 5-6 5","none","#6c6c6c",1.3)}</g>}
{box(95,10,710,25,style==="mid"?"#223450":style==="black"?"#403145":"#f9f9f6",style==="mid"?"#4b5c6e":style==="black"?"#66546c":"#b1b1b1",style==="mid"?10:2)}
{text(111,27,11,name,style==="mid"||style==="black"?"#ebe8ec":"#282828","monospace")}
{text(860,28,16,style==="mid"?"···":"×",style==="mid"||style==="black"?"#dedce1":"#272328","monospace",700,"middle")}
</g>;
const miniLandscape=(x,y,w,h,t=0)=>{
const palettes=[["#eecb9a","#728876","#2c5c62","#c47343"],["#edcca7","#cf8467","#613b47","#f6e6bf"],["#9ccadd","#5d9fa6","#32777c","#f5d58c"],["#dadca8","#789455","#365c55","#f4d691"],["#d2c4df","#8e8eb0","#545879","#edb58e"]];const [sky,peak,fg,sun]=palettes[t%5];
return <svg x={x} y={y} width={w} height={h} viewBox="0 0 300 165" preserveAspectRatio="xMidYMid slice" overflow="hidden">
{box(0,0,300,165,sky)}{dot(223,43,29,sun)}{path("M0 136V91l44 10 36-31 23 12 38-46 22 28 27-14 47 45 26-10 37 19v32Z",peak)}{path("M0 108c59-7 75 36 126 28s88-29 174-16v45H0Z",fg)}{path("M97 165c56-16 28-21 101-27 13-1 44-5 76-12-25 12-49 20-67 24-20 5-25 9-29 15Z",sun,"none")}
{repeat(6,i=>line(i*54,22+i%2*6,i*54+24,22+i%2*6,"#ffffff45",1))}
</svg>};
const tag=(lab,x,y,fg,f)=>text(x,y,14,lab,fg,f,700);

function scene(mode,t,sub,f,bg,fg,a,year,id) {
const T=(x,y,s,str,col=fg,weight=400,align="start",font=f)=>text(x,y,s,str,col,font,weight,align);
const nav=(y,labels,x=56,step=109,col=fg)=>labels.map((p,i)=><g key={p}>{T(x+i*step,y,12,p,col,700)}</g>);
const address=year<=1993?"http://lab.example.org/pub/index.html":year<=2002?"http://www.fieldnotes.example/":"fieldnotes.example";
const render=(key)=>{
switch(key){
case "hyper": return <g>
{box(0,0,W,H,"#343942")}{box(52,21,796,506,"#b5b8b3","#0e0e0e")}{box(53,22,794,35,"#171c20")}{box(59,32,13,14,"#c0c3bb")}{T(447,46,15,"WorldWideWeb / Document", "#f9f9e7",700,"middle","monospace")}{box(60,59,780,459,bg)}
{T(87,117,40,t,fg,700)}{T(88,147,20,sub)}{line(88,166,810,166,"#555")}
{T(88,204,18,"This project links information between computers.")}{T(88,232,18,"Follow a reference to look at a different document.")}
{["Project information","People and work groups","Distribution and instructions","Other linked collections"].map((s,i)=><g key={s}>{T(90,283+i*38,18,s,a)}{line(90,287+i*38,90+s.length*8,287+i*38,a)}</g>)}
{T(90,478,15,"Laboratory documentation • 1990")}</g>;
case "paper": return <g>{T(34,70,50,t,fg,700)}{T(36,108,20,"An experimental World Wide Web catalog.")}{line(36,131,865,131,"#444")}
{T(36,174,27,"Contents",fg,700)}{["What is hypertext?","Servers and browsers","Make a new document","Find somebody to ask"].map((s,i)=><g key={s}>{T(42,224+i*55,23,"•",fg)}{T(69,224+i*55,23,s,a)}{line(69,229+i*55,69+s.length*10,229+i*55,a)}</g>)}{line(36,462,865,462,"#444")}{T(36,496,17,"Maintained by the information service.")}</g>;
case "terminal": return <g>
{box(31,25,838,498,"#10201b","#466354",14)}{repeat(60,i=>line(33,36+i*8,867,36+i*8,"#accfb014",1))}
{T(62,72,23,"[ "+t+" / OPEN SESSION ]",a,700)}{T(62,119,19,"Connected to node: documentation")}{T(62,153,16,sub)}
{["[01] Information index","[02] Browse public documents","[03] Retrieve a known address","[04] Instructions for new users"].map((s,i)=><g key={s}>{T(63,218+i*47,20,s,i===0?a:fg)}</g>)}
{line(61,433,837,433,"#6d8a67")}{T(62,474,20,"Selection >")}{box(190,455,11,22,a)}</g>;
case "mosaic": return <g>{titlebar(address,"old")}{box(14,62,872,471,"#e4e3db","#777")}{T(39,113,42,t,fg,700)}{line(40,128,856,128,"#777")}{miniLandscape(40,151,404,226,0)}{T(41,406,14,"Fig. 1  ·  An inline image and its caption")}{T(480,178,22,sub,fg,700)}{ruled(481,207,355,7,"#333638",21)}{T(481,391,17,"More places to visit →",a)}{line(480,395,640,395,a)}{line(40,442,856,442,"#777")}{T(40,477,17,"Contents  |  Contributors  |  About this page",a)}</g>;
case "directory": return <g>{titlebar(address,"old")}{T(450,113,39,t,a,700,"middle")}{T(450,144,16,sub,fg,400,"middle")}{line(35,169,865,169,"#848080")}{T(47,208,17,"Choose a subject:",fg,700)}
{repeat(3,i=><g>{T(49+284*i,248,22,["Information","Arts & culture","Community"][i],fg,700)}{["Resources and guides","Selected destinations","Recommended pages","New additions","Other directories"].map((k,j)=><g key={k}>{T(49+284*i,288+j*29,15,"•  "+k,a)}{line(60+284*i,293+j*29,183+284*i,293+j*29,a)}</g>)}</g>)}
{line(35,448,865,448,"#848080")}{T(47,484,16,"Index update: links collected by hand.")}</g>;
case "personal":return <g>{titlebar(address,"old")}{box(0,50,W,498,"#e9b7f1")}{box(0,50,W,498,"url(#dots-"+id+")")}{box(46,70,807,455,bg,a,0)}{box(54,78,791,439,"none","#b387bd",0)}
{T(450,139,50,t,a,700,"middle")}{T(450,177,21,"★  Welcome, traveler!  ★",fg,700,"middle")}
{box(87,205,726,30,"#ffee78","#8e62a9")}{T(450,226,14,"NEW! My photos • Cool links • Sign the guestbook",fg,700,"middle")}
{miniLandscape(94,262,235,136,1)}{box(350,263,445,133,"#fae3f1",a)}{T(371,302,23,"I made this site myself!",fg,700)}{ruled(372,328,383,3,a,16)}
{repeat(5,i=><g>{box(102+i*142,421,128,31,["#ff87d0","#fff17a","#88ecf0","#92efb6","#e7a4ff"][i],"#49387d")}{T(166+i*142,442,13,["WEB RING","GUESTBOOK","MY LINKS","E-MAIL ME","BACK HOME"][i],fg,700,"middle","Verdana")}</g>)}
{T(451,489,15,"VISITOR COUNT  ·  0 0 0 4 2 7",fg,700,"middle","monospace")}</g>;
case "table":return <g>{titlebar(address,"old")}{box(20,60,859,463,bg,"#626875")}{box(20,60,859,97,"#1a3350")}{T(41,117,47,t,"#fff",700,"start","Georgia")}{T(838,128,12,"DAILY EDITION","#fff",700,"end")}{box(20,156,859,29,"#aa4435")}{nav(175,["HOME","WORLD","MONEY","SCIENCE","SPORT","ARCHIVE"],43,125,"#fff")}
{box(31,194,153,305,"#e1d3bc","#817766")}{T(44,222,15,"SECTIONS",fg,700)}{ruled(44,241,125,11,"#756b5b",20)}{box(199,194,455,305,"#fdf8ee","#817766")}{miniLandscape(210,205,431,137,2)}{T(214,375,25,"Ideas cross a new frontier",fg,700,"start","Georgia")}{ruled(215,398,415,4,"#353c45",18)}
{box(669,194,198,305,"#dbe4e3","#817766")}{T(681,221,14,"LATEST STORIES",fg,700)}{ruled(681,247,166,9,"#36475a",22)}</g>;
case "portal":return <g>{titlebar(address,"old")}{T(450,118,47,t,a,700,"middle","Georgia")}{box(219,135,405,29,"#fff","#555")}{box(632,135,59,29,"#ddd","#555")}{T(649,155,12,"Search",fg,700)}{box(43,184,814,32,"#3d4095")}{nav(205,["MAIL","NEWS","SPORTS","FINANCE","WEATHER","TRAVEL"],62,128,"#fff")}
{repeat(3,i=><g>{box(43+i*275,228,264,173,i===1?"#fff6ce":"#fdfdfb","#929096")}{T(55+i*275,254,17,["Directory","Today’s headlines","Your Web"][i],a,700)}{ruled(57+i*275,278,228,5,"#393176",24)}</g>)}
{box(43,416,814,59,"#d8d4e6","#858396")}{T(59,448,16,"Arts   •   Computers   •   Entertainment   •   Science   •   Shopping",a,700)}{T(43,507,13,"Make us your start page.")}</g>;
case "search":return <g>{titlebar(address,"old")}{["s","e","e","k","."].map((s,i)=><g key={i}>{T(363+i*48,205,91,s,["#3b69d4","#c34e35","#e6ac34","#3b69d4","#3e8f55"][i],700,"middle")}</g>)}
{T(450,242,17,sub,fg,400,"middle")}{box(220,268,460,34,"#fff","#7d817d")}{box(332,320,111,36,"#e9e7e5","#777",2)}{box(451,320,115,36,"#e9e7e5","#777",2)}{T(389,342,13,"Search",fg,400,"middle","Arial")}{T(507,342,13,"Explore a link",fg,400,"middle","Arial")}
{line(227,409,673,409,"#c8c8c8")}{T(450,445,15,"About this index    •    Add your site",a,400,"middle")}</g>;
case "splash":return <g>{titlebar(address,"black")}{repeat(13,i=><g>{dot(450,290,42+i*15,"none",i%2===0?"#ff99652b":"#938dff30")}</g>)}{path("M50 445 730 90 871 124 188 490Z","#b150932d")}{T(450,291,89,t,fg,700,"middle")}{T(450,324,19,"MOTION DESIGN STUDIO  /  A DIGITAL OPENING",a,700,"middle","monospace")}{box(336,374,228,4,"#47344f")}{box(336,374,176,4,a)}{T(450,411,14,"ENTER EXPERIENCE   /   SKIP INTRO",fg,700,"middle","monospace")}{T(450,482,12,"PLUGIN REQUIRED · PERIOD DETAIL",a,400,"middle","monospace")}</g>;
case "lab":return <g>{titlebar(address,"black")}{repeat(23,i=>line(0,75+i*20,900,75+i*20,"#2e574b",1))}{repeat(46,i=>line(i*20,50,i*20,548,"#2e574b",1))}{path("M58 137h190l34-34h549v100h-46l-54 53H58Z","#25473f",a,2)}{T(84,204,64,t,fg,700)}{T(84,230,17,sub,a)}
{repeat(4,i=><g>{box(59+i*179,302,172,125,"#17382e",a,0)}{T(73+i*179,333,13,["01_LOG","02_WORK","03_SOUND","04_CONTACT"][i],a,700)}{dot(142+i*179,379,25,"none",a)}{line(116+i*179,379,168+i*179,379,a)}</g>)}
{T(58,476,13,"VISION / SOUND / CODE   —   SWITCH MODULE",a)}</g>;
case "journal":return <g>{titlebar(address,"old")}{box(52,83,796,88,"#c98455","#786947")}{T(73,141,52,t,fg,700)}{T(809,139,13,"PERSONAL JOURNAL",fg,700,"end","Verdana")}{box(57,185,572,325,"#fff9e8","#ad9672")}{box(643,185,199,325,"#e5d4ad","#ad9672")}
{T(78,221,14,"Tuesday, November 13",a,700)}{T(77,266,32,"A note from the road",fg,700)}{ruled(80,291,512,5,"#6e5f54",20)}{T(79,407,15,"Permalink   /   6 comments",a)}{T(665,221,20,"Archives",fg,700)}{ruled(667,244,142,9,a,23)}{T(78,468,13,"Earlier entries →",a)}</g>;
case "shop":return <g>{titlebar(address,"old")}{box(29,64,842,82,"#2f5074")}{T(53,115,38,t,"#fff",700)}{box(554,87,205,25,"#fff")}{T(770,107,12,"SEARCH","#fff",700)}{box(30,147,841,28,"#f9c66f")}{nav(166,["HOME","MUSIC","FILM","OFFERS","CART (0)"],54,159,fg)}{box(30,186,178,321,"#edf2fb","#aab4c8")}{T(48,220,17,"Departments",fg,700)}{ruled(49,244,133,10,"#31446a",23)}
{repeat(3,i=><g>{box(224+i*216,187,202,301,"#fff","#aab4c8")}{miniLandscape(234+i*216,201,182,102,i)}{T(235+i*216,333,16,["Sundown EP","City Sounds","First Light"][i],fg,700)}{T(235+i*216,369,16,["$9.99","$12.99","$8.99"][i],a,700)}{box(235+i*216,402,128,32,"#f8d074","#c59b3d",3)}{T(298+i*216,423,13,"Add to basket",fg,700,"middle")}</g>)}</g>;
case "editorial":return <g>{titlebar(address,"old")}{box(35,66,829,460,"#f5eccf","#6e5d4b")}{box(35,66,829,460,"url(#dots-"+id+")", "none",0,.24)}{T(448,138,55,t,fg,400,"middle")}{T(448,169,19,sub,a,400,"middle")}{line(70,190,831,190,a,2)}{miniLandscape(69,212,282,190,3)}{T(373,239,26,"An invitation to restyle",fg,700)}{ruled(373,268,437,7,a,20)}{line(68,427,831,427,a)}{nav(460,["ESSAY","THEME INDEX","SAMPLE HTML","SUBMIT A DESIGN"],71,188,a)}{T(70,494,14,"The content stays. Everything around it changes.")}</g>;
case "photos":return <g>{titlebar(address,"old")}{T(41,106,45,"pixel","#1c57a4",700)}{T(137,106,45,"stream",a,700)}{nav(101,["Explore","Contacts","Upload"],461,112,a)}{line(38,125,862,125,"#dfd7d9")}{T(39,159,20,"Everyone’s photos",fg,700)}{repeat(6,i=><g>{miniLandscape(39+(i%3)*279,174+Math.floor(i/3)*158,258,108,i)}{T(39+(i%3)*279,306+Math.floor(i/3)*158,13,["Low tide","At the park","0:42 home","Long winter","From the bus","Somewhere new"][i],"#1c57a4",700)}</g>)}{T(39,515,14,"Tags: light · weekends · travel · walks",a)}</g>;
case "map":return <g>{titlebar(address,"old")}{box(17,60,865,54,"#fff","#8eacac")}{T(28,96,30,t,a,700)}{box(302,75,360,25,"#fff","#8292a2")}{box(670,75,82,25,"#dce7f9","#879db9")}{T(690,92,13,"Search",a,700)}{box(16,125,260,395,"#fff","#aabdb4")}{T(35,163,18,"Search results",fg,700)}{ruled(36,188,208,10,"#6e9190",29)}{box(288,125,595,395,"#e7e5c4","#aabdb4")}{path("M552 126c90 42 27 93 130 143s25 151 144 251h57V125Z","#abd5e2")}{repeat(12,i=>line(300+i*48,126,371+i*53,520,"#fff9e6",7))}{repeat(10,i=>line(294,130+i*46,883,200+i*40,"#fffdf1",6))}{path("M330 151 415 259l62 21 74 145 113 61","none","#eeaf62",9)}{path("M486 296c-22-27-32-42-32-56 0-43 64-43 64 0 0 14-10 29-32 56Z","#c64239","#8c3029",2)}{dot(486,240,9,"#fff")}</g>;
case "social":return <g>{titlebar(address,"old")}{box(30,67,840,70,a)}{T(49,113,36,t,"#fff",700)}{nav(112,["Home","Friends","Inbox"],496,112,"#fff")}{box(30,150,202,364,"#fff","#9babc0")}{miniLandscape(47,169,166,112,4)}{T(49,311,18,"Jamie Rivers",fg,700)}{ruled(48,336,149,5,"#7894af",22)}{box(247,150,410,364,"#fff","#9babc0")}{T(265,187,23,"The wall",a,700)}{repeat(3,i=><g>{box(265,208+i*96,52,50,["#a9b9cd","#e3be99","#c9bfda"][i])}{T(331,227+i*96,13,["Morgan R.","Casey B.","Lou S."][i],a,700)}{ruled(331,245+i*96,295,3,"#8495a0",12)}</g>)}{box(673,150,197,364,"#fff","#9babc0")}{T(689,186,17,"Friends (32)",a,700)}{repeat(9,i=>box(689+(i%3)*53,212+Math.floor(i/3)*54,43,42,["#a1c0c2","#d5c0a2","#beb7ce"][i%3]))}</g>;
default: return null;
}};

const frame=(x,y,w,h,col="#111924",r=14)=>box(x,y,w,h,col,"#4b5254",r);
const label=(x,y,n,accent=a)=>T(x,y,11,n,accent,700,"start","monospace");
const card=(x,y,w,h,c,n,i,shade=fg)=><g>
{box(x,y,w,h,c,"none",7)}{miniLandscape(x+10,y+10,w-20,h-52,i)}{T(x+13,y+h-15,14,n,shade,700)}
</g>;
const modern=(mode)=>{
switch(mode) {
case "gloss":return <g>{titlebar(address,"black")}{box(0,50,900,498,"url(#wash-"+id+")")}{T(52,119,26,t,"#e9f6ff",700)}{nav(115,["Product","Gallery","Store"],515,110,"#edf4f8")}{T(55,260,72,"Touch the music.","#f4fbfe",700)}{T(57,301,23,sub,"#c0d9e9")}{box(57,329,160,42,"url(#gloss-"+id+")","#87dafb",22)}{T(137,357,16,"Explore", "#fff",700,"middle")}{frame(622,147,166,329,"#1b2029",26)}{box(634,184,142,241,"#2a4255")}{miniLandscape(634,184,142,147,4)}{repeat(4,i=>box(645+i*31,380,23,23,["#4961bc","#75a840","#ec7d3c","#8e65ab"][i],"#bdc3ca",5))}{dot(705,451,11,"#222633","#64676e")}</g>;
case "grid":return <g>{titlebar(address,"old")}{T(49,121,56,t,fg,400)}{T(822,118,13,"ISSUE · 08",a,700,"end","monospace")}{line(48,146,850,146,a,2)}{repeat(12,i=>line(48+i*69,147,48+i*69,505,"#9274542c"))}{miniLandscape(49,169,530,250,1)}{box(597,170,253,251,"#f5e1be")}{T(610,212,23,"Letters from away",fg,700)}{ruled(611,238,222,8,"#968167",16)}{T(50,465,21,"A page in twelve columns",fg,700)}{T(599,463,14,"ESSAYS  /  REVIEWS  /  INDEX",a,700)}</g>;
case "feed":return <g>{titlebar(address,"old")}{box(165,75,569,46,"#50b5db","none",8)}{T(186,108,24,t,"#082d42",700)}{box(166,135,409,369,"#fff","#b4d4e1",8)}{box(587,135,146,369,"#e8f6f8","#b4d4e1",8)}{T(184,169,18,"What are you doing?",fg,700)}{box(184,181,373,42,"#fff","#91b8cd",5)}{box(472,234,85,28,"#bde4ed","#79bed5",5)}{T(499,252,12,"Post",a,700)}
{repeat(3,i=><g>{line(181,275+i*67,558,275+i*67,"#deebec")}{dot(206,301+i*67,15,["#dbc2a1","#b2c2d7","#ebafc1"][i])}{T(234,304+i*67,14,["@riverline","@northbound","@newstation"][i],a,700)}{line(234,319+i*67,528,319+i*67,"#8ba0a7")}</g>)}{T(600,167,15,"Following",fg,700)}{ruled(600,193,115,6,"#79a7bc",23)}</g>;
case "responsive":return <g>{titlebar(address,"old")}{T(49,119,43,t,fg,700)}{T(51,147,18,sub,a)}{frame(53,171,526,283,"#303c3b",11)}{box(63,181,506,261,"#faf7eb","none",3)}{T(78,211,17,"THE FIELD REPORT",fg,700)}{repeat(3,i=>card(78+158*i,229,146,133,["#e4e9dc","#efe5d5","#dbe7e4"][i],["Origins","Stories","Places"][i],i,fg))}{frame(648,161,175,345,"#303c3b",17)}{box(658,180,155,298,"#faf7eb","none",2)}{T(666,206,12,"THE FIELD REPORT",fg,700)}{repeat(2,i=>card(667,219+i*113,137,105,"#e4e9dc",["Origins","Stories"][i],i,fg))}{line(649,523,823,523,a)}{line(53,475,578,475,a)}{T(315,500,12,"WIDE LAYOUT · THREE COLUMNS",a,700,"middle","monospace")}{T(736,542,12,"NARROW · ONE COLUMN",a,700,"middle","monospace")}</g>;
case "pins":return <g>{titlebar(address,"old")}{box(0,50,900,62,"#fff")}{T(45,95,34,t,a,700,"start","Georgia")}{box(364,71,285,26,"#f3f1f0","#ddd",5)}{T(380,88,13,"Search inspiration",fg)}{nav(89,["Boards","Pins"],717,85,a)}
{repeat(8,i=>{const col=i%4;const row=Math.floor(i/4);const hs=[163,119,192,146];return card(38+col*209,row===0?128:145+hs[col],191,row===0?hs[col]:178-[4,8,35,7][col],"#fff",["Coast walk","Café notes","Late summer","Evenings","Field colors","Quiet shapes","The outing","Soft rooms"][i],i,fg);})}</g>;
case "metro":return <g>{T(53,122,53,t,fg,400)}{T(57,153,15,"START   /   FIELD NOTES",a,700)}{box(56,185,357,150,"#1264ad")}{T(77,302,36,"Discover","#fff",700)}{dot(332,245,31,"none","#d2eaf9")}{line(332,224,332,266,"#d2eaf9",3)}{line(311,245,353,245,"#d2eaf9",3)}
{box(424,185,173,150,"#0d8475")}{T(442,306,23,"Messages","#fff",700)}{box(607,185,235,150,"#843e8c")}{T(629,305,33,"People","#fff",700)}
{box(56,347,173,150,"#a74326")}{T(77,465,26,"Music","#fff",700)}{miniLandscape(240,347,357,150,2)}{T(263,471,35,"Places","#fff",700)}{box(607,347,235,150,"#35568d")}{T(630,469,26,"Calendar","#fff",700)}</g>;
case "hero":return <g>{miniLandscape(0,0,900,548,3)}{box(0,0,900,548,"#102716","none",0,.54)}{T(48,61,17,"FIELD / NOTES","#f9f3e7",700)}{nav(61,["EXPLORE","STORIES","ABOUT"],546,106,"#fff")} {line(48,84,852,84,"#dfecce")} {T(450,278,85,t,"#fffaf0",700,"middle")}{T(450,318,21,sub,"#eaf4e2",400,"middle","Georgia")}{box(360,361,181,49,"none","#f6faef",2)}{T(450,392,15,"WATCH THE FILM","#f7faef",700,"middle")}{T(450,490,15,"↓","#f7faef",700,"middle")}</g>;
case "material":return <g>{box(0,0,900,125,a)}{T(39,78,25,"☰","#fff")}{T(91,78,36,t,"#fff",700)}{nav(103,["EXPLORE","NEARBY","SAVED"],43,133,"#e4f1ec")}{repeat(3,i=><g>{box(40+279*i,154,260,297,"#9ba5a7","none",4,.35)}{box(38+279*i,150,260,296,"#fff","none",4)}{miniLandscape(38+279*i,150,260,144,i+1)}{T(55+279*i,333,24,["Forest path","Quiet lake","Sunset ridge"][i],fg,700)}{ruled(55+279*i,358,201,2,"#83999b",15)}{T(57+279*i,417,13,"EXPLORE",a,700)}</g>)}{dot(816,477,34,"#f0b63e")}{line(803,477,829,477,"#18272d",2)}{line(816,464,816,490,"#18272d",2)}</g>;
case "story":return <g>{box(0,0,900,548,"#ede6d2")}{miniLandscape(0,0,900,351,1)}{box(0,0,900,351,"#2f1f32","none",0,.52)}{T(449,75,16,"THE FIELD NOTES JOURNAL","#fff3d6",700,"middle","monospace")}{line(372,98,529,98,a)}{T(450,210,76,t,"#fff3d6",400,"middle")}{T(450,249,18,"Chapter 1 of 4  /  A journey downstream","#fff3d6",400,"middle")}{box(184,330,532,190,"#f9f3df")}{T(208,384,31,"The water keeps a record","#302824",400)}{ruled(209,411,473,5,"#9f7260",16)}</g>;
case "brutal":return <g>{box(18,17,864,511,"none",fg,0)}{box(18,17,864,58,fg)}{T(43,55,14,"INDEX ♠    LINKS    FILES    CONTACT","#f9ecc7",700)}{T(40,169,78,t,fg,900)}{path("M490 195h390v290H490z",a)}{path("m523 430 267-214 63 0-253 243Z","#f7f355")}{T(530,373,101,"01",fg,900)}{T(42,243,19,sub,fg,700)}{repeat(4,i=><g>{box(41,272+i*51,418,44,"none",fg)}{T(54,300+i*51,19,["01  STATIC FILES  ↗","02  IMAGES        ↗","03  OPEN ARCHIVE  ↗","04  MAKE CONTACT  ↗"][i],a,900)}</g>)}</g>;
case "systems":return <g>{box(0,0,900,65,"#fff")}{T(34,42,22,t,a,700)}{nav(42,["Guide","Components","Resources"],542,121,a)}{box(0,65,206,483,"#d3ddf3")}{T(25,113,13,"COMPONENT INDEX",a,700)}{["Foundations","Color","Typography","Buttons","Navigation","Lists"].map((s,i)=><g key={s}>{T(25,154+i*52,17,s,i===3?a:fg,i===3?700:400)}</g>)}{T(236,127,42,"Buttons",fg,700)}{T(238,159,17,sub,fg)}{box(237,190,623,230,"#fff","#aebfe0",8)}{T(260,230,13,"PRIMARY / SECONDARY / TEXT",a,700)}{chips(259,258,["Continue","Cancel","Learn more"],a,a)}{ruled(262,325,529,3,"#98aed0",19)}{T(237,467,14,"Consistent states and tokens make patterns reusable.",a,700)}</g>;
case "saas":return <g>{T(52,63,21,"flowdesk.",a,700)}{nav(61,["Features","Pricing","About"],477,96,fg)}{box(765,35,83,39,a,"none",8)}{T(806,60,13,"Sign up","#fff",700,"middle")}{T(53,202,49,t,fg,700)}{T(54,241,18,sub,a)}{box(54,276,132,42,a,"none",8)}{T(121,302,15,"Get started","#fff",700,"middle")}{path("M484 157c-57 58-48 166 34 211s170 40 249-17 116-134 61-184c-86-79-261-91-344-10z","#c6b5ff")}{box(600,154,181,200,"#fff","none",19)}{repeat(4,i=><g>{box(623,183+i*37,135,27,["#d9ceff","#aff1df","#f2c7e4","#c2ceff"][i],"none",7)}{dot(636,196+i*37,4,a)}{line(648,196+i*37,743,196+i*37,a)}</g>)}{dot(542,293,33,"#f6a36d")}{path("M493 376c16-52 45-57 78-43 17 8 26 37 42 53Z","#4e2e9c")}{T(54,464,14,"PLAN ONE THING  ·  SHARE ONE PLACE  ·  FINISH TOGETHER",a,700)}</g>;
case "dark":return <g>{box(0,0,206,548,"#222631")}{T(30,63,27,"Sonic",fg,700)}{T(29,96,14,"SESSION",a,700)}{T(31,162,14,"Home",a,700)}{T(31,202,14,"Browse",fg,700)}{T(31,242,14,"Your library",fg,700)}{box(206,0,694,224,"#384758")}{T(236,91,28,"GOOD EVENING",fg,700)}{T(235,150,52,t,fg,700)}{T(238,184,16,sub,"#dcedf6")}{repeat(4,i=><g>{box(233+i*157,258,145,181,"#252934","none",6)}{miniLandscape(244+i*157,268,123,108,i)}{T(243+i*157,408,13,["Chill / works","Night air","Late summer","Wavelengths"][i],fg,700)}</g>)}{box(206,469,694,79,"#242a34")}{dot(251,506,20,a)}{path("M247 497v18l14-9Z","#20232b")}{line(291,507,854,507,"#697582",3)}{line(291,507,493,507,a,3)}</g>;
default:return null;
}};

const recent=(mode)=>{
switch(mode) {
case "soft":return <g>{T(52,81,31,t,fg,700)}{nav(73,["Places","Nearby","Saved"],539,111,a)}{T(52,194,52,"Your neighborhood.",fg,700)}{T(54,232,20,sub,a)}
{repeat(3,i=><g>{box(58+283*i,288,219,171,"#c5cbd5","none",29)}{box(51+283*i,278,219,171,"#f5f6f8","none",29)}{box(57+283*i,285,219,171,"#e6e8eb","none",28)}{dot(109+283*i,332,22,["#d9d9ff","#e7d9ed","#d6e2df"][i])}{T(109+283*i,339,18,["↗","☀","◇"][i],a,700,"middle")}{T(82+283*i,398,20,["Walks","Markets","Nearby"][i],fg,700)}</g>)}{T(54,508,13,"THE NEIGHBORHOOD, ONE GOOD THING AT A TIME",a,700)}</g>;
case "blocks":return <g>{box(0,0,237,548,"#eae6da")}{T(25,61,22,"Field Notes",fg,700)}{line(25,81,209,81,"#c7c1b5")}{["Workspace","Getting started","Team journal","Project board","Archive"].map((s,i)=><g key={s}>{box(19,110+i*39,196,32,i===1?"#dcd4e1":"none","none",5)}{T(34,132+i*39,14,"▣  "+s,fg,i===1?700:400)}</g>)}{T(282,65,13,"WORKSPACE  /  GUIDE",a,700)}{miniLandscape(281,90,565,110,2)}{T(283,259,44,t,fg,700)}{T(284,293,17,sub,a)}{box(280,317,565,58,"#e9def0","none",8)}{T(300,351,15,"✦   Add a block or open an item below.",fg,700)}{T(285,412,16,"▾  Preparing for the week",fg,700)}{T(287,455,16,"□  Collect notes and share what’s changing.",fg)}{T(287,497,16,"□  Review the team’s next priorities.",fg)}</g>;
case "type":return <g>{T(48,63,13,"TYPE LAB  //  22",a,700,"start","monospace")}{T(850,63,13,"STRETCH / SQUEEZE / REPEAT",a,700,"end","monospace")}{line(50,90,851,90,fg)}{T(56,230,138,"STRETCH.",a,900)}{T(56,352,116,"SQUEEZE.",fg,900)}{path("M55 382h790v49H55z",a)}{T(77,415,18,sub,"#fff",700)}{line(56,489,847,489,fg)}{dot(487,489,12,a)}{T(56,520,12,"WIDTH AXIS",fg,700,"start","monospace")}</g>;
case "bento":return <g>{T(42,66,22,"FIELD / INDEX",a,700)}{T(42,123,47,t,fg,700)}{box(40,145,466,235,"#2d3b5c","none",23)}{path("M76 318c67-168 261-155 390-55-38 87-194 124-390 55Z","#aaa4e5")}{path("M126 309c60-80 164-107 277-35-38 65-205 89-277 35Z","#d3d2f3")}{T(67,186,16,"ONE CLEAR FOCUS",fg,700)}{box(522,145,337,110,"#d9fe9b","none",23)}{T(551,221,53,"4×", "#1b3827",700)}{T(656,213,18,"MORE SPACE","#1b3827",700)}{box(522,270,337,110,"#594c76","none",23)}{repeat(6,i=>dot(555+i*53,323,10+i*1.5,["#e6b4e3","#dcd1fe","#dff4a2"][i%3]))}{box(40,397,257,111,"#443856","none",23)}{T(62,461,23,"Collect",fg,700)}{box(310,397,277,111,"#354d4a","none",23)}{T(335,461,23,"Compare",fg,700)}{box(599,397,260,111,"#3f445d","none",23)}{T(622,461,23,"Create",fg,700)}</g>;
case "layers":return <g>{box(0,0,900,548,"url(#wash-"+id+")")}{dot(652,222,159,"#b87bca","none",.58)}{dot(580,249,114,"#9850c3","none",.62)}{path("M594 86c167 38 256 166 194 279S437 428 574 278s-65-200 20-192","#a795e9","none")}{path("M711 111c65 83 60 122 8 177-44 47-184 89-197 150 111 28 267-25 301-144 30-102-45-154-112-183Z","#df9ec7")}{box(344,126,421,325,"#7c6ac5","#dbc6fd",26,.33)}{box(401,158,381,306,"#ebe6ff","#ecd8ff",26,.24)}{T(452,210,14,"DEPTH / LAYER 04",fg,700)}{ruled(453,249,262,4,"#f5cdf0",19)}{box(445,355,132,37,"#ede4ff","none",18,.8)}{T(509,379,13,"Open layer","#3d2d59",700,"middle")}{T(43,70,21,"SPATIAL STUDIO",fg,700)}{T(43,291,44,"Layer by layer.",fg,700)}{T(43,330,16,sub,"#efcdef",700)}{T(43,486,14,"UI IN FRONT. ART BEHIND.",fg,700)}</g>;
case "express":return <g>{box(35,38,830,53,"#faf5ff","none",26)}{T(57,72,21,"a shape for you.",fg,700)}{nav(71,["PLAY","TUNE","ABOUT"],566,96,a)}{T(56,194,63,t,fg,700)}{T(60,234,22,sub,a,700)}{path("M603 111l66 8 37 65 72 7 24 65-52 47-5 72-68 28-53-50-78 8-37-63 40-64-12-66Z","#b18ef4")}{dot(665,263,69,"#3a2261")}{dot(643,254,9,"#f7ddfa")}{dot(684,254,9,"#f7ddfa")}{path("M630 278c7 26 62 26 69 0","none","#f7ddfa",4)}{box(59,278,200,63,"#4e2b85","none",32)}{T(160,317,21,"Start shaping","#fff",700,"middle")}{box(58,405,400,90,"#f7c6e2","none",28)}{T(89,458,25,"Radical familiarity",fg,700)}{box(475,405,367,90,"#d8e7ba","none",28)}{T(504,458,25,"Choose your form",fg,700)}</g>;
case "adaptive":return <g>{T(43,62,16,t,a,700,"start","monospace")}{T(855,62,12,"CONTAINER-AWARE INTERFACES",fg,700,"end","monospace")}{line(44,86,855,86,"#616378")}{T(43,170,58,"One design.",fg,700)}{T(43,227,58,"Many shapes.",a,700)}{T(46,262,17,sub,fg)}
{box(43,300,477,179,"#26283a","#6c6478",13)}{miniLandscape(54,311,206,157,4)}{T(277,345,16,"FIELD SIGNAL 01",a,700)}{ruled(277,366,214,3,"#857d92",15)}{box(278,414,102,32,"#f9aa7b","none",16)}{T(328,435,13,"Overview",bg,700,"middle")}
{box(548,281,149,230,"#26283a","#6c6478",13)}{miniLandscape(556,290,132,111,4)}{T(559,426,13,"SIGNAL 01",a,700)}{ruled(560,449,120,2,"#857d92",12)}
{box(725,312,130,159,"#26283a","#6c6478",13)}{miniLandscape(733,321,113,62,4)}{T(737,414,12,"SIGNAL 01",a,700)}{line(737,434,844,434,"#857d92",2)}
{T(45,515,11,"WIDE COLLECTION",a,700,"start","monospace")}{T(727,515,11,"COMPACT",a,700,"start","monospace")}</g>;
default:return null;
}};
return render(mode) ?? modern(mode) ?? recent(mode);
}
export default function Specimen({year}) {
const yn=Number(year);
const numeric=Number.isFinite(yn)?Math.trunc(yn):1990;
const idx=Math.min(36,Math.max(0,numeric-1990));
const [mode,title,sub,font,bg,fg,accent,descriptor]=entries[idx];
const id="spec"+idx;
return <svg viewBox="0 0 900 548" width="900" height="548" style={{display:"block",width:"100%",height:"auto",background:bg}} role="img" aria-label={(idx+1990)+" design reconstruction: "+descriptor} xmlns="http://www.w3.org/2000/svg">
<title>{(idx+1990)+" design reconstruction: "+descriptor}</title>
<defs>
<pattern id={"dots-"+id} width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2" fill={accent}/><path d="M13 14h5m-2.5-2.5v5" stroke={accent}/></pattern>
<linearGradient id={"wash-"+id} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={bg}/><stop offset="1" stopColor={idx===17?"#315361":"#61418b"}/></linearGradient>
<linearGradient id={"gloss-"+id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#83d9ff"/><stop offset=".49" stopColor="#4ba0ca"/><stop offset=".5" stopColor="#1b6a9f"/><stop offset="1" stopColor="#2675a6"/></linearGradient>
</defs>
<rect width={W} height={H} fill={bg}/>
{scene(mode,title,sub,font,bg,fg,accent,idx+1990,id)}
</svg>;
}
