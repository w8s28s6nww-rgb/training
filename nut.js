(function(){
"use strict";
const SLOTS=[
  {id:"fruehstueck",name:"Frühstück"},
  {id:"snack",name:"Arbeits-Snack"},
  {id:"mittag",name:"Mittagessen"},
  {id:"abend",name:"Abendessen"}
];
const BAU=[
  {id:"bau-skyr-bowl",slot:"fruehstueck",name:"Skyr-Bowl",detail:"300 g Skyr, 50 g Haferflocken, Blaubeeren, 15 g Baumnüsse",kcal:500,p:41,f:14,kh:50},
  {id:"bau-eier",slot:"fruehstueck",name:"Eier-Teller",detail:"3 Eier + 100 g Eiklar, 2 Reiswaffeln, 30 g Bergkäse",kcal:500,p:38,f:24,kh:28},
  {id:"bau-whey-hafer",slot:"fruehstueck",name:"Schneller Whey-Hafer-Shake",detail:"40 g Whey, 300 ml Milch, 50 g Haferflocken, 10 g Baumnüsse",kcal:520,p:44,f:13,kh:52},
  {id:"bau-skyr-nuss",slot:"snack",name:"Skyr & Baumnüsse",detail:"200 g Skyr, 15 g Baumnüsse",kcal:230,p:24,f:10,kh:10},
  {id:"bau-buendner",slot:"snack",name:"Bündnerfleisch & Bergkäse",detail:"80 g Bündnerfleisch, 30 g Bergkäse",kcal:280,p:39,f:13,kh:1},
  {id:"bau-whey-waffel",slot:"snack",name:"Whey-Shake & 2 Reiswaffeln",detail:"35 g Whey mit Wasser, 2 Reiswaffeln",kcal:200,p:29,f:2,kh:16},
  {id:"bau-poulet-reis",slot:"mittag",name:"Poulet-Reis-Pfanne",detail:"200 g Poulet, 100 g Reis roh, Gemüse, 1 EL Olivenöl",kcal:750,p:52,f:18,kh:85},
  {id:"bau-hack-kartoffel",slot:"mittag",name:"Hack-Kartoffel-Pfanne",detail:"200 g Rindshack mager, 350 g Kartoffeln, Spinat, 1 EL Olivenöl",kcal:760,p:48,f:24,kh:78},
  {id:"bau-unterwegs",slot:"mittag",name:"Coop/Migros Unterwegs",detail:"180 g Pouletbrust + 1 Beutel Express-Reis + Gurke",kcal:700,p:46,f:15,kh:88},
  {id:"bau-fisch",slot:"abend",name:"Fisch/Steak mit Ofenkartoffeln",detail:"200 g Lachs/Steak, 280 g Kartoffeln, Gemüse, Olivenöl",kcal:720,p:46,f:28,kh:62},
  {id:"bau-omelett",slot:"abend",name:"Bauern-Omelett",detail:"4 Eier, 80 g Schinken/Feta, 200 g Kartoffeln, Spinat",kcal:680,p:42,f:28,kh:58}
];
const STAPLES=[
  {id:"st-skyr",name:"Skyr",kcal:63,p:11,f:0.2,kh:4},
  {id:"st-quark",name:"Magerquark",kcal:67,p:12.2,f:0.2,kh:4.1},
  {id:"st-poulet",name:"Pouletbrust",kcal:110,p:23,f:1.5,kh:0},
  {id:"st-hack",name:"Rindshack mager",kcal:143,p:20,f:7,kh:0},
  {id:"st-lachs",name:"Lachs",kcal:208,p:20,f:13,kh:0},
  {id:"st-steak",name:"Rindsteak mager",kcal:150,p:22,f:6.5,kh:0},
  {id:"st-ei",name:"Eier",kcal:143,p:12.6,f:9.5,kh:0.7},
  {id:"st-eiklar",name:"Eiklar",kcal:52,p:11,f:0.2,kh:0.7},
  {id:"st-bergkaese",name:"Bergkäse",kcal:380,p:27,f:30,kh:0.1},
  {id:"st-buendner",name:"Bündnerfleisch",kcal:178,p:38,f:2.8,kh:0.8},
  {id:"st-hafer",name:"Haferflocken",kcal:372,p:13.5,f:7,kh:59},
  {id:"st-reis-roh",name:"Reis roh",kcal:351,p:7.1,f:0.7,kh:78},
  {id:"st-reis-gar",name:"Reis gekocht",kcal:130,p:2.7,f:0.3,kh:28},
  {id:"st-kartoffel",name:"Kartoffeln",kcal:77,p:2,f:0.1,kh:17},
  {id:"st-oel",name:"Olivenöl",kcal:884,p:0,f:100,kh:0},
  {id:"st-nuss",name:"Baumnüsse",kcal:654,p:15.2,f:65.2,kh:13.7},
  {id:"st-whey",name:"Whey",kcal:380,p:75,f:5,kh:8},
  {id:"st-waffel",name:"Reiswaffeln",kcal:387,p:8.2,f:2.8,kh:81.5},
  {id:"st-beere",name:"Blaubeeren",kcal:57,p:0.7,f:0.3,kh:14.5},
  {id:"st-milch",name:"Milch",kcal:47,p:3.4,f:1.5,kh:4.8},
  {id:"st-schinken",name:"Schinken",kcal:107,p:18,f:3.5,kh:1},
  {id:"st-feta",name:"Feta",kcal:264,p:14.2,f:21.3,kh:4.1},
  {id:"st-spinat",name:"Spinat",kcal:23,p:2.9,f:0.4,kh:3.6},
  {id:"st-gurke",name:"Gurke",kcal:15,p:0.7,f:0.1,kh:3.6}
];
const DEF_T={kcal:2300,p:160,f:70,kh:null};
const GUT_SYM=["Blähungen","Gas","Krämpfe","Völlegefühl","Durchfall"];
const TRIG_GROUPS=[
  {id:"fructane",name:"Fructane",terms:["Weizenmehl","Hartweizen","Weizen","Roggenmehl","Roggen","Gerste","Zwiebelpulver","Zwiebeln","Zwiebel","Knoblauchpulver","Knoblauch","Schalotten","Schalotte","Lauch","Inulin","Oligofruktose","Oligofructose","Fructooligosaccharide","Chicorée","Chicoree","Zichorie","Wheat","Rye","Barley","Onion","Garlic","Leek","Shallot","Chicory","Oignon","Ail","Poireau"]},
  {id:"fructose",name:"Fructose",terms:["Glukose-Fruktose-Sirup","Glucose-Fructose-Sirup","Glukose-Fructose-Sirup","Invertzuckersirup","Fruchtzucker","Fruktose","Fructose","Agavendicksaft","Agavensirup","Apfelkonzentrat","Apfelsaft","Birnensaft","Honig","Mango","High Fructose","HFCS","Fruit sugar","Invert sugar","Honey","Agave","Apple juice","Pear juice"]},
  {id:"zuckeralkohole",name:"Zuckeralkohole",terms:["Sorbitol","Sorbit","Maltitol","Maltit","Xylitol","Xylit","Mannitol","Mannit","Isomalt","Erythritol","Erythrit","Lactitol","Lactit","E420","E965","E967","E421","E953","E968","E966"]},
  {id:"erdnuesse",name:"Erdnüsse",terms:["Erdnussöl","Erdnüsse","Erdnuss","Peanuts","Peanut","Arachides","Arachide","Groundnut"]}
];
const TRIG_DENY={
  weizen:["buchweizen"],
  wheat:["buckwheat"],
  lauch:["knoblauch"],
  honig:["honigmelone"],
  mango:["mangold","mangostane"]
};
const A=()=>window.__app;
const esc=s=>A().esc(s);
const num=v=>{if(v==null||v==="")return null;const n=typeof v==="number"?v:+String(v).trim().replace(",",".");return isFinite(n)?n:null};
const r0=n=>Math.round(+n||0);
const r1=n=>Math.round((+n||0)*10)/10;
const fmtN=n=>A().fmtN?A().fmtN(n):String(r0(n)).replace(/\B(?=(\d{3})+(?!\d))/g,"'");
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const slotName=id=>(SLOTS.find(s=>s.id===id)||{}).name||id;
function defaults(){return{targets:{...DEF_T},days:{},foods:[],meals:[],recent:[],gut:{},trigCustom:[]}}
function ensure(S){
  S=S||A().S;
  if(!S.nut||typeof S.nut!=="object")S.nut=defaults();
  const n=S.nut;
  if(!n.targets||typeof n.targets!=="object")n.targets={...DEF_T};
  ["kcal","p","f"].forEach(k=>{if(num(n.targets[k])==null)n.targets[k]=DEF_T[k]});
  if(n.targets.kh!=null&&n.targets.kh!==""&&num(n.targets.kh)==null)n.targets.kh=null;
  if(!n.days||typeof n.days!=="object")n.days={};
  if(!Array.isArray(n.foods))n.foods=[];
  if(!Array.isArray(n.meals))n.meals=[];
  if(!Array.isArray(n.recent))n.recent=[];
  if(!n.gut||typeof n.gut!=="object")n.gut={};
  if(!Array.isArray(n.trigCustom))n.trigCustom=[];
  n.trigCustom=n.trigCustom.map(x=>String(x||"").trim()).filter(Boolean);
  return n;
}
function foldTxt(s){
  return String(s==null?"":s).replace(/\u00df/g,"ss").replace(/\u1e9e/g,"ss").toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/<[^>]*>/g," ").replace(/[_:/,.;()[\]{}|+*"'`]/g," ").replace(/-/g," ")
    .replace(/\s+/g," ").trim();
}
function isWordChar(c){return !!c&&/[a-z0-9]/.test(c)}
function deniedAt(hay,idx,term){
  if(/weizen/.test(term)&&hay.slice(Math.max(0,idx-4),idx)==="buch")return true;
  if(term==="wheat"&&hay.slice(Math.max(0,idx-4),idx)==="buck")return true;
  const deny=TRIG_DENY[term]||[];
  return deny.some(w=>{
    const at=hay.lastIndexOf(w,idx);
    return at>=0&&at<=idx&&at+w.length>=idx+term.length;
  });
}
function hasEnum(hay,code){
  const n=String(code||"").replace(/^e/i,"");
  if(!/^\d{3,4}[a-z]?$/.test(n))return false;
  return new RegExp("(^|[^0-9])e\\s*"+n+"([^0-9]|$)").test(hay);
}
function hasTerm(hay,term){
  const t=foldTxt(term);
  if(!t||!hay)return false;
  if(/^e\d{3,4}[a-z]?$/.test(t))return hasEnum(hay,t);
  let i=0;
  while((i=hay.indexOf(t,i))>=0){
    if(deniedAt(hay,i,t)){i++;continue}
    const before=i?hay[i-1]:"";
    const after=hay[i+t.length]||"";
    const start=!isWordChar(before);
    const end=!isWordChar(after);
    if(start)return true;
    if(end&&t.length>=5)return true;
    i++;
  }
  return false;
}
function customTerms(){try{return (nut().trigCustom||[]).slice()}catch(e){return[]}}
function allTrigTerms(){
  const out=[];
  TRIG_GROUPS.forEach(g=>g.terms.forEach(name=>out.push({name,group:g.name,id:g.id})));
  customTerms().forEach(name=>out.push({name,group:"Eigene",id:"eigene"}));
  return out.sort((a,b)=>foldTxt(b.name).length-foldTxt(a.name).length);
}
function matchTriggers(input){
  let text="", tags="";
  if(input&&typeof input==="object"&&!Array.isArray(input)){
    text=[input.ingredients,input.ingredients_text_de,input.ingredients_text,input.name,input.brand,input.detail].filter(Boolean).join(" ");
    tags=[].concat(input.allergens||input.allergens_tags||[],input.additives||input.additives_tags||[]).join(" ");
  }else text=String(input||"");
  const hay=foldTxt(text+" "+tags);
  if(!hay)return[];
  const hits=[], seen=new Set();
  allTrigTerms().forEach(term=>{
    if(!hasTerm(hay,term.name))return;
    const key=foldTxt(term.name)+"|"+term.group;
    if(seen.has(key))return;
    seen.add(key);
    hits.push({name:term.name,group:term.group,id:term.id});
  });
  const folded=hits.map(h=>foldTxt(h.name));
  return hits.filter((h,i)=>!folded.some((n,j)=>j!==i&&n!==folded[i]&&n.indexOf(folded[i])>=0));
}
function productHay(p){
  if(!p)return{ingredients:"",allergens:[],additives:[]};
  return{
    ingredients:p.ingredients||p.ingredients_text_de||p.ingredients_text||"",
    allergens:p.allergens||p.allergens_tags||[],
    additives:p.additives||p.additives_tags||[]
  };
}
function matchProduct(p){
  const h=productHay(p);
  const hasList=!!String(h.ingredients||"").trim();
  const hits=matchTriggers({ingredients:h.ingredients,allergens:h.allergens,additives:h.additives});
  return{hasList,hits};
}
function attachTriggers(entry,src){
  const hits=src?matchProduct(src).hits:matchTriggers({name:entry.name,brand:entry.brand,detail:entry.detail});
  if(hits.length)entry.triggers=hits.map(h=>({name:h.name,group:h.group}));
  else delete entry.triggers;
  return entry;
}
function gutOf(date){
  const g=nut().gut[date];
  if(!g||typeof g!=="object")return null;
  const status=g.status==="gut"||g.status==="leicht"||g.status==="stark"?g.status:null;
  if(!status)return null;
  return{status,symptoms:Array.isArray(g.symptoms)?g.symptoms.filter(x=>GUT_SYM.includes(x)):[],note:String(g.note||"")};
}
function saveGut(date,patch){
  const n=nut(), cur=gutOf(date)||{status:null,symptoms:[],note:""};
  const next={...cur,...patch};
  if(!next.status){delete n.gut[date];persist();return null}
  if(next.status==="gut"){next.symptoms=[];}
  n.gut[date]={status:next.status,symptoms:next.symptoms||[],note:String(next.note||"").slice(0,120)};
  persist();
  return n.gut[date];
}
function entryTriggers(e){
  if(e&&Array.isArray(e.triggers)&&e.triggers.length)return e.triggers;
  return matchTriggers({name:e&&e.name,brand:e&&e.brand,detail:e&&e.detail});
}
function windowFoods(day){
  const dates=[day,A().add(day,-1)], names=new Set(), groups=new Set();
  dates.forEach(d=>entriesOf(d).forEach(e=>{
    if(e&&e.name)names.add(e.name);
    entryTriggers(e).forEach(t=>groups.add(t.group+" · "+t.name));
  }));
  return{names,groups};
}
function rankHits(symDays,goodDays,pick){
  const stats={};
  const bump=(day,kind)=>{
    pick(windowFoods(day)).forEach(k=>{
      stats[k]=stats[k]||{s:0,g:0};
      stats[k][kind]++;
    });
  };
  symDays.forEach(d=>bump(d,"s"));
  goodDays.forEach(d=>bump(d,"g"));
  return Object.keys(stats).map(name=>{
    const s=stats[name].s, g=stats[name].g, ns=symDays.length, ng=goodDays.length;
    return{name,s,g,ns,ng,rate:ns?s/ns:0,lift:(ns?s/ns:0)-(ng?g/ng:0)};
  }).filter(x=>x.s>0).sort((a,b)=>b.rate-a.rate||b.lift-a.lift||b.s-a.s||a.name.localeCompare(b.name,"de"));
}
function analyzeAusloeser(){
  const gut=nut().gut||{};
  const days=Object.keys(gut).sort();
  const symDays=days.filter(d=>{const g=gutOf(d);return g&&(g.status==="leicht"||g.status==="stark")});
  const goodDays=days.filter(d=>{const g=gutOf(d);return g&&g.status==="gut"});
  if(symDays.length<2)return{ready:false,symptomDays:symDays.length,goodDays:goodDays.length,foods:[],groups:[]};
  return{
    ready:true,
    symptomDays:symDays.length,
    goodDays:goodDays.length,
    foods:rankHits(symDays,goodDays,w=>w.names).slice(0,6),
    groups:rankHits(symDays,goodDays,w=>w.groups).slice(0,6)
  };
}
function nut(){return ensure()}
function targets(){
  const t=nut().targets, kcal=num(t.kcal)||2300, p=num(t.p)||160, f=num(t.f)||70;
  const kh=num(t.kh);
  return{kcal,p,f,kh:kh!=null?kh:Math.max(0,Math.round((kcal-p*4-f*9)/4)),khAuto:kh==null};
}
function dayOf(s,create){
  const n=nut();
  if(!n.days[s]&&create)n.days[s]={fruehstueck:[],snack:[],mittag:[],abend:[]};
  const d=n.days[s];
  if(d)SLOTS.forEach(x=>{if(!Array.isArray(d[x.id]))d[x.id]=[]});
  return d||{fruehstueck:[],snack:[],mittag:[],abend:[]};
}
function entriesOf(s){const d=dayOf(s);return SLOTS.flatMap(x=>d[x.id]||[])}
function sumList(list){return (list||[]).reduce((a,e)=>({kcal:a.kcal+(+e.kcal||0),p:a.p+(+e.p||0),f:a.f+(+e.f||0),kh:a.kh+(+e.kh||0)}),{kcal:0,p:0,f:0,kh:0})}
function daySum(s){return sumList(entriesOf(s))}
function persist(){A().save()}
function toast(t){A().toast(t)}
function refresh(){A().render();paintSheet();paintScan()}
function scale(per,grams){const g=Math.max(0,+grams||0)/100;return{kcal:r0(per.kcal*g),p:r1(per.p*g),f:r1(per.f*g),kh:r1(per.kh*g)}}
function perOf(x){return{kcal:+x.kcal||0,p:+x.p||0,f:+x.f||0,kh:+x.kh||0}}
function pushRecent(item){
  const n=nut();
  const key=(item.barcode||"")+"|"+item.name+"|"+(item.brand||"");
  n.recent=[{...item,key}].concat(n.recent.filter(x=>x.key!==key)).slice(0,16);
}
function addEntry(date,slot,entry){
  const d=dayOf(date,true);
  d[slot].push(entry);
  pushRecent({name:entry.name,brand:entry.brand||"",grams:entry.grams||null,kcal:entry.kcal,p:entry.p,f:entry.f,kh:entry.kh,per100:entry.per100||null,src:entry.src||"",barcode:entry.barcode||"",unit:entry.unit||"portion",ingredients:entry.ingredients||"",allergens:entry.allergens||[],additives:entry.additives||[],triggers:entry.triggers||[]});
  persist();
}
function findBau(id){return BAU.find(x=>x.id===id)}
function findStaple(id){return STAPLES.find(x=>x.id===id)}
function findFood(id){return nut().foods.find(x=>x.id===id)}
function findMeal(id){return nut().meals.find(x=>x.id===id)}
function offNut(p){
  const n=p&&p.nutriments||{};
  let kcal=num(n["energy-kcal_100g"]??n["energy-kcal"]??n.energy_kcal_100g);
  if(kcal==null){const kj=num(n["energy-kj_100g"]??n["energy-kj"]??((n.energy_unit==="kJ"||n.energy_unit==="kj")?n.energy_100g:null));if(kj!=null)kcal=kj/4.184}
  if(kcal==null)kcal=num(n.energy_100g);
  return{kcal:r1(kcal||0),p:r1(num(n.proteins_100g??n.proteins)??0),f:r1(num(n.fat_100g??n.fat)??0),kh:r1(num(n.carbohydrates_100g??n.carbohydrates)??0)};
}
function servingGrams(p){
  const q=num(p&&p.serving_quantity);if(q&&q>0)return q;
  const s=String(p&&p.serving_size||"");const m=s.replace(",",".").match(/(\d+(?:\.\d+)?)\s*g/i);return m?+m[1]:null;
}
function productView(p,code){
  const per=offNut(p);
  return{code:String(code||p.code||""),name:p.product_name_de||p.product_name||p.generic_name||"Unbekanntes Produkt",brand:p.brands||"",per,serving:servingGrams(p),qty:p.quantity||p.serving_size||"",ingredients:p.ingredients_text_de||p.ingredients_text||"",allergens:Array.isArray(p.allergens_tags)?p.allergens_tags:[],additives:Array.isArray(p.additives_tags)?p.additives_tags:[]};
}
async function fetchJSON(url){
  const r=await fetch(url,{headers:{Accept:"application/json"}});
  if(!r.ok)throw new Error("http");
  const ct=(r.headers.get("content-type")||"").toLowerCase();
  if(ct&&ct.indexOf("json")<0)throw new Error("http");
  return r.json();
}
async function searchOFF(q){
  const term=encodeURIComponent(q.trim());
  const fields="code,product_name,product_name_de,generic_name,brands,nutriments,serving_size,serving_quantity,quantity,ingredients_text_de,ingredients_text,allergens_tags,additives_tags";
  const urls=[
    "https://ch.openfoodfacts.org/cgi/search.pl?search_terms="+term+"&search_simple=1&action=process&json=1&page_size=15",
    "https://ch.openfoodfacts.org/cgi/search.pl?search_terms="+term+"&json=1&page_size=15",
    "https://ch.openfoodfacts.org/api/v2/search?search_terms="+term+"&page_size=15&fields="+fields,
    "https://world.openfoodfacts.org/cgi/search.pl?search_terms="+term+"&search_simple=1&action=process&json=1&page_size=15",
    "https://world.openfoodfacts.org/api/v2/search?search_terms="+term+"&page_size=15&fields="+fields
  ];
  let last=null;
  for(const u of urls){
    try{
      const d=await fetchJSON(u);
      const list=(d.products||[]).map(p=>productView(p,p.code)).filter(p=>p.name&&p.name!=="Unbekanntes Produkt");
      if(list.length)return list;
      last=list;
    }catch(e){last=e}
  }
  if(Array.isArray(last))return last;
  throw last||new Error("suche");
}
async function lookupOFF(code){
  const raw=String(code||"").replace(/\D/g,"");
  if(raw.length<8)throw new Error("kurz");
  const codes=[raw];
  if(raw.length===12)codes.push("0"+raw);
  if(raw.length===8)codes.push(raw.padStart(13,"0"));
  const hosts=["https://world.openfoodfacts.org","https://ch.openfoodfacts.org"];
  for(const c of codes){
    for(const h of hosts){
      try{
        const d=await fetchJSON(h+"/api/v2/product/"+c+".json?fields=code,product_name,product_name_de,generic_name,brands,nutriments,serving_size,serving_quantity,quantity,ingredients_text_de,ingredients_text,allergens_tags,additives_tags");
        if(d&&d.status===1&&d.product)return productView(d.product,c);
      }catch(e){}
    }
  }
  return null;
}
let UI={sheet:null,slot:"fruehstueck",pane:"bau",q:"",results:[],busy:false,err:"",pick:null,edit:null,custom:null,scan:false,scanMsg:"",scanErr:"",manualCode:"",found:null,unknown:null,grams:100,stream:null,controls:null,reader:null,lookupSeq:0,auslOpen:false,trigOpen:false,trigDraft:""};
function ring(eaten,goal){
  const pct=goal?Math.min(1,eaten/goal):0, R=52, cx=74, cy=70, C=2*Math.PI*R, track=C*0.75;
  const over=eaten>goal, col=over?"#f85149":"#1dd3a7";
  const ang=(135+Math.max(0,pct)*270)*Math.PI/180, dx=cx+R*Math.cos(ang), dy=cy+R*Math.sin(ang);
  const left=goal-eaten;
  return `<div class="gauge"><svg viewBox="0 0 148 132" aria-hidden="true">
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#2a3034" stroke-width="10" stroke-linecap="round" stroke-dasharray="${track.toFixed(2)} ${C.toFixed(2)}" transform="rotate(135 ${cx} ${cy})"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(track*Math.max(0,pct)).toFixed(2)} ${C.toFixed(2)}" transform="rotate(135 ${cx} ${cy})"/>
    <circle cx="${dx.toFixed(2)}" cy="${dy.toFixed(2)}" r="5.4" fill="${col}"/>
  </svg><div class="gauge-lab"><b>${fmtN(over?-left:left)}</b><span>${over?"Über":"Übrig"}</span></div></div>`;
}
function bar(label,val,goal,unit){
  const pct=goal?Math.min(100,Math.round(val/goal*100)):0;
  return `<div class="mbar"><div class="row"><span>${esc(label)}</span><span class="sp"></span><b>${r0(val)} / ${r0(goal)} ${unit}</b></div><div class="track"><i style="width:${Math.max(pct,4)}%"></i></div></div>`;
}
function defaultSlot(){
  const h=new Date().getHours();
  if(h<10)return"fruehstueck";
  if(h<14)return"mittag";
  if(h<17)return"snack";
  return"abend";
}
function openAdd(slot){UI.pane=BAU.some(x=>x.slot===(slot||defaultSlot()))?"bau":"food";UI.pick=null;openSheet("add",slot||defaultSlot())}
function openScan(){UI.slot=UI.slot||defaultSlot();UI.pane="scan";openSheet("add",UI.slot);startScan()}
function dateNavNut(){
  const A0=A(), t=A0.todayISO(), y=A0.add(t,-1), sel=A0.sel;
  const infDow=A0.parse(sel).getDay();
  return `<div class="datenav"><button class="btn icon" data-step="-1" aria-label="Vorheriger Tag">‹</button>
  <div class="d">${A0.WDL[infDow]}, ${A0.fmt(sel)}<small>${sel===t?"Heute":sel===y?"Gestern":`<a href="#" data-go="${t}">Zu heute</a>`}</small></div>
  <button class="btn icon" data-step="1" aria-label="Nächster Tag">›</button></div>
  <div class="seg nutdate"><button data-go="${t}" class="${sel===t?"on":""}">Heute</button><button data-go="${y}" class="${sel===y?"on":""}">Gestern</button><label class="datepick">Datum<input type="date" id="nutdate" value="${esc(sel)}"></label></div>`;
}
function histCard(){
  const A0=A(), t=A0.todayISO(), days=[];
  for(let i=6;i>=0;i--)days.push(A0.add(t,-i));
  const rows=days.map(d=>({d,s:daySum(d)}));
  const logged=rows.filter(x=>x.s.kcal>0);
  const avgK=logged.length?r0(logged.reduce((a,x)=>a+x.s.kcal,0)/logged.length):0;
  const avgP=logged.length?r0(logged.reduce((a,x)=>a+x.s.p,0)/logged.length):0;
  return `<div class="card"><div class="row"><h3 class="sp">Letzte 7 Tage</h3><span class="mut small">Ø ${fmtN(avgK)} kcal · ${avgP} g Eiweiss</span></div>
  <div class="hist">${rows.map(x=>{const on=x.d===A0.sel, g=gutOf(x.d);return `<button data-go="${x.d}" class="${on?"on":""}"><span>${A0.WD[A0.parse(x.d).getDay()]}</span><b>${x.s.kcal?fmtN(x.s.kcal):"–"}</b><small>${x.s.kcal?r0(x.s.p)+" g E":A0.fmtS(x.d)}</small><i class="gutdot ${g?g.status:"empty"}" aria-hidden="true"></i></button>`}).join("")}</div></div>`;
}
function trigTags(e){
  const hits=entryTriggers(e);
  if(!hits.length)return"";
  return `<div class="trigtag">${hits.slice(0,3).map(t=>`<span>${esc(t.name)}</span>`).join("")}</div>`;
}
function entryRow(e,slot){
  const g=e.grams?` · ${r0(e.grams)} g`:"";
  return `<button class="foodrow" data-nedit="${esc(e.id)}" data-nslot="${slot}"><div class="sp"><div class="nm">${esc(e.name)}</div><div class="mut small">${esc(e.brand||e.detail||"")}${g} · ${r0(e.p)} g E · ${r0(e.f)} g F · ${r0(e.kh)} g KH</div>${trigTags(e)}</div><b>${r0(e.kcal)}</b></button>`;
}
function bauchCard(){
  const g=gutOf(A().sel), st=g&&g.status;
  const showSym=st==="leicht"||st==="stark";
  return `<div class="card bauch"><div class="row"><h3 class="sp">Bauch-Check</h3><span class="mut small">Wie war der Bauch?</span></div>
  <div class="gutstat">
    <button data-gut="gut" class="gut${st==="gut"?" on":""}">Gut</button>
    <button data-gut="leicht" class="leicht${st==="leicht"?" on":""}">Leicht</button>
    <button data-gut="stark" class="stark${st==="stark"?" on":""}">Stark</button>
  </div>
  ${showSym?`<div class="chips gutsym">${GUT_SYM.map(s=>`<button class="btn chipbtn${(g.symptoms||[]).includes(s)?" on":""}" data-gsym="${esc(s)}">${esc(s)}</button>`).join("")}</div>
  <input id="gutnote" type="text" maxlength="120" placeholder="Notiz, z. B. ca. 3 Std. nach Mittagessen" value="${esc(g.note||"")}">`:""}</div>`;
}
function hitLine(x){
  const good=x.ng?` · ${x.g} von ${x.ng} guten Tagen`:"";
  return `<div class="auslrow"><div class="nm">${esc(x.name)}</div><div class="mut small">Erscheint bei ${x.s} von ${x.ns} Tagen mit Beschwerden${good}</div></div>`;
}
function auslCard(){
  const a=analyzeAusloeser();
  let body="";
  if(!UI.auslOpen)body="";
  else if(!a.ready)body=`<div class="empty small">Noch zu wenig Daten. Logge mindestens 2 Tage mit leichten oder starken Beschwerden.</div>`;
  else{
    body=`<div class="mut small" style="margin:6px 0 8px">${a.symptomDays} Tage mit Beschwerden · ${a.goodDays} gute Tage. Lebensmittel vom selben und vom Vortag.</div>`;
    if(a.groups.length)body+=`<div class="small" style="font-weight:700;margin-top:4px">Trigger-Gruppen</div>`+a.groups.map(hitLine).join("");
    if(a.foods.length)body+=`<div class="small" style="font-weight:700;margin-top:8px">Lebensmittel</div>`+a.foods.map(hitLine).join("");
    if(!a.groups.length&&!a.foods.length)body+=`<div class="empty small">An den Beschwerdetagen und am Vortag waren keine Lebensmittel eingetragen.</div>`;
  }
  return `<div class="card"><button class="foldbtn" data-ausltog><span>Mögliche Auslöser</span><span class="mut">${UI.auslOpen?"▾":"▸"}</span></button>${body}</div>`;
}
function trigCard(){
  const custom=customTerms();
  const body=UI.trigOpen?`<div class="mut small">Standard: Fructane, Fructose, Zuckeralkohole, Erdnüsse. Eigene Wörter gelten zusätzlich beim Scannen.</div>
    <div class="chips" style="margin-top:8px">${TRIG_GROUPS.map(g=>`<span class="chip">${esc(g.name)}</span>`).join("")}${custom.map(w=>`<button class="btn chipbtn" data-trigdel="${esc(w)}">${esc(w)} ×</button>`).join("")}</div>
    <div class="row" style="margin-top:8px"><input id="trigword" type="text" maxlength="40" placeholder="Eigenes Trigger-Wort" value="${esc(UI.trigDraft)}"><button class="btn acc" data-trigadd style="margin-left:8px">+</button></div>`:"";
  return `<div class="card"><button class="foldbtn" data-trigtog><span>Meine Trigger-Liste</span><span class="mut">${UI.trigOpen?"▾":"▸"}</span></button>${body}</div>`;
}
function trigBanner(p){
  if(!p||p.src!=="off")return"";
  const m=matchProduct(p);
  if(m.hits.length){
    const names=m.hits.map(h=>h.name).join(", ");
    const groups=[...new Set(m.hits.map(h=>h.group))].join(", ");
    return `<div class="trigban warn">⚠ Mögliche Trigger: ${esc(names)} (${esc(groups)})</div>`;
  }
  if(!m.hasList)return `<div class="trigban none">Keine Zutatenliste hinterlegt</div>`;
  return `<div class="trigban ok">✓ Keine bekannten Trigger in der Zutatenliste</div>`;
}
function mealCard(slot){
  const A0=A(), d=dayOf(A0.sel), list=d[slot.id]||[], s=sumList(list), y=A0.add(A0.sel,-1), yHas=(dayOf(y)[slot.id]||[]).length;
  return `<div class="card meal"><div class="row"><h3 class="sp">${esc(slot.name)}</h3><span class="mut small">${r0(s.kcal)} kcal · ${r0(s.p)} g Eiweiss</span></div>
  ${list.length?list.map(e=>entryRow(e,slot.id)).join(""):`<div class="empty small" style="padding:10px 0">Noch nichts eingetragen</div>`}
  <div class="row mealact"><button class="btn acc" data-nadd="${slot.id}">+ Hinzufügen</button>${yHas?`<button class="btn" data-ncopy="${slot.id}">Von gestern</button>`:""}${list.length?`<button class="btn" data-nsave-meal="${slot.id}">Merken</button>`:""}</div></div>`;
}
function view(){
  ensure();
  const A0=A(), sel=A0.sel, t=targets(), s=daySum(sel), y=A0.add(sel,-1), yHas=entriesOf(y).length;
  const rec=nut().recent.slice(0,6);
  let h=dateNavNut();
  h+=`<div class="ovhead"><h2>Ernährung</h2><button class="details" data-ntargets>Ziele</button></div>
  <div class="ovcard"><div class="ovbody">
    <div class="ovtop">
      <div class="ovside"><b>${fmtN(s.kcal)}</b><span>Gegessen</span></div>
      ${ring(s.kcal,t.kcal)}
      <div class="ovside"><b>${fmtN(t.kcal)}</b><span>Ziel</span></div>
    </div>
    <div class="macros">
      <div class="macro"><div class="macro-n">Kohlenhydrate</div><div class="macro-t"><i style="width:${Math.max(4,Math.min(100,Math.round(s.kh/(t.kh||1)*100)))}%"></i></div><div class="macro-v">${r0(s.kh)} / ${r0(t.kh)} g</div></div>
      <div class="macro"><div class="macro-n">Eiweiss</div><div class="macro-t"><i style="width:${Math.max(4,Math.min(100,Math.round(s.p/(t.p||1)*100)))}%"></i></div><div class="macro-v">${r0(s.p)} / ${r0(t.p)} g</div></div>
      <div class="macro"><div class="macro-n">Fett</div><div class="macro-t"><i style="width:${Math.max(4,Math.min(100,Math.round(s.f/(t.f||1)*100)))}%"></i></div><div class="macro-v">${r0(s.f)} / ${r0(t.f)} g</div></div>
    </div>
  </div>
  <div class="ovfoot"><button data-nadd="${defaultSlot()}">+ Mahlzeit</button><button data-nscanquick>Scannen</button></div></div>`;
  h+=histCard();
  h+=`<div class="row" style="margin:0 0 12px;gap:8px">${yHas?`<button class="btn wide" data-ncopyday>Ganzen Tag von gestern übernehmen</button>`:`<div class="mut small">Tipp: Baukasten-Mahlzeiten lassen sich mit einem Tipp eintragen.</div>`}</div>`;
  h+=SLOTS.map(mealCard).join("");
  h+=bauchCard()+auslCard()+trigCard();
  if(rec.length)h+=`<div class="card"><h3>Zuletzt gegessen</h3>${rec.map((e,i)=>`<button class="foodrow" data-nrecent="${i}"><div class="sp"><div class="nm">${esc(e.name)}</div><div class="mut small">${e.grams?r0(e.grams)+" g · ":""}${r0(e.kcal)} kcal · ${r0(e.p)} g Eiweiss</div></div><span class="mut">+</span></button>`).join("")}</div>`;
  h+=`<div class="card"><h3>Eigene Lebensmittel & Mahlzeiten</h3><div class="mut small">${nut().foods.length} Lebensmittel · ${nut().meals.length} Mahlzeiten</div>
  <div class="row mealact" style="margin-top:8px"><button class="btn" data-nfoodnew>+ Lebensmittel</button><button class="btn" data-nmealnew>+ Mahlzeit</button></div></div>`;
  return h;
}
function sheetEl(){return document.getElementById("nutsheet")}
function scanEl(){return document.getElementById("scanov")}
function closeSheet(){UI.lookupSeq++;UI.sheet=null;UI.pick=null;UI.edit=null;UI.custom=null;UI.err="";paintSheet();if(!UI.scan)document.body.classList.remove("noscroll")}
function openSheet(kind,slot){UI.sheet=kind;if(slot)UI.slot=slot;UI.err="";UI.unknown=null;paintSheet()}
function paneBtns(){
  const panes=[["bau","Baukasten"],["food","Essen"],["search","Suche"],["scan","Barcode"],["man","Manuell"],["own","Eigene"]];
  return `<div class="seg wrap">${panes.map(([id,lab])=>`<button data-npane="${id}" class="${UI.pane===id?"on":""}">${lab}</button>`).join("")}</div>`;
}
function bauList(slot){
  const items=BAU.filter(x=>!slot||x.slot===slot).concat(slot?BAU.filter(x=>x.slot!==slot):[]);
  return items.map(x=>`<button class="foodrow" data-nbau="${x.id}"><div class="sp"><div class="nm">${esc(x.name)}</div><div class="mut small">${esc(slotName(x.slot))} · ${esc(x.detail)}</div></div><b>${x.kcal}</b></button>`).join("");
}
function stapleList(){
  return STAPLES.map(x=>`<button class="foodrow" data-nstaple="${x.id}"><div class="sp"><div class="nm">${esc(x.name)}</div><div class="mut small">${x.kcal} kcal · ${x.p} g Eiweiss · ${x.f} g F · ${x.kh} g KH / 100 g</div></div><span class="mut">›</span></button>`).join("");
}
function ownList(){
  const foods=nut().foods, meals=nut().meals;
  let h="";
  if(meals.length){h+=`<div class="small mut" style="margin:8px 0 4px">Mahlzeiten</div>`+meals.map(m=>`<button class="foodrow" data-nmeal="${m.id}"><div class="sp"><div class="nm">${esc(m.name)}</div><div class="mut small">${r0(m.kcal)} kcal · ${r0(m.p)} g Eiweiss</div></div><b>${r0(m.kcal)}</b></button>`).join("")}
  if(foods.length){h+=`<div class="small mut" style="margin:8px 0 4px">Lebensmittel</div>`+foods.map(f=>`<button class="foodrow" data-nfood="${f.id}"><div class="sp"><div class="nm">${esc(f.name)}</div><div class="mut small">${esc(f.brand||"")} · ${f.unit==="100g"?`${r0(f.kcal)} kcal / 100 g`:`${r0(f.kcal)} kcal / Portion`}</div></div><span class="mut">›</span></button>`).join("")}
  if(!h)h=`<div class="empty small">Noch keine eigenen Einträge. Speichere Lebensmittel oder ganze Mahlzeiten.</div>`;
  return h+`<div class="row mealact"><button class="btn" data-nfoodnew>+ Lebensmittel</button><button class="btn" data-nmealnew>+ Mahlzeit</button></div>`;
}
function pickForm(){
  const p=UI.pick; if(!p)return"";
  const grams=UI.grams, scaled=p.per100?scale(p.per100,grams):{kcal:p.kcal,p:p.p,f:p.f,kh:p.kh};
  return `<div class="card" style="margin-top:8px"><h3>${esc(p.name)}</h3><div class="mut small">${esc(p.brand||p.detail||"")}${p.per100?` · ${r0(p.per100.kcal)} kcal / 100 g`:""}</div>
  ${p.per100?`<label class="flab">Menge (g)<input id="ngrams" inputmode="decimal" value="${esc(grams)}"></label>
  <div class="chips" style="margin:8px 0">${[50,100,150,200,250,300].map(g=>`<button class="btn chipbtn" data-ngram="${g}">${g} g</button>`).join("")}${p.serving?`<button class="btn chipbtn" data-ngram="${p.serving}">Portion ${r0(p.serving)} g</button>`:""}</div>`:""}
  <div class="kpis mini"><div><b>${r0(scaled.kcal)}</b><span>kcal</span></div><div><b>${r1(scaled.p)}</b><span>Eiweiss</span></div><div><b>${r1(scaled.f)}</b><span>Fett</span></div><div><b>${r1(scaled.kh)}</b><span>KH</span></div></div>
  ${trigBanner(p)}
  <button class="btn acc wide" data-nlogpick>In ${esc(slotName(UI.slot))} eintragen</button>
  <button class="btn wide" data-npickback style="margin-top:8px">Zurück</button></div>`;
}
function editForm(){
  const e=UI.edit; if(!e)return"";
  return `<h3>Eintrag bearbeiten</h3><div class="mut small">${esc(slotName(e.slot))}</div>
  <label class="flab">Name<input id="en-name" type="text" value="${esc(e.item.name)}"></label>
  ${e.item.per100?`<label class="flab">Menge (g)<input id="en-grams" inputmode="decimal" value="${esc(e.item.grams||100)}"></label>`:`<label class="flab">kcal<input id="en-kcal" inputmode="decimal" value="${esc(e.item.kcal)}"></label>
  <label class="flab">Eiweiss (g)<input id="en-p" inputmode="decimal" value="${esc(e.item.p)}"></label>
  <label class="flab">Fett (g)<input id="en-f" inputmode="decimal" value="${esc(e.item.f)}"></label>
  <label class="flab">Kohlenhydrate (g)<input id="en-kh" inputmode="decimal" value="${esc(e.item.kh)}"></label>`}
  <button class="btn acc wide" data-neditsave style="margin-top:10px">Speichern</button>
  <button class="btn red wide" data-neditdel style="margin-top:8px">Eintrag löschen</button>
  <button class="btn wide" data-nclose style="margin-top:8px">Abbrechen</button>`;
}
function targetForm(){
  const t=nut().targets, auto=targets();
  return `<h3>Tagesziele</h3>
  <label class="flab">Kalorien (kcal)<input id="tg-kcal" inputmode="decimal" value="${esc(t.kcal)}"></label>
  <label class="flab">Eiweiss (g)<input id="tg-p" inputmode="decimal" value="${esc(t.p)}"></label>
  <label class="flab">Fett (g)<input id="tg-f" inputmode="decimal" value="${esc(t.f)}"></label>
  <label class="flab">Kohlenhydrate (g)<input id="tg-kh" inputmode="decimal" placeholder="automatisch ${auto.kh}" value="${t.kh==null?"":esc(t.kh)}"></label>
  <div class="mut small">Leeres KH-Feld = automatisch aus den restlichen Kalorien (aktuell ${auto.kh} g).</div>
  <button class="btn acc wide" data-ntsave style="margin-top:10px">Ziele speichern</button>
  <button class="btn wide" data-nclose style="margin-top:8px">Abbrechen</button>`;
}
function manualForm(){
  return `<label class="flab">Name<input id="mn-name" type="text" placeholder="z. B. Poulet mit Reis"></label>
  <label class="flab">Menge in g (optional)<input id="mn-g" inputmode="decimal" placeholder="z. B. 250"></label>
  <label class="check"><input type="checkbox" id="mn-100"> Werte gelten pro 100 g</label>
  <label class="flab">Kalorien (kcal)<input id="mn-kcal" inputmode="decimal"></label>
  <label class="flab">Eiweiss (g)<input id="mn-p" inputmode="decimal"></label>
  <label class="flab">Fett (g)<input id="mn-f" inputmode="decimal"></label>
  <label class="flab">Kohlenhydrate (g)<input id="mn-kh" inputmode="decimal"></label>
  <button class="btn acc wide" data-nmanlog style="margin-top:10px">Eintragen</button>
  <button class="btn wide" data-nmansave style="margin-top:8px">Als eigenes Lebensmittel speichern</button>`;
}
function customFoodForm(){
  const c=UI.custom||{unit:"100g"};
  return `<h3>${c.id?"Lebensmittel bearbeiten":"Eigenes Lebensmittel"}</h3>
  <label class="flab">Name<input id="cf-name" type="text" value="${esc(c.name||"")}" placeholder="z. B. Skyr Vanille"></label>
  <label class="flab">Marke (optional)<input id="cf-brand" type="text" value="${esc(c.brand||"")}"></label>
  <label class="flab">Barcode (optional)<input id="cf-code" inputmode="numeric" value="${esc(c.barcode||"")}"></label>
  <div class="seg"><button data-nunit="100g" class="${c.unit!=="portion"?"on":""}">pro 100 g</button><button data-nunit="portion" class="${c.unit==="portion"?"on":""}">pro Portion</button></div>
  <label class="flab">kcal<input id="cf-kcal" inputmode="decimal" value="${esc(c.kcal??"")}"></label>
  <label class="flab">Eiweiss (g)<input id="cf-p" inputmode="decimal" value="${esc(c.p??"")}"></label>
  <label class="flab">Fett (g)<input id="cf-f" inputmode="decimal" value="${esc(c.f??"")}"></label>
  <label class="flab">Kohlenhydrate (g)<input id="cf-kh" inputmode="decimal" value="${esc(c.kh??"")}"></label>
  <button class="btn acc wide" data-ncfsave style="margin-top:10px">Speichern</button>
  ${c.id?`<button class="btn red wide" data-ncfdel style="margin-top:8px">Löschen</button>`:""}
  <button class="btn wide" data-nclose style="margin-top:8px">Abbrechen</button>`;
}
function customMealForm(){
  const c=UI.custom||{};
  return `<h3>Eigene Mahlzeit</h3>
  <label class="flab">Name<input id="cm-name" type="text" value="${esc(c.name||"")}" placeholder="z. B. Mein Frühstück"></label>
  <label class="flab">kcal<input id="cm-kcal" inputmode="decimal" value="${esc(c.kcal??"")}"></label>
  <label class="flab">Eiweiss (g)<input id="cm-p" inputmode="decimal" value="${esc(c.p??"")}"></label>
  <label class="flab">Fett (g)<input id="cm-f" inputmode="decimal" value="${esc(c.f??"")}"></label>
  <label class="flab">Kohlenhydrate (g)<input id="cm-kh" inputmode="decimal" value="${esc(c.kh??"")}"></label>
  <button class="btn acc wide" data-ncmsave style="margin-top:10px">Speichern</button>
  ${c.id?`<button class="btn red wide" data-ncmdel style="margin-top:8px">Löschen</button>`:""}
  <button class="btn wide" data-nclose style="margin-top:8px">Abbrechen</button>`;
}
function searchPane(){
  return `<div class="row"><input id="nq" type="search" placeholder="Produkt suchen, z. B. Skyr" value="${esc(UI.q)}"><button class="btn acc" data-nsearch style="margin-left:8px">Suchen</button></div>
  ${UI.busy?`<div class="mut small" style="margin-top:8px">Suche läuft …</div>`:""}
  ${UI.err?`<div class="banner" style="margin-top:8px">${esc(UI.err)}</div>`:""}
  <div style="margin-top:8px">${(UI.results||[]).map((p,i)=>`<button class="foodrow" data-noff="${i}"><div class="sp"><div class="nm">${esc(p.name)}</div><div class="mut small">${esc(p.brand||"ohne Marke")} · ${r0(p.per.kcal)} kcal · ${r1(p.per.p)} g Eiweiss / 100 g</div></div><span class="mut">›</span></button>`).join("")}</div>`;
}
function addSheetBody(){
  if(UI.pick)return pickForm();
  let body="";
  if(UI.pane==="bau")body=bauList(UI.slot);
  else if(UI.pane==="food")body=stapleList();
  else if(UI.pane==="search")body=searchPane();
  else if(UI.pane==="scan")body=`<p class="mut small">Kamera öffnen oder Barcode manuell eingeben. Funktioniert auch ohne Treffer: unbekannte Codes kannst du als eigenes Lebensmittel speichern.</p>
    <button class="btn acc wide" data-nscanopen>Kamera starten</button>
    <label class="flab">Barcode (EAN)<input id="nean" inputmode="numeric" placeholder="z. B. 7612345678901" value="${esc(UI.manualCode)}"></label>
    <button class="btn wide" data-nlookup style="margin-top:8px">Barcode nachschlagen</button>
    ${UI.err?`<div class="banner" style="margin-top:8px">${esc(UI.err)}</div>`:""}
    ${UI.unknown?`<button class="btn wide" data-nunknown style="margin-top:8px">Unbekannten Barcode als Lebensmittel speichern</button>`:""}`;
  else if(UI.pane==="man")body=manualForm();
  else body=ownList();
  return `<div class="row"><h3 class="sp">${esc(slotName(UI.slot))} hinzufügen</h3><button class="btn icon" data-nclose aria-label="Schliessen">×</button></div>${paneBtns()}${body}`;
}
function paintSheet(){
  const el=sheetEl(); if(!el)return;
  if(!UI.sheet){el.hidden=true;el.innerHTML="";document.body.classList.remove("noscroll");return}
  document.body.classList.add("noscroll");
  el.hidden=false;
  let inner="";
  if(UI.sheet==="add")inner=addSheetBody();
  else if(UI.sheet==="edit")inner=editForm();
  else if(UI.sheet==="targets")inner=targetForm();
  else if(UI.sheet==="food")inner=customFoodForm();
  else if(UI.sheet==="meal")inner=customMealForm();
  el.innerHTML=`<div class="sheetcard">${inner}</div>`;
}
function paintScan(){
  const el=scanEl(); if(!el)return;
  if(!UI.scan){el.hidden=true;el.innerHTML="";return}
  const sheet=sheetEl(); if(sheet)sheet.hidden=true;
  el.hidden=false;
  el.innerHTML=`<div class="scancard"><div class="row"><h3 class="sp">Barcode scannen</h3><button class="btn icon" data-nscanclose aria-label="Schliessen">×</button></div>
  <video id="scanvid" playsinline muted autoplay></video>
  <div class="scanframe" aria-hidden="true"></div>
  <p class="mut small">${esc(UI.scanMsg||"Halte den Strichcode ruhig in den Rahmen.")}</p>
  ${UI.scanErr?`<div class="banner">${esc(UI.scanErr)}</div>`:""}
  <label class="flab">Barcode manuell<input id="scan-ean" inputmode="numeric" value="${esc(UI.manualCode)}" placeholder="EAN eingeben"></label>
  <button class="btn wide" data-nlookup style="margin-top:8px">Barcode nachschlagen</button>
  ${UI.unknown?`<button class="btn acc wide" data-nunknown style="margin-top:8px">Als eigenes Lebensmittel speichern</button>`:""}
  <button class="btn wide" data-nscanclose style="margin-top:8px">Scanner schliessen</button></div>`;
  const v=document.getElementById("scanvid");
  if(v){v.setAttribute("playsinline","true");v.setAttribute("muted","true");v.setAttribute("autoplay","true");v.muted=true;if(UI.stream){v.srcObject=UI.stream;v.play().catch(()=>{})}}
}
function stopTracks(stream){
  const s=stream||UI.stream;
  if(s&&s.getTracks)s.getTracks().forEach(t=>{try{t.stop()}catch(e){}});
  const v=document.getElementById("scanvid");
  if(v){if(v.srcObject&&v.srcObject.getTracks)v.srcObject.getTracks().forEach(t=>{try{t.stop()}catch(e){}});v.srcObject=null}
}
function stopScan(){
  try{if(UI.controls&&UI.controls.stop)UI.controls.stop()}catch(e){}
  UI.controls=null;
  try{if(UI.reader&&UI.reader.stopStreams)UI.reader.stopStreams()}catch(e){}
  stopTracks(UI.stream);
  UI.stream=null; UI.reader=null;
}
function closeScan(){stopScan();UI.scan=false;UI.scanErr="";UI.scanMsg="";paintScan();paintSheet();if(!UI.sheet)document.body.classList.remove("noscroll")}
async function startScan(){
  UI.scan=true;UI.scanErr="";UI.unknown=null;UI.scanMsg="Kamera wird gestartet …";paintScan();document.body.classList.add("noscroll");
  if(!window.isSecureContext||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    UI.scanErr="Kamera nicht verfügbar. Bitte den Barcode manuell eingeben.";UI.scanMsg="";paintScan();return;
  }
  if(!window.ZXingBrowser||!ZXingBrowser.BrowserMultiFormatOneDReader){
    UI.scanErr="Scanner-Bibliothek fehlt. Bitte den Barcode manuell eingeben.";UI.scanMsg="";paintScan();return;
  }
  const video=document.getElementById("scanvid");
  try{
    UI.reader=new ZXingBrowser.BrowserMultiFormatOneDReader();
    UI.controls=await UI.reader.decodeFromConstraints({audio:false,video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}}},video,(result,err,controls)=>{
      if(controls)UI.controls=controls;
      if(video&&video.srcObject)UI.stream=video.srcObject;
      if(result){
        const code=String(result.getText()||"").replace(/\D/g,"");
        if(code.length>=8){UI.manualCode=code;stopScan();UI.scanMsg="Barcode erkannt: "+code;paintScan();handleCode(code)}
      }
    });
    if(video&&video.srcObject)UI.stream=video.srcObject;
    UI.scanMsg="Halte den Strichcode ruhig in den Rahmen.";
    const msg=scanEl()&&scanEl().querySelector("p.mut"); if(msg)msg.textContent=UI.scanMsg;
  }catch(e){
    stopScan();
    const name=e&&e.name||"";
    UI.scanErr=(name==="NotAllowedError"||name==="PermissionDeniedError")?"Kamerazugriff wurde verweigert. Du kannst den Barcode manuell eingeben oder die Kamera in den iPhone-Einstellungen erlauben.":(name==="NotFoundError"?"Keine Kamera gefunden. Bitte den Barcode manuell eingeben.":"Kamera konnte nicht gestartet werden. Bitte den Barcode manuell eingeben.");
    UI.scanMsg="";paintScan();
  }
}
function setPickFromProduct(p){
  UI.pick={name:p.name,brand:p.brand,per100:p.per,serving:p.serving,barcode:p.code,src:"off",unit:"100g",ingredients:p.ingredients||"",allergens:p.allergens||[],additives:p.additives||[]};
  UI.grams=p.serving||100;UI.sheet="add";UI.found=p;UI.unknown=null;UI.err="";
}
async function enrichPick(p){
  if(!p||!p.code)return;
  if(p.ingredients)return;
  const seq=UI.lookupSeq;
  try{
    const full=await lookupOFF(p.code);
    if(seq!==UI.lookupSeq||!full||!UI.pick||UI.pick.barcode!==p.code)return;
    setPickFromProduct({...p,...full,name:p.name||full.name,brand:p.brand||full.brand,per:p.per||full.per});
    paintSheet();
  }catch(e){}
}
async function handleCode(code){
  const seq=++UI.lookupSeq;
  UI.busy=true;UI.err="";UI.unknown=null;UI.manualCode=code;paintSheet();paintScan();
  try{
    const p=await lookupOFF(code);
    if(seq!==UI.lookupSeq)return;
    UI.busy=false;
    if(!p){
      UI.unknown=code;UI.err="Produkt nicht gefunden. Du kannst diesen Barcode als eigenes Lebensmittel speichern.";
      UI.scanErr=UI.err;paintSheet();paintScan();return;
    }
    closeScan();
    setPickFromProduct(p);UI.sheet="add";paintSheet();
  }catch(e){
    if(seq!==UI.lookupSeq)return;
    UI.busy=false;UI.err="Produktsuche fehlgeschlagen. Prüfe die Internetverbindung oder gib die Werte manuell ein.";
    UI.scanErr=UI.err;paintSheet();paintScan();
  }
}
function logPick(){
  const p=UI.pick; if(!p)return;
  const date=A().sel, slot=UI.slot;
  let entry;
  if(p.per100){
    const g=num(document.getElementById("ngrams")&&document.getElementById("ngrams").value)||UI.grams||100;
    const m=scale(p.per100,g);
    entry={id:uid(),name:p.name,brand:p.brand||"",detail:p.detail||"",grams:g,kcal:m.kcal,p:m.p,f:m.f,kh:m.kh,per100:p.per100,src:p.src||"",barcode:p.barcode||"",unit:"100g"};
  }else{
    entry={id:uid(),name:p.name,brand:p.brand||"",detail:p.detail||"",grams:p.grams||null,kcal:r0(p.kcal),p:r1(p.p),f:r1(p.f),kh:r1(p.kh),per100:null,src:p.src||"",barcode:p.barcode||"",unit:"portion"};
  }
  if(p.src==="off"){entry.ingredients=p.ingredients||"";entry.allergens=p.allergens||[];entry.additives=p.additives||[];attachTriggers(entry,p)}
  else attachTriggers(entry);
  addEntry(date,slot,entry);closeSheet();toast(entry.name+" eingetragen");refresh();
}
function readMacros(prefix){
  return{kcal:num(document.getElementById(prefix+"kcal").value),p:num(document.getElementById(prefix+"p").value)||0,f:num(document.getElementById(prefix+"f").value)||0,kh:num(document.getElementById(prefix+"kh").value)||0};
}
function onClick(ev){
  const b=ev.target.closest("button,a,label"); if(!b)return false;
  if(b.dataset.nadd){UI.pane=BAU.some(x=>x.slot===b.dataset.nadd)?"bau":"food";UI.pick=null;openSheet("add",b.dataset.nadd);return true}
  if(b.hasAttribute("data-nscanquick")){openScan();return true}
  if(b.hasAttribute("data-nclose")||b.dataset.nclose===""){closeSheet();return true}
  if(b.dataset.npane){UI.lookupSeq++;UI.pane=b.dataset.npane;UI.pick=null;UI.err="";UI.unknown=null;paintSheet();return true}
  if(b.dataset.nbau){const x=findBau(b.dataset.nbau);addEntry(A().sel,UI.slot,attachTriggers({id:uid(),name:x.name,detail:x.detail,grams:null,kcal:x.kcal,p:x.p,f:x.f,kh:x.kh,src:"bau",unit:"portion"}));closeSheet();toast(x.name+" eingetragen");refresh();return true}
  if(b.dataset.nstaple){const x=findStaple(b.dataset.nstaple);UI.pick={name:x.name,per100:perOf(x),src:"staple",unit:"100g"};UI.grams=100;paintSheet();return true}
  if(b.dataset.nfood){const x=findFood(b.dataset.nfood);if(!x)return true;if(x.unit==="100g"){UI.pick={name:x.name,brand:x.brand,per100:perOf(x),src:"custom",barcode:x.barcode,unit:"100g"};UI.grams=100}else{UI.pick={name:x.name,brand:x.brand,kcal:x.kcal,p:x.p,f:x.f,kh:x.kh,src:"custom",barcode:x.barcode,unit:"portion"}}paintSheet();return true}
  if(b.dataset.nmeal){const m=findMeal(b.dataset.nmeal);addEntry(A().sel,UI.slot,attachTriggers({id:uid(),name:m.name,kcal:m.kcal,p:m.p,f:m.f,kh:m.kh,src:"meal",unit:"portion"}));closeSheet();toast(m.name+" eingetragen");refresh();return true}
  if(b.dataset.noff!=null){const p=UI.results[+b.dataset.noff];if(p){setPickFromProduct(p);paintSheet();enrichPick(p)}return true}
  if(b.dataset.ngram){UI.grams=+b.dataset.ngram;const inp=document.getElementById("ngrams");if(inp)inp.value=UI.grams;paintSheet();return true}
  if(b.hasAttribute("data-nlogpick")){logPick();return true}
  if(b.hasAttribute("data-npickback")){UI.pick=null;paintSheet();return true}
  if(b.hasAttribute("data-nsearch")){doSearch();return true}
  if(b.hasAttribute("data-nscanopen")){startScan();return true}
  if(b.hasAttribute("data-nscanclose")){closeScan();return true}
  if(b.hasAttribute("data-nlookup")){const inp=document.getElementById("scan-ean")||document.getElementById("nean");handleCode(inp?inp.value:UI.manualCode);return true}
  if(b.hasAttribute("data-nunknown")){UI.custom={name:"",brand:"",barcode:UI.unknown||UI.manualCode,unit:"100g"};UI.sheet="food";closeScan();paintSheet();return true}
  if(b.dataset.nedit){const slot=b.dataset.nslot, item=(dayOf(A().sel)[slot]||[]).find(x=>x.id===b.dataset.nedit);if(item){UI.edit={slot,item:{...item}};openSheet("edit")}return true}
  if(b.hasAttribute("data-neditsave")){saveEdit();return true}
  if(b.hasAttribute("data-neditdel")){delEdit();return true}
  if(b.hasAttribute("data-ntargets")){openSheet("targets");return true}
  if(b.hasAttribute("data-ntsave")){saveTargets();return true}
  if(b.dataset.ncopy){copyMeal(b.dataset.ncopy);return true}
  if(b.hasAttribute("data-ncopyday")){copyDay();return true}
  if(b.dataset.nrecent!=null){relog(+b.dataset.nrecent);return true}
  if(b.hasAttribute("data-nmanlog")){manualLog(false);return true}
  if(b.hasAttribute("data-nmansave")){manualLog(true);return true}
  if(b.hasAttribute("data-nfoodnew")){UI.custom={unit:"100g"};openSheet("food");return true}
  if(b.hasAttribute("data-nmealnew")){UI.custom={};openSheet("meal");return true}
  if(b.dataset.nunit){UI.custom=UI.custom||{};UI.custom.unit=b.dataset.nunit;collectCustom();paintSheet();return true}
  if(b.hasAttribute("data-ncfsave")){saveCustomFood();return true}
  if(b.hasAttribute("data-ncfdel")){delCustomFood();return true}
  if(b.hasAttribute("data-ncmsave")){saveCustomMeal();return true}
  if(b.hasAttribute("data-ncmdel")){delCustomMeal();return true}
  if(b.dataset.nsaveMeal){saveSlotAsMeal(b.dataset.nsaveMeal);return true}
  if(b.dataset.gut){toggleGut(b.dataset.gut);return true}
  if(b.dataset.gsym){toggleSym(b.dataset.gsym);return true}
  if(b.hasAttribute("data-ausltog")){UI.auslOpen=!UI.auslOpen;refresh();return true}
  if(b.hasAttribute("data-trigtog")){UI.trigOpen=!UI.trigOpen;refresh();return true}
  if(b.hasAttribute("data-trigadd")){addTrigWord();return true}
  if(b.dataset.trigdel){delTrigWord(b.dataset.trigdel);return true}
  return false;
}
function toggleGut(status){
  const cur=gutOf(A().sel);
  if(cur&&cur.status===status)saveGut(A().sel,{status:null});
  else saveGut(A().sel,{status,symptoms:status==="gut"?[]:(cur&&cur.symptoms)||[],note:(cur&&cur.note)||""});
  refresh();
}
function toggleSym(sym){
  const cur=gutOf(A().sel); if(!cur||cur.status==="gut")return;
  const symptoms=(cur.symptoms||[]).includes(sym)?cur.symptoms.filter(x=>x!==sym):(cur.symptoms||[]).concat([sym]);
  saveGut(A().sel,{symptoms});refresh();
}
function addTrigWord(){
  const inp=document.getElementById("trigword");
  const w=((inp&&inp.value)||UI.trigDraft||"").trim();
  if(!w){toast("Bitte ein Trigger-Wort eingeben");return}
  const n=nut();
  if(!n.trigCustom.some(x=>foldTxt(x)===foldTxt(w)))n.trigCustom.push(w);
  UI.trigDraft="";persist();toast("Trigger gespeichert");refresh();
}
function delTrigWord(w){
  nut().trigCustom=nut().trigCustom.filter(x=>x!==w);persist();toast("Trigger entfernt");refresh();
}
function collectCustom(){
  const c=UI.custom||(UI.custom={});
  const g=id=>{const el=document.getElementById(id);return el?el.value:""};
  if(document.getElementById("cf-name")){c.name=g("cf-name");c.brand=g("cf-brand");c.barcode=g("cf-code");c.kcal=g("cf-kcal");c.p=g("cf-p");c.f=g("cf-f");c.kh=g("cf-kh")}
}
async function doSearch(){
  const inp=document.getElementById("nq");UI.q=inp?inp.value:UI.q;
  if(!UI.q.trim()){UI.err="Bitte einen Suchbegriff eingeben.";paintSheet();return}
  UI.lookupSeq++;UI.busy=true;UI.err="";UI.results=[];paintSheet();
  try{UI.results=await searchOFF(UI.q);UI.busy=false;if(!UI.results.length)UI.err="Keine Produkte gefunden. Versuche einen anderen Begriff oder den Barcode.";paintSheet()}
  catch(e){UI.busy=false;UI.err="Suche fehlgeschlagen. Prüfe die Internetverbindung.";paintSheet()}
}
function saveEdit(){
  const e=UI.edit; if(!e)return;
  const list=dayOf(A().sel,true)[e.slot]; const i=list.findIndex(x=>x.id===e.item.id); if(i<0)return;
  const name=(document.getElementById("en-name").value||e.item.name).trim();
  if(e.item.per100){
    const g=num(document.getElementById("en-grams").value)||e.item.grams||100, m=scale(e.item.per100,g);
    list[i]={...list[i],name,grams:g,kcal:m.kcal,p:m.p,f:m.f,kh:m.kh};
  }else{
    list[i]={...list[i],name,kcal:num(document.getElementById("en-kcal").value)||0,p:num(document.getElementById("en-p").value)||0,f:num(document.getElementById("en-f").value)||0,kh:num(document.getElementById("en-kh").value)||0};
  }
  persist();closeSheet();toast("Eintrag gespeichert");refresh();
}
function delEdit(){
  const e=UI.edit; if(!e)return;
  const d=dayOf(A().sel,true); d[e.slot]=(d[e.slot]||[]).filter(x=>x.id!==e.item.id);
  persist();closeSheet();toast("Eintrag gelöscht");refresh();
}
function saveTargets(){
  const t=nut().targets;
  t.kcal=num(document.getElementById("tg-kcal").value)||2300;
  t.p=num(document.getElementById("tg-p").value)||160;
  t.f=num(document.getElementById("tg-f").value)||70;
  const kh=document.getElementById("tg-kh").value.trim();
  t.kh=kh===""?null:(num(kh)??null);
  persist();closeSheet();toast("Tagesziele gespeichert");refresh();
}
function cloneEntries(list){return (list||[]).map(e=>({...e,id:uid()}))}
function copyMeal(slot){
  const y=A().add(A().sel,-1), src=dayOf(y)[slot]||[];
  if(!src.length){toast("Gestern ist in dieser Mahlzeit nichts eingetragen");return}
  const d=dayOf(A().sel,true); d[slot]=d[slot].concat(cloneEntries(src)); persist(); toast("Von gestern übernommen"); refresh();
}
function copyDay(){
  const y=A().add(A().sel,-1); if(!entriesOf(y).length){toast("Gestern ist nichts eingetragen");return}
  const src=dayOf(y), d=dayOf(A().sel,true);
  SLOTS.forEach(s=>{d[s.id]=d[s.id].concat(cloneEntries(src[s.id]))});
  persist();toast("Ganzer Tag von gestern übernommen");refresh();
}
function relog(i){
  const e=nut().recent[i]; if(!e)return;
  UI.slot=UI.slot||"fruehstueck";
  if(e.per100){UI.pick={name:e.name,brand:e.brand,per100:e.per100,src:e.src,barcode:e.barcode,unit:"100g",ingredients:e.ingredients||"",allergens:e.allergens||[],additives:e.additives||[]};UI.grams=e.grams||100;openSheet("add");if(e.src==="off"&&!e.ingredients&&e.barcode)enrichPick({code:e.barcode,name:e.name,brand:e.brand,per:e.per100,serving:e.grams,ingredients:e.ingredients||"",allergens:e.allergens||[],additives:e.additives||[]})}
  else{addEntry(A().sel,UI.slot,attachTriggers({id:uid(),name:e.name,brand:e.brand||"",grams:e.grams||null,kcal:e.kcal,p:e.p,f:e.f,kh:e.kh,per100:e.per100||null,src:e.src||"",barcode:e.barcode||"",unit:e.unit||"portion"}));toast(e.name+" eingetragen");refresh()}
}
function manualLog(saveFood){
  const name=(document.getElementById("mn-name").value||"").trim();
  const grams=num(document.getElementById("mn-g").value);
  const per100=document.getElementById("mn-100").checked;
  let kcal=num(document.getElementById("mn-kcal").value), p=num(document.getElementById("mn-p").value)||0, f=num(document.getElementById("mn-f").value)||0, kh=num(document.getElementById("mn-kh").value)||0;
  if(!name||kcal==null){UI.err="Bitte Name und Kalorien eingeben.";toast("Bitte Name und Kalorien eingeben");return}
  let entry;
  if(per100){
    const g=grams||100, m=scale({kcal,p,f,kh},g);
    entry={id:uid(),name,grams:g,kcal:m.kcal,p:m.p,f:m.f,kh:m.kh,per100:{kcal,p,f,kh},src:"manual",unit:"100g"};
  }else entry={id:uid(),name,grams:grams||null,kcal:r0(kcal),p:r1(p),f:r1(f),kh:r1(kh),src:"manual",unit:"portion"};
  if(saveFood){
    const food=per100?{id:uid(),name,unit:"100g",kcal,p,f,kh}:{id:uid(),name,unit:grams?"100g":"portion",kcal:grams?r1(kcal*100/grams):kcal,p:grams?r1(p*100/grams):p,f:grams?r1(f*100/grams):f,kh:grams?r1(kh*100/grams):kh};
    if(!per100&&grams){food.unit="100g"}
    nut().foods.push(food);persist();toast("Lebensmittel gespeichert");
  }
  attachTriggers(entry);
  addEntry(A().sel,UI.slot,entry);closeSheet();toast(name+" eingetragen");refresh();
}
function saveCustomFood(){
  collectCustom();
  const c=UI.custom||{}, name=(c.name||"").trim(), kcal=num(c.kcal);
  if(!name||kcal==null){toast("Bitte Name und Kalorien eingeben");return}
  const food={id:c.id||uid(),name,brand:(c.brand||"").trim(),barcode:String(c.barcode||"").replace(/\D/g,""),unit:c.unit==="portion"?"portion":"100g",kcal,p:num(c.p)||0,f:num(c.f)||0,kh:num(c.kh)||0};
  const arr=nut().foods, i=arr.findIndex(x=>x.id===food.id);
  if(i>=0)arr[i]=food;else arr.push(food);
  persist();closeSheet();toast("Lebensmittel gespeichert");refresh();
}
function delCustomFood(){
  const id=UI.custom&&UI.custom.id; if(!id)return;
  nut().foods=nut().foods.filter(x=>x.id!==id);persist();closeSheet();toast("Lebensmittel gelöscht");refresh();
}
function saveCustomMeal(){
  const name=(document.getElementById("cm-name").value||"").trim(), kcal=num(document.getElementById("cm-kcal").value);
  if(!name||kcal==null){toast("Bitte Name und Kalorien eingeben");return}
  const meal={id:(UI.custom&&UI.custom.id)||uid(),name,kcal,p:num(document.getElementById("cm-p").value)||0,f:num(document.getElementById("cm-f").value)||0,kh:num(document.getElementById("cm-kh").value)||0};
  const arr=nut().meals, i=arr.findIndex(x=>x.id===meal.id);
  if(i>=0)arr[i]=meal;else arr.push(meal);
  persist();closeSheet();toast("Mahlzeit gespeichert");refresh();
}
function delCustomMeal(){
  const id=UI.custom&&UI.custom.id; if(!id)return;
  nut().meals=nut().meals.filter(x=>x.id!==id);persist();closeSheet();toast("Mahlzeit gelöscht");refresh();
}
function saveSlotAsMeal(slot){
  const list=dayOf(A().sel)[slot]||[]; if(!list.length)return;
  const s=sumList(list), name=prompt("Name der Mahlzeit",slotName(slot));
  if(!name)return;
  nut().meals.push({id:uid(),name:name.trim(),kcal:r0(s.kcal),p:r1(s.p),f:r1(s.f),kh:r1(s.kh)});
  persist();toast("Mahlzeit gemerkt");refresh();
}
function onInput(ev){
  const t=ev.target;
  if(t.id==="ngrams"){UI.grams=num(t.value)||0;const p=UI.pick;if(p&&p.per100){const m=scale(p.per100,UI.grams);const box=sheetEl();if(box){const bs=box.querySelectorAll(".kpis.mini b");if(bs[0]){bs[0].textContent=r0(m.kcal);bs[1].textContent=r1(m.p);bs[2].textContent=r1(m.f);bs[3].textContent=r1(m.kh)}}}}
  if(t.id==="nq")UI.q=t.value;
  if(t.id==="nean"||t.id==="scan-ean")UI.manualCode=t.value;
  if(t.id==="trigword")UI.trigDraft=t.value;
  if(t.id==="gutnote"){const cur=gutOf(A().sel);if(cur&&cur.status!=="gut")saveGut(A().sel,{note:t.value})}
}
function onChange(ev){
  const t=ev.target;
  if(t.id==="nutdate"&&t.value){A().sel=t.value;A().render()}
}
function onKey(ev){
  if(ev.key==="Enter"&&ev.target&&ev.target.id==="nq"){ev.preventDefault();doSearch()}
  if(ev.key==="Enter"&&ev.target&&ev.target.id==="trigword"){ev.preventDefault();addTrigWord()}
  if(ev.key==="Enter"&&ev.target&&(ev.target.id==="nean"||ev.target.id==="scan-ean")){ev.preventDefault();handleCode(ev.target.value)}
  if(ev.key==="Escape"){if(UI.scan)closeScan();else if(UI.sheet)closeSheet()}
}
document.addEventListener("click",ev=>{
  if(ev.target.id==="nutsheet"||ev.target.id==="scanov"){if(UI.scan)closeScan();else closeSheet();return}
  if(onClick(ev)){ev.preventDefault()}
});
document.addEventListener("input",onInput);
document.addEventListener("change",onChange);
document.addEventListener("keydown",onKey);
window.addEventListener("pagehide",stopScan);
window.addEventListener("beforeunload",stopScan);
window.NUT={ensure,defaults,view,paintSheet,paintScan,stopScan,closeScan,closeSheet,daySum,targets,SLOTS,BAU,STAPLES,defaultSlot,openAdd,openScan,matchTriggers,matchProduct,analyzeAusloeser,gutOf,TRIG_GROUPS};
})();
