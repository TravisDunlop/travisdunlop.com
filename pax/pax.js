{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LO=2.2,HI=3.3;
const BGG="https://boardgamegeek.com/boardgame/";
// All 74 First Look games: [name, bgg id or "", rating, buy]
const ALL=[["1953 Everest","473012/1953-everest",8.2,""],["Abaku","173390/abaku",6.3,""],["The Bird","475467/the-bird",5.6,"Z"],["Blancat","462649/blancat",6.8,"Z"],["Bluffit","450039/bluffit",7.0,"Z"],["Bologna","473556/bologna",7.0,"Z-pre"],["Buried Memories","473933/buried-memories",6.6,""],["Buskers","478833/buskers",6.7,""],["Carcassonne Labyrinth","469594/carcassonne-labyrinth",7.3,""],["Caribe","475390/caribe",7.7,"Z"],["Carpet Racers","474289/carpet-racers",6.6,""],["Chopstick Tightrope","483021/chopstick-tightrope",7.6,""],["Class of '89","442093/class-of-89",7.4,"Paverson 2433"],["Council of Serpents","466023/council-of-serpents",7.0,"Z"],["Deae Via","475105/deae-via",6.9,""],["Diables","469504/diables",7.7,"Z"],["Drops of Evil","475466/drops-of-evil",7.7,"Z-pre"],["Entropy","462941/entropy",7.6,"Z"],["Eternamente Temporário","472319/eternamente-temporario",9.0,"Z"],["Fadenfroh","475685/fadenfroh",7.6,""],["Fliegen kriegen","470090/fliegen-kriegen",5.3,""],["Flixo","475228/flixo",6.5,""],["Fragments: Solara","465738/fragments-solara",7.3,""],["Frosted Blooms","449853/frosted-blooms",7.4,""],["The Glasgow Train Robbery","450539/the-glasgow-train-robbery",7.8,"Z"],["The Good Farmer","481889/the-good-farmer",7.2,"NS"],["Greylune","459401/greylune",7.7,"Z"],["Grinivil","369627/grinivil",8.1,""],["Hyakuju Parade","479809/hyakuju-parade",7.1,"NS"],["Kakatua","478769/kakatua",7.3,""],["Kinsokuchi","473862/kinsokuchi-jin-zu-di",6.8,""],["Kitchen Rally","475864/kitchen-rally",6.2,""],["Kori Meiro","482717/kori-meiro",7.5,"Z"],["Korokoro Kitchen Scramble","480724/korokoro-kitchen-scramble",7.2,"NS"],["LOTR: Return of the King Trick-Taking","482565/the-lord-of-the-rings-the-return-of-the-king-trick",7.7,""],["Medico","472021/medico",7.3,"Z"],["Merge Take","482067/merge-take",7.4,"NS"],["Mole Racing","475383/mole-racing",7.4,"Z"],["Music Nonsense","479478/music-nonsense",6.4,""],["My Extreme Skatepark","479479/my-extreme-skatepark",5.9,""],["Northgreen","471165/northgreen",7.8,""],["Not So Fast","453530/not-so-fast",6.6,""],["Oil Rock","470814/oil-rock",7.8,""],["Orcs up!","458824/orcs-up",6.8,"Z"],["Bird Club","",null,"NS"],["Canopy of Spirits","",null,"NS"],["Only Cats","",null,"NS"],["/SLASH","",null,""],["Panorama","462763/panorama",7.1,"Z"],["Queen Alice","456236/queen-alice",8.2,""],["Restore","470721/restore",7.2,"Z"],["Rival Seas","458399/rival-seas",7.9,""],["Rooms & Roomies","473557/rooms-and-roomies",7.6,""],["Rough Roads","482645/rough-roads",7.5,""],["Snow Planner","394094/snow-planner",7.6,"Z"],["Snowp","452143/snowp",7.6,"Z"],["Sobakistan: Land of Dogs","462391/sobakistan-land-of-dogs",7.1,""],["Spooky Bar","468949/spooky-bar",6.9,""],["Spy Team","478341/spy-team",7.6,""],["Spyworld","454696/spyworld",6.7,""],["Stars of Ilumeïa","447208/stars-of-ilumeia",7.7,""],["Stellar Ventures","359963/stellar-ventures",7.7,"TableTapas 4034"],["Strange Slot Simulator","468535/strange-slot-simulator",5.8,""],["Tideward","480912/tideward",7.6,""],["Timespan","462479/timespan",7.6,"Z"],["Tinctura","458320/tinctura",7.6,""],["Trencadís: A Mosaic of Words","473927/trencadis-a-mosaic-of-words",7.7,"Z"],["Trick of Balance","479749/trick-of-balance",7.4,"NS"],["Trick Stakes","420932/trick-stakes",7.0,"Z"],["Upside Town","455353/upside-town",8.2,""],["Valley of Sky Lanterns","473111/valley-of-sky-lanterns",7.7,"Z"],["Wireless","474481/wireless",7.3,""],["Word Buffet","459462/word-buffet",7.0,""],["Yōkai Yen?!!","472980/yokai-yen",6.2,"Z"]];
// Known weights (BGG unless noted) and colours for the shelf
const W={"Tideward":2.0,"Drops of Evil":2.5,"Caribe":2.56,"Timespan":2.78,"The Glasgow Train Robbery":2.91,"Northgreen":3.0,"Oil Rock":3.0,"Stellar Ventures":3.0,"Rival Seas":3.3,"Entropy":3.64,"Grinivil":3.67};
const EST={"Queen Alice":"Mid-heavy","Class of '89":"Medium","Greylune":"Mid (worker placement)","Valley of Sky Lanterns":"Mid (60–90 min)","LOTR: Return of the King Trick-Taking":"Light (trick-taker)","Trick of Balance":"Light (trick-taker)","Trick Stakes":"Light (trick-taker)","Word Buffet":"Light (word game)","Trencadís: A Mosaic of Words":"Light (word game)"};
const COL=["#3d7bd9","#d93a2b","#2f8f5b","#c27a2c","#8a4fd1","#3fa7b5","#d0679b","#7a6a52","#4a6fd1","#b8452f","#5a5a70"];
const games=[
 {id:"caribe",n:"Caribe",pub:"Buy at Zulu's",w:2.56,pl:"1–4",t:"50–100 min",d:"19th-century naturalists exploring the Caribbean for rare species like flamingos and sea turtles, then publishing theories for academic prestige. Rated 7.7.",m:["Multi-use cards","Modular board","Exploration","Competitive"],pick:true},
 {id:"drops",n:"Drops of Evil",pub:"Horrible Guild · preorder at Zulu's",w:2.5,pl:"1–4",t:"60 min",d:"Witches brewing the most potent poison: familiars gather ingredients in the forest and your lab combines them into potions. A tight, puzzly euro. Rated 7.7.",m:["Worker placement","Pattern building","Puzzle"],pick:true},
 {id:"timespan",n:"Timespan",pub:"Alion · buy at Zulu's",w:2.78,pl:"1–5",t:"90 min",d:"Take a civilization from the stone age to the space age in 90 minutes. No combat; you build an economic engine from historic people, buildings and wonders. Rated 7.6.",m:["Engine building","Tableau","Simultaneous turns","Asymmetric civs","Low interaction"],pick:true},
 {id:"greylune",n:"Greylune",pub:"Sorry We Are French · buy at Zulu's",w:null,est:"Mid (worker placement)",pl:"2–4",t:"45–90 min",d:"Villagers in a fantasy city, with quests and encounters on top. From the designer of Caylus; a successor to Spyrium. Rated 7.7.",m:["Worker placement","Timing","Quests","Competitive"]},
 {id:"northgreen",n:"Northgreen",pub:"First Look only",w:3.0,pl:"1–4",t:"60–120 min",d:"Reforesting Iceland: grow crops, raise sheep and horses, lay terrain tiles and push research tracks over 9 rounds. A classic farming-style euro. Rated 7.8.",m:["Worker placement","Tile laying","Multiple paths to victory"]},
 {id:"oilrock",n:"Oil Rock",pub:"Cranio Creations",w:3.0,pl:"2–4",t:"90 min",d:"Rival oil companies building rigs, upgrading refineries and tuning production chains on a hex map. A Marco Piola Caselli design. Rated 7.8.",m:["Rondel","Worker placement","Asymmetric powers","Production chains"]},
 {id:"glasgow",n:"The Glasgow Train Robbery",pub:"Buy at Zulu's",w:2.91,pl:"2 only",t:"30–45 min",d:"Pull off the 1963 Great Train Robbery together: one player plans from the Glasgow side, the other executes on the train, and you can barely talk. Rated 7.8.",m:["Co-op","Asymmetric roles","Limited communication","Race the clock"]},
 {id:"class89",n:"Class of '89",pub:"Paverson Games · booth 2433",w:null,est:"Medium",pl:"1–4",t:"25 min",d:"You run the 1989 yearbook club, filling your board with teachers and the students who match their goals. Retro 80s theme. Rated 7.4.",m:["Tile placement","Set collection","Spatial puzzle"]},
 {id:"lanterns",n:"Valley of Sky Lanterns",pub:"Taiwan Boardgame Design · buy at Zulu's",w:null,est:"Mid (60–90 min)",pl:"1–4",t:"60–90 min",d:"A Taiwanese mining town launching sky lanterns and building railways. Draft dice from a shared board and use cards for lanterns, rails or orders. Rated 7.7.",m:["Dice drafting","Multi-use cards","Order fulfilment"]},
 {id:"tideward",n:"Tideward",pub:"Avalon Hill (2027)",w:2.0,pl:"2–4",t:"45 min",d:"Guide baby sea turtles from nest to sea while dodging ghost crabs; the tide board rotates each round and carries everyone along. Lighter; out in 2027. Rated 7.6.",m:["Rotating board","Hidden goals","Light"]},
 {id:"lotr",n:"LOTR: Return of the King Trick-Taking",pub:"First Look only",w:null,est:"Light (trick-taker)",pl:"1–4",t:"?",d:"The finale of the co-op LOTR trick-taking series, played as a 20-chapter campaign. Playable without the first two. Rated 7.7.",m:["Trick-taking","Co-op","Campaign"]},
 {id:"eterna",n:"Eternamente Temporário",pub:"Buy at Zulu's",w:null,est:"Unknown",pl:"4–6",t:"40–75 min",d:"Abducted humans stuck in a series of simulations, working with temporary partners to escape. A sci-fi climbing card game. Rated 9.0 (few votes).",m:["Climbing / shedding","Shifting partners","Card game"]}
];
const tag=b=>b==="Z"?"Zulu's":b==="Z-pre"?"Zulu's (preorder)":b==="NS"?"Ninja Star":b;
const kind=n=>{const w=W[n];if(w!=null)return w>3.35?"heavy":w<2.2?"light":"fit";const e=EST[n]||"";return /Mid|Medium/.test(e)?"fit":/Light/.test(e)?"light":/heavy/i.test(e)?"heavy":"unknown"};

let store={};
try{store=JSON.parse(localStorage.getItem("paxu-guide")||"{}")}catch(e){store={}}
const save=()=>{try{localStorage.setItem("paxu-guide",JSON.stringify(store))}catch(e){}};
let filter="all";
const pos=w=>((w-1)/4*100);
const fits=g=>g.w!=null?g.w>=LO-.25&&g.w<=HI:kind(g.n)==="fit";
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-");

const $=id=>document.getElementById(id)||{};
$("ticks").innerHTML=[1,2,3,4,5].map(v=>`<span style="left:${pos(v)}%">${v}</span>`).join("");
const rated=Object.entries(W).sort((a,b)=>a[1]-b[1]);
$("shelf").innerHTML=rated.map(([n,w],i)=>{const r=ALL.find(x=>x[0]===n);return `<div class="row"><div class="nm">${esc(n)}<small>${r&&r[3]?esc(tag(r[3])):"Play only"}${w>HI?" · too heavy":""}</small></div><div class="track"><div class="sweet" style="left:${pos(LO)}%;width:${pos(HI)-pos(LO)}%"></div><div class="box" style="left:${pos(w)}%;background:${COL[i%COL.length]}${w>HI?";opacity:.45":""}" title="${esc(n)}"></div></div><div class="w">${w.toFixed(1)}</div></div>`}).join("");

function chk(id){return `<div class="chk"><label><input type="checkbox" id="${id}-want" ${store[id+"-want"]?"checked":""}> Want</label><label><input type="checkbox" id="${id}-played" ${store[id+"-played"]?"checked":""}> Played</label></div>`}
$("flGrid").innerHTML=games.map(g=>{const id=slug(g.n),u=(ALL.find(x=>x[0]===g.n)||[])[1];return `<article class="card${g.pick?" pick":""}">
  <h3>${esc(g.n)}</h3>
  <div class="meta"><span class="tag">${esc(g.pub)}</span>${g.w!=null?`<span class="tag ${fits(g)?"fit":""}">Weight ${g.w.toFixed(2)}</span>`:`<span class="tag no">${esc(g.est)}</span>`}<span class="tag">${esc(g.pl)} players</span>${g.t!=="?"?`<span class="tag">${esc(g.t)}</span>`:""}</div>
  <p>${esc(g.d)}</p>${g.m?`<div class="meta">${g.m.map(x=>`<span class="tag mech">${esc(x)}</span>`).join("")}</div>`:""}${u?`<a class="bgg" href="${BGG}${esc(u)}">View on BoardGameGeek</a>`:""}${chk(id)}</article>`}).join("");

function renderAll(){
 const rows=ALL.filter(([n,,,b])=>{const id=slug(n),k=kind(n);return filter==="all"||(filter==="fit"&&k==="fit")||(filter==="light"&&k==="light")||(filter==="buy"&&b)||(filter==="want"&&store[id+"-want"])||(filter==="played"&&store[id+"-played"])});
 const el=document.getElementById("allRows");
 if(!el)return;
 if(!rows.length){el.innerHTML=`<tr><td colspan="5" class="note">Nothing here yet.</td></tr>`;return}
 el.innerHTML=rows.map(([n,u,r,b])=>{const id=slug(n),k=kind(n),w=W[n];const wl=w!=null?w.toFixed(1):(EST[n]||"—");const badge=k==="fit"?`<span class="verdict v-go">Mid</span>`:k==="light"?`<span class="verdict v-maybe">Light</span>`:k==="heavy"?`<span class="verdict v-skip">Heavy</span>`:"";
  return `<tr><td>${u?`<a href="${BGG}${esc(u)}">${esc(n)}</a>`:esc(n)} ${badge}</td><td class="num" data-l="Rating">${r!=null?r.toFixed(1):"n/a"}</td><td class="num" data-l="Weight">${esc(wl)}</td><td>${b?esc(tag(b)):"<span class=\"note\">Play only</span>"}</td><td>${chk(id)}</td></tr>`}).join("");
}
document.addEventListener("change",e=>{if(e.target.type==="checkbox"&&e.target.closest(".chk")){store[e.target.id]=e.target.checked;save();document.querySelectorAll(`input[id="${e.target.id}"]`).forEach(x=>x.checked=e.target.checked);if(filter==="want"||filter==="played")renderAll()}});
document.querySelectorAll(".filters button").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.f;document.querySelectorAll(".filters button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));renderAll()}));
renderAll();

const expo=[
 ["GH-63A","Zulu's Board Games","Sells 22 First Look games: Caribe, Timespan, Greylune, Glasgow Train Robbery.","go"],
 ["GH-43A","Ninja Star Games","Japanese First Look imports: Korokoro Kitchen Scramble, Hyakuju Parade, Trick of Balance.","go"],
 ["3151","Stonemaier Games","Braided Skies demos and sales (weight 2.9, 60–90 min).","go"],
 ["3233","Oink Games","Small-box Japanese games. Light.","go"],
 ["3201","Last Night Games","Panda Royale and expansions.","go"],
 ["2433","Paverson Games","Class of '89 (medium).","maybe"],
 ["4034","TableTapas Games","Stellar Ventures (weight 3.0, 90–150 min).","maybe"],
 ["3859","Winsmith Games","Glimmerdeep.","maybe"],
 ["2611","Leder Games","Root and family. Mostly heavier.","maybe"],
 ["3102","Bitewing Games","Refreshed editions of classic games.","maybe"],
 ["3609","Button Shy Games","Wallet-sized 1–2 player games.","maybe"],
 ["3337","Saashi & Saashi","Mid-light Japanese games. Unconfirmed.","maybe"],
 ["3657","Terrible Games","Unusual games.","maybe"],
 ["2857 · 3800","Many Worlds Tavern · Pandemonium","Retailers.","maybe"],
 ["4300","Envy Born Games","Jason and the Argonauts (solo only).","skip"]
];
const events=[
 {t:"Sat 10am–1pm & 1:30–4:30pm",n:"Unpub playtesting",d:"Play unpublished prototypes.",v:"maybe"},
 {t:"Sat 4pm",n:"“These Games Are Not For Sale” panel",d:"Non-commercial and hobbyist games. Mothman Theatre.",v:"maybe"},
 {t:"Sat evening (time TBC)",n:"Saturday Night Showdown",d:"No details yet; check the app.",v:"maybe"},
 {t:"Any time",n:"Learn & Play lounge",d:"Volunteers teach games.",v:"go"},
 {t:"Check app",n:"Speed Puzzle Competition · Unmatched 2v2",d:"Casual competitions.",v:"maybe"},
 {t:"Sat 5–11pm",n:"Surviville megagame",d:"Dozens of players; takes the whole evening.",v:"skip"},
 {t:"Various",n:"Acquisitions Inc LIVE, RPG launches, TCG tournaments",d:"RPG and card-game events.",v:"skip"}
];
const V={go:["Worth it","v-go"],maybe:["Maybe","v-maybe"],skip:["Skip","v-skip"]};
$("expoRows").innerHTML=expo.map(([b,n,w,v])=>`<tr><td class="bn">${esc(b)}</td><td><b>${esc(n)}</b> <span class="verdict ${V[v][1]}">${V[v][0]}</span></td><td><span class="why">${esc(w)}</span></td></tr>`).join("");
$("evList").innerHTML=events.map(e=>`<li><span class="t">${esc(e.t)}</span><div><b>${esc(e.n)}</b> <span class="verdict ${V[e.v][1]}">${V[e.v][0]}</span><p class="note" style="margin:2px 0 0">${esc(e.d)}</p></div></li>`).join("");

}
