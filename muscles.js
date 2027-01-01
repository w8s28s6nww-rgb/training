/* Körperkarte: Muskeln, Übungszuordnung, Alternativen, Wochenvolumen.
   Primär zählt voll, sekundär halb. Unbekannte Übungsnamen werden übersprungen. */
(function(){
"use strict";
const SIDE_KEY="ohTraining.mapSide";
const MUSCLES=[
  {id:"brust",name:"Brust",front:1,back:0},
  {id:"sch_vorn",name:"Schultern vorne",front:1,back:0},
  {id:"sch_seit",name:"Schultern seitlich",front:1,back:1},
  {id:"sch_hint",name:"Schultern hinten",front:0,back:1},
  {id:"bizeps",name:"Bizeps",front:1,back:0},
  {id:"trizeps",name:"Trizeps",front:1,back:1},
  {id:"unterarme",name:"Unterarme",front:1,back:1},
  {id:"bauch",name:"Bauch",front:1,back:0},
  {id:"seitbauch",name:"Seitliche Bauchmuskeln",front:1,back:0},
  {id:"trapez",name:"Oberer Rücken / Trapez",front:0,back:1},
  {id:"lat",name:"Latissimus",front:0,back:1},
  {id:"unterer_ruecken",name:"Unterer Rücken",front:0,back:1},
  {id:"gesaess",name:"Gesäss",front:0,back:1},
  {id:"quad",name:"Quadrizeps",front:1,back:0},
  {id:"beinbeuger",name:"Beinbeuger",front:0,back:1},
  {id:"adduktoren",name:"Adduktoren",front:1,back:1},
  {id:"waden",name:"Waden",front:1,back:1}
];
const BY_ID=Object.fromEntries(MUSCLES.map(m=>[m.id,m]));
const P=(p,s,extra)=>({p:p||[],s:s||[],...(extra||{})});

/* Jede Übung aus plan.js. sets = Arbeits-Sätze, falls abweichend (Zirkel-Runden). */
const EX={
  "Exzentrischer Curl links":P(["bizeps"],["unterarme"]),
  "Aussenrotation in Seitlage mit KH":P(["sch_hint"],["trapez"]),
  "Face Pulls Kabel/Band":P(["sch_hint","trapez"],["bizeps"]),
  "Face Pulls am Kabel":P(["sch_hint","trapez"],["bizeps"]),
  "Bizeps-Isometrie 90°":P(["bizeps"],["unterarme"]),
  "Y-T-W auf der Schrägbank (Bauchlage)":P(["sch_hint","trapez"],["lat"]),
  "Liegestütz-Plus an der Bank":P(["brust"],["sch_vorn","trizeps"]),
  "Goblet Squat":P(["quad","gesaess"],["adduktoren","bauch"]),
  "Kurzhantel-Floor-Press, neutraler Griff":P(["brust","trizeps"],["sch_vorn"]),
  "Einarmiges KH-Rudern":P(["lat","trapez"],["bizeps","sch_hint","unterarme"]),
  "Hip Thrust mit Langhantel":P(["gesaess"],["beinbeuger"]),
  "Suitcase Carry mit Kettlebell":P(["seitbauch","unterarme"],["trapez","bauch"]),
  "Dead Bug":P(["bauch"],["seitbauch"]),
  "Split Squat oder Step-ups mit KH":P(["quad","gesaess"],["adduktoren"]),
  "Landmine Press einarmig":P(["sch_vorn"],["brust","trizeps","seitbauch"]),
  "Bruststütz-Rudern mit KH":P(["trapez","lat"],["sch_hint","bizeps"]),
  "Kettlebell-Kreuzheben vom Boden":P(["gesaess","beinbeuger"],["unterer_ruecken","trapez","unterarme","quad"]),
  "Seitstütz":P(["seitbauch"],["bauch","sch_seit"]),
  "Seilspringen":P(["waden"],["quad","sch_seit"]),
  "Hometrainer einfahren":P(["quad"],["waden","gesaess"]),
  "Intervalle Hometrainer":P(["quad"],["waden","gesaess"]),
  "Bulgarian Bag, Bear Hug tragen":P(["bauch","trapez"],["bizeps","unterarme","sch_vorn"]),
  "Kettlebell Goblet Carry":P(["bauch","quad"],["trapez","unterarme","sch_vorn"]),
  "Glute Bridge einbeinig":P(["gesaess"],["beinbeuger"]),
  "Langhantel-Kniebeuge":P(["quad","gesaess"],["adduktoren","bauch","unterer_ruecken"]),
  "Pallof Press Kabel":P(["seitbauch","bauch"],[]),
  "Rumänisches Kreuzheben mit KH":P(["beinbeuger","gesaess"],["unterer_ruecken","unterarme"]),
  "Rumänisches Kreuzheben Langhantel":P(["beinbeuger","gesaess"],["unterer_ruecken","unterarme"]),
  "Wadenheben einbeinig":P(["waden"],[]),
  "Kreuzheben Langhantel":P(["gesaess","beinbeuger","unterer_ruecken"],["trapez","unterarme","quad","lat"]),
  "T-Bar-Rudern":P(["lat","trapez"],["bizeps","sch_hint","unterarme"]),
  "Reverse Lunges oder Walking Lunges mit KH":P(["quad","gesaess"],["adduktoren","beinbeuger"]),
  "Walking Lunges mit KH":P(["quad","gesaess"],["adduktoren","beinbeuger"]),
  "Bulgarian Split Squat mit KH":P(["quad","gesaess"],["adduktoren"]),
  "Split Squat schwer":P(["quad","gesaess"],["adduktoren"]),
  "Liegestütze":P(["brust","trizeps"],["sch_vorn","bauch"]),
  "Latzug neutral, eng":P(["lat"],["bizeps","trapez","unterarme"]),
  "Latzug zuhause, neutral":P(["lat"],["bizeps","trapez","unterarme"]),
  "Holzhacker am Kabel (tief → hoch)":P(["seitbauch"],["bauch","sch_vorn"]),
  "Dead Bug mit Gewicht":P(["bauch"],["seitbauch"]),
  "Klimmzug mit Band, neutraler Griff":P(["lat","bizeps"],["trapez","unterarme"]),
  "Klimmzüge":P(["lat","bizeps"],["trapez","unterarme"]),
  "Reverse Crunch auf der Bank":P(["bauch"],[]),
  "KH-Bankdrücken, neutraler Griff":P(["brust","trizeps"],["sch_vorn"]),
  "Überkopf-Stufe (Landmine halbkniend → KH-Press halbkniend)":P(["sch_vorn","sch_seit"],["trizeps"]),
  "Langhantel-Rudern im Obergriff":P(["lat","trapez"],["bizeps","sch_hint","unterarme"]),
  "KH-Schrägbankdrücken":P(["brust","sch_vorn"],["trizeps"]),
  "Hammer Curls leicht":P(["bizeps","unterarme"],[]),
  "Bear Crawl":P(["sch_vorn","bauch"],["trizeps","quad"]),
  "Farmer's Walk":P(["unterarme","trapez"],["seitbauch","bauch"]),
  "Landmine Punch kontrolliert":P(["brust","sch_vorn"],["trizeps","seitbauch"]),
  "Landmine Punch einarmig explosiv":P(["brust","sch_vorn"],["trizeps","seitbauch"]),
  "Squat Jumps / Box Jumps":P(["quad","gesaess","waden"],["adduktoren"]),
  "Jump Squats (Vorfuss)":P(["quad","gesaess","waden"],["adduktoren"]),
  "Kettlebell Swings":P(["gesaess","beinbeuger"],["unterer_ruecken","bauch","sch_vorn"]),
  "Kettlebell Swings (EMOM)":P(["gesaess","beinbeuger"],["unterer_ruecken","bauch","sch_vorn"]),
  "Medball-Rotationswurf an die Wand":P(["seitbauch"],["bauch","sch_vorn"]),
  "Footwork-Drills":P(["waden"],["quad","gesaess"]),
  "Footwork-Runde":P(["waden"],["quad","gesaess"]),
  "Medball-Brustwurf":P(["brust","trizeps"],["sch_vorn"]),
  "KH-Schulterdrücken stehend":P(["sch_vorn","sch_seit"],["trizeps"]),
  "Landmine-Rotation (Landmine 180)":P(["seitbauch"],["bauch","sch_vorn"]),
  "Dips am Barren, begrenzte Tiefe":P(["trizeps","brust"],["sch_vorn"]),
  "KH-Curls mittelschwer":P(["bizeps"],["unterarme"]),
  "Seitliche Sprünge / Skater Jumps":P(["gesaess","quad","adduktoren"],["waden"]),
  "Schattenboxen technisch":P(["sch_vorn","sch_seit"],["bauch","waden","seitbauch"]),
  "Schattenboxen":P(["sch_vorn","sch_seit"],["bauch","waden","seitbauch"]),
  "Bulgarian Bag Spins":P(["seitbauch","bauch"],["sch_vorn"]),
  "Sandsack":P(["sch_vorn","brust"],["seitbauch","trizeps","waden"]),
  "Hollow Hold":P(["bauch"],["seitbauch"]),
  "Russian Twist mit Medball":P(["seitbauch"],["bauch"]),
  "Laufband gehen mit Steigung":P(["gesaess","waden"],["quad","beinbeuger"]),
  "Mobilität Hüfte/Brustwirbelsäule":P([],[]),
  "Zirkel: 10 Liegestütze · 12 T-Bar-Rudern · 20 m Bear Crawl · 10 Bulgarian-Bag-Kniebeugen · 30 Sek. Seitstütz":P(
    ["brust","lat","quad","seitbauch"],["trizeps","trapez","gesaess","sch_vorn","bauch"],{sets:4}),
  "Zirkel: 15 Liegestütze · 12 T-Bar-Rudern · 15 KB Swings · 20 m Bear Crawl":P(
    ["brust","lat","gesaess"],["trizeps","trapez","beinbeuger","sch_vorn","bauch"],{sets:3}),
  "Military-Zirkel: 5 Klimmzüge · 10 Liegestütze · 15 Air Squats · 10 Burpees (Vorfuss) · 20 m Bear Crawl · 20 Flutter Kicks":P(
    ["lat","brust","quad","bauch"],["bizeps","trizeps","gesaess","waden","sch_vorn"],{sets:4}),
  "Rundenblock: Seil · Schattenboxen · Hometrainer-Sprints (20/10 Sek.) · Bulgarian Bag Spins, im Wechsel":P(
    ["waden","sch_vorn","quad","seitbauch"],["gesaess","bauch"],{sets:3})
};

const ALT={
  brust:[
    {n:"Kurzhantel-Floor-Press, neutraler Griff",eq:"Kurzhantel",note:"Boden stoppt die Tiefe, schont die Bizepssehne."},
    {n:"Liegestütze erhöht an der Bank",eq:"Körpergewicht",note:"Leichter Einstieg, Schulter bleibt ruhig."},
    {n:"Kabelzug Fliegende, stehend, leichte Dehnung",eq:"Kabel",note:"Nur so weit öffnen, wie die Schulter ruhig bleibt."},
    {n:"Landmine Press einarmig",eq:"T-Bar/Landmine",note:"Schräge Druckrichtung, oft angenehmer als flaches Drücken."},
    {n:"KH-Schrägbankdrücken, neutral",eq:"Kurzhantel",note:"30°, Tiefe nur schmerzfrei."},
    {n:"Dips am Barren, begrenzte Tiefe",eq:"Körpergewicht",lock:"CP4",note:"Oberarm nur bis parallel."}
  ],
  sch_vorn:[
    {n:"Landmine Press einarmig, bis Augenhöhe",eq:"T-Bar/Landmine",note:"Aktuell die schonendste Druckvariante."},
    {n:"KH-Frontheben, leicht, Daumen oben",eq:"Kurzhantel",note:"Nur bis Schulterhöhe, kein Schwung."},
    {n:"Kabelzug Frontheben, neutraler Griff",eq:"Kabel",note:"Konstante, leichte Spannung."},
    {n:"Liegestütze mit Plus",eq:"Körpergewicht",note:"Drücken plus Schulterblatt-Kontrolle."},
    {n:"KH-Press halbkniend einarmig",eq:"Kurzhantel",lock:"CP3",note:"Rumpf bleibt aufrecht."},
    {n:"KH-Schulterdrücken stehend",eq:"Kurzhantel",lock:"CP4",note:"Überkopf erst nach Checkpoint."}
  ],
  sch_seit:[
    {n:"Seitheben KH, leicht, Daumen leicht oben",eq:"Kurzhantel",note:"Ellbogen weich, nicht über Schulterhöhe schwingen."},
    {n:"Seitheben am Kabel, einarmig",eq:"Kabel",note:"Saubere Spannung ohne Schwung."},
    {n:"Band Pull-Apart, leicht",eq:"Band",note:"Schultern tief, Nacken lang."},
    {n:"Seitstütz mit leichtem Seitheben",eq:"Körpergewicht",note:"Rumpf und seitliche Schulter zusammen."},
    {n:"Landmine Press, leicht nach aussen",eq:"T-Bar/Landmine",note:"Schräg statt steil überkopf."},
    {n:"KH-Schulterdrücken stehend",eq:"Kurzhantel",lock:"CP4",note:"Überkopfdrücken erst nach CP4."}
  ],
  sch_hint:[
    {n:"Face Pulls mit Band oder Kabel",eq:"Kabel",note:"Daumen nach hinten, Schultern tief."},
    {n:"Aussenrotation in Seitlage mit KH",eq:"Kurzhantel",note:"Ellbogen am Körper, Handtuch unter dem Arm."},
    {n:"Reverse Fly auf der Schrägbank",eq:"Kurzhantel",note:"Brust liegt auf, kein Schwung aus dem Rücken."},
    {n:"Band Pull-Apart",eq:"Band",note:"Schulterblätter zusammen, Nacken locker."},
    {n:"Y-T-W auf der Schrägbank",eq:"Kurzhantel",note:"Leichte Scheiben, Kontrolle vor Last."},
    {n:"Face Pull am Band, überkopf vermieden",eq:"Band",note:"Zug zum Gesicht, nicht in den Nacken."}
  ],
  bizeps:[
    {n:"Hammer Curls leicht",eq:"Kurzhantel",lock:"CP2",note:"Neutraler Griff, schonender für die Sehne."},
    {n:"Bizeps-Isometrie 90°, leichte KH",eq:"Kurzhantel",note:"Schmerz max. 2/10, Folgetag entscheidet."},
    {n:"Exzentrischer Curl links, rechts hilft",eq:"Kurzhantel",note:"4 Sekunden ablassen, Last klein halten."},
    {n:"Kabel-Hammercurl, leicht",eq:"Kabel",lock:"CP2",note:"Neutraler Griff, konstante Spannung."},
    {n:"KH-Curls mittelschwer",eq:"Kurzhantel",lock:"CP4",note:"Schwere Curls erst nach CP4."},
    {n:"Langhantel-Curl",eq:"Langhantel",lock:"CP4",warn:"Untergriff und schwere Curls belasten die linke Bizepssehne. Lieber Hammergriff und erst nach CP4.",note:"Nicht als Standard empfehlen."}
  ],
  trizeps:[
    {n:"KH-Überzüge am Boden, neutral, kurze Range",eq:"Kurzhantel",note:"Ellbogen nah, keine tiefe Schulterdehnung."},
    {n:"Kabeldrücken mit Seil, Ellbogen am Körper",eq:"Kabel",note:"Schultern tief, nur Unterarm bewegt."},
    {n:"Enge Liegestütze erhöht",eq:"Körpergewicht",note:"Hände schulterbreit, nicht zu eng."},
    {n:"Band-Pushdown",eq:"Band",note:"Zuhause, Ellbogen fixiert."},
    {n:"Floor-Press eng, neutral wenn möglich",eq:"Kurzhantel",note:"Boden begrenzt die Tiefe."},
    {n:"Dips am Barren, begrenzte Tiefe",eq:"Körpergewicht",lock:"CP4",note:"Erst nach CP4, Tiefe limitieren."}
  ],
  unterarme:[
    {n:"Farmer's Walk",eq:"Kurzhantel",note:"Aufrecht gehen, Schultern tief."},
    {n:"Suitcase Carry mit Kettlebell",eq:"Kettlebell",note:"Links zuerst, Rumpf gegen das Kippen."},
    {n:"Dead Hang an der Stange, passiv",eq:"Körpergewicht",lock:"CP2",note:"Hängen erst, wenn der Checkpoint das zulässt."},
    {n:"Handgelenk-Curls leicht, Unterarme auf den Knien",eq:"Kurzhantel",note:"Kleine Bewegung, kein Schwung."},
    {n:"Plate Pinch oder KH halten auf Zeit",eq:"Kurzhantel",note:"Griffkraft ohne Zug auf die Bizepssehne."},
    {n:"Towel Hang / Handtuch halten",eq:"Körpergewicht",lock:"CP2",note:"Wie Hängen: erst nach stabilem Checkpoint."}
  ],
  bauch:[
    {n:"Dead Bug",eq:"Körpergewicht",note:"LWS bleibt am Boden."},
    {n:"Pallof Press",eq:"Kabel",note:"Anti-Rotation, Rücken bleibt ruhig."},
    {n:"Hollow Hold, Knie gebeugt wenn nötig",eq:"Körpergewicht",note:"LWS am Boden halten."},
    {n:"Seitstütz",eq:"Körpergewicht",note:"Links zuerst, Hüfte nicht durchhängen."},
    {n:"Bird Dog",eq:"Körpergewicht",note:"Ruhige Wirbelsäule, Gesäss und Rumpf."},
    {n:"Crunch mit Gewicht hinter dem Kopf",eq:"Körpergewicht",warn:"Starke Beugung der Lendenwirbelsäule unter Last. Nach den Discus-OPs L4/L5 und L5/S1 meiden.",note:"Nicht empfehlen."}
  ],
  seitbauch:[
    {n:"Seitstütz",eq:"Körpergewicht",note:"Links zuerst, langer Nacken."},
    {n:"Pallof Press Kabel",eq:"Kabel",note:"Hüfte und Rippen bleiben ruhig."},
    {n:"Suitcase Carry",eq:"Kettlebell",note:"Gegen das seitliche Abknicken arbeiten."},
    {n:"Holzhacker Kabel, leicht",eq:"Kabel",note:"Rotation aus Hüfte, Arme lang."},
    {n:"Landmine-Rotation, Arme lang",eq:"T-Bar/Landmine",note:"Kraft aus Bein und Hüfte."},
    {n:"Russian Twist mit Last hinter dem Rücken",eq:"Körpergewicht",warn:"Wiederholte Rotation unter Last kann die LWS reizen. Lieber Pallof oder Carry.",note:"Nur klein und ohne Last, falls überhaupt."}
  ],
  trapez:[
    {n:"Bruststütz-Rudern mit KH",eq:"Kurzhantel",note:"Brust liegt auf, Rücken bleibt neutral."},
    {n:"Face Pulls",eq:"Kabel",note:"Oberer Rücken und hintere Schulter."},
    {n:"Farmer's Walk",eq:"Kurzhantel",note:"Trapez hält die Schultern unten und stabil."},
    {n:"T-Bar-Rudern, Brust wenn möglich abgestützt",eq:"T-Bar/Landmine",note:"Neutraler Griff."},
    {n:"Einarmiges KH-Rudern, abgestützt",eq:"Kurzhantel",note:"Links zuerst."},
    {n:"Shrug mit KH, leicht",eq:"Kurzhantel",note:"Nur wenn Nacken und Schulter ruhig sind."}
  ],
  lat:[
    {n:"Latzug neutral, eng",eq:"Kabel",note:"Aktuell die schonendste Zugvariante."},
    {n:"Einarmiges KH-Rudern",eq:"Kurzhantel",note:"Abgestützt, links zuerst."},
    {n:"T-Bar-Rudern, neutraler Griff",eq:"T-Bar/Landmine",note:"Rücken lang, kein Rucken."},
    {n:"Band-Latzug kniend",eq:"Band",note:"Zuhause, Zug zu den Rippen."},
    {n:"Klimmzug mit Band, neutraler Griff",eq:"Körpergewicht",lock:"CP2",note:"Erst nach CP2, sonst Latzug."},
    {n:"Klimmzüge ohne Band",eq:"Körpergewicht",lock:"CP4",note:"Freie Klimmzüge erst nach CP4."}
  ],
  unterer_ruecken:[
    {n:"Bird Dog",eq:"Körpergewicht",note:"Wirbelsäule bleibt lang."},
    {n:"Hip Thrust oder Glute Bridge",eq:"Langhantel",note:"Hüfte strecken, LWS nicht überstrecken."},
    {n:"Kettlebell-Kreuzheben vom Boden",eq:"Kettlebell",note:"Hüfte führt, Rücken neutral."},
    {n:"Back Extension 45°, nur bis zur Linie",eq:"Körpergewicht",note:"Keine Überstreckung, kein Schwung."},
    {n:"Suitcase Carry",eq:"Kettlebell",note:"Rumpf hält die Wirbelsäule ruhig."},
    {n:"Good Morning schwer",eq:"Langhantel",warn:"Hüftbeuge mit Last auf dem Rücken. Nach den Discus-OPs nur sehr leicht und mit neutralem Rücken, sonst meiden.",note:"Nicht als Standard empfehlen."}
  ],
  gesaess:[
    {n:"Hip Thrust mit Langhantel",eq:"Langhantel",note:"Kinn leicht zur Brust, oben Gesäss fest."},
    {n:"Glute Bridge einbeinig",eq:"Körpergewicht",note:"Links zuerst."},
    {n:"Kettlebell Swings",eq:"Kettlebell",note:"Explosiv aus der Hüfte, Rücken lang."},
    {n:"Bulgarian Split Squat",eq:"Kurzhantel",note:"Vorderes Knie stabil über dem Fuss."},
    {n:"Kabelzug Kickback, leicht",eq:"Kabel",note:"Becken ruhig, keine Hohlkreuz-Hilfe."},
    {n:"Step-ups auf niedrige Box",eq:"Kurzhantel",note:"Kontrolliert hoch und runter."}
  ],
  quad:[
    {n:"Goblet Squat",eq:"Kettlebell",note:"Volle Tiefe, so tief wie sauber."},
    {n:"Langhantel-Kniebeuge",eq:"Langhantel",note:"Griff so, dass die linke Schulter ruhig bleibt."},
    {n:"Split Squat oder Reverse Lunge",eq:"Kurzhantel",note:"Oberkörper aufrecht."},
    {n:"Step-ups mit KH",eq:"Kurzhantel",note:"Knie folgt dem Fuss."},
    {n:"Beinstrecker am Gerät, falls vorhanden",eq:"Kabel",note:"Kontrolliert, Knie nicht durchschlagen."},
    {n:"Jump Squats, Landung Vorfuss",eq:"Körpergewicht",warn:"Nur mit leiser Vorfuss-Landung. Kein Fersenaufsatz, kein Joggen.",note:"Sprünge erst steigern, wenn die Landung sauber ist."}
  ],
  beinbeuger:[
    {n:"Rumänisches Kreuzheben mit KH",eq:"Kurzhantel",note:"Hüfte nach hinten, Rücken neutral."},
    {n:"Hip Thrust",eq:"Langhantel",note:"Beinbeuger helfen dem Gesäss."},
    {n:"Kettlebell Swings",eq:"Kettlebell",note:"Hintere Kette, kein Rundrücken."},
    {n:"Beinbeuger liegend, falls Gerät da",eq:"Kabel",note:"Langsam ablassen."},
    {n:"Nordic Curl, nur negativ und mit Band",eq:"Körpergewicht",note:"Sehr dosiert, Knie schonen."},
    {n:"Glute Bridge, Fersen nah",eq:"Körpergewicht",note:"Mehr Beinbeuger als bei weiter Fussstellung."}
  ],
  adduktoren:[
    {n:"Goblet Squat, etwas breiter",eq:"Kettlebell",note:"Knie folgen den Füssen."},
    {n:"Seitlicher Ausfallschritt, kurz",eq:"Kurzhantel",note:"Hüfte nach hinten, Knie stabil."},
    {n:"Copenhagen Plank, Knie auf der Bank",eq:"Körpergewicht",note:"Kurze Hebel, links zuerst."},
    {n:"Sumo-Goblet-Squat",eq:"Kettlebell",note:"Aufrecht bleiben."},
    {n:"Seitstütz mit Adduktion des oberen Beins",eq:"Körpergewicht",note:"Ruhige Hüfte."},
    {n:"Kabelzug Adduktion, falls Gerät da",eq:"Kabel",note:"Standbein stabil."}
  ],
  waden:[
    {n:"Wadenheben einbeinig",eq:"Körpergewicht",note:"Oben 1 Sek. halten, langsam ablassen."},
    {n:"Wadenheben mit KH oder Langhantel",eq:"Kurzhantel",note:"Volle Streckung, kein Wippen."},
    {n:"Wadenheben sitzend, falls möglich",eq:"Kurzhantel",note:"Mehr Schollenmuskel."},
    {n:"Seilspringen, Vorfuss",eq:"Körpergewicht",note:"Leise landen, linke Schulter locker."},
    {n:"Farmer Walk auf den Vorfüssen, kurz",eq:"Kurzhantel",note:"Kleine Schritte, aufrecht."},
    {n:"Joggen mit Fersenaufsatz",eq:"Körpergewicht",warn:"Kein Joggen mit Fersenaufsatz nach den Discus-OPs. Lieber Velo, Gehen mit Steigung oder Seil auf dem Vorfuss.",note:"Nicht empfehlen."}
  ]
};

const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtSets=n=>{const v=Math.round((+n||0)*10)/10;return Number.isInteger(v)?String(v):String(v).replace(".",",")};

function lookup(name){
  if(EX[name])return EX[name];
  const keys=Object.keys(EX);
  const hit=keys.find(k=>k===name||name.indexOf(k)===0||k.indexOf(name)===0);
  return hit?EX[hit]:P([],[]);
}
function phaseInfo(){
  const A=window.__app, PL=window.PLAN;
  if(!PL)return{phase:null,week:1,pre:true,post:false,deload:false};
  const day=A&&A.todayISO?A.todayISO():null;
  const inf=A&&A.info&&day?A.info(day):null;
  if(inf&&inf.phase)return{phase:inf.phase,week:inf.week,pre:!!inf.pre,post:!!inf.post,deload:!!inf.deload};
  if(inf&&inf.pre)return{phase:PL.phases[0],week:1,pre:true,post:false,deload:false};
  if(inf&&inf.post)return{phase:PL.phases[PL.phases.length-1],week:PL.weeks,pre:false,post:true,deload:false};
  return{phase:PL.phases[0],week:1,pre:false,post:false,deload:false};
}
function weekSlots(phase,week){
  if(!phase)return[];
  if(phase.pattern==="AB"){
    const pat=week%2===1?["A","B","A"]:["B","A","B"];
    return[{day:"Mo",key:pat[0]},{day:"Mi",key:pat[1]},{day:"Fr",key:pat[2]},{day:"Sa",key:"Sa"}];
  }
  return[{day:"Mo",key:"Mo"},{day:"Mi",key:"Mi"},{day:"Fr",key:"Fr"},{day:"Sa",key:"Sa"}];
}
function setsOf(ex,map){
  if(map&&map.sets)return map.sets;
  return Math.max(0,+ex.sets||0);
}
function volume(){
  const {phase,week,pre,post,deload}=phaseInfo();
  const vol={}; MUSCLES.forEach(m=>vol[m.id]={id:m.id,sets:0,primary:0,secondary:0,items:[]});
  if(!phase)return{phase,week,pre,post,deload,vol,max:0};
  weekSlots(phase,week).forEach(slot=>{
    const sess=phase.sessions[slot.key]; if(!sess)return;
    (sess.ex||[]).forEach(ex=>{
      const map=lookup(ex.name), n=setsOf(ex,map);
      if(!n)return;
      const add=(ids,role,w)=>{
        (ids||[]).forEach(id=>{
          if(!vol[id])return;
          vol[id].sets+=n*w;
          if(role==="p")vol[id].primary+=n; else vol[id].secondary+=n;
          vol[id].items.push({day:slot.day,sess:sess.title,name:ex.name,sxw:ex.sxw,sets:n,role,weight:w});
        });
      };
      add(map.p,"p",1); add(map.s,"s",0.5);
    });
  });
  const max=Math.max(0,...MUSCLES.map(m=>vol[m.id].sets));
  return{phase,week,pre,post,deload,vol,max};
}
function heat(sets,max){
  if(!sets)return"#2a3330";
  const t=Math.max(0.12,Math.min(1,sets/Math.max(max,1)));
  const a=[26,48,42], b=[29,211,167];
  const c=a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  return"#"+c.map(x=>x.toString(16).padStart(2,"0")).join("");
}
function cpPassed(id){
  try{
    const S=window.__app&&window.__app.S;
    return !!(S&&S.cp&&S.cp[id]&&S.cp[id].status==="pass");
  }catch(e){return false}
}
function sidePref(){
  try{const v=localStorage.getItem(SIDE_KEY);if(v==="back"||v==="front")return v}catch(e){}
  return"front";
}
function saveSide(v){try{localStorage.setItem(SIDE_KEY,v)}catch(e){}}

function silFront(){
  return `
  <ellipse class="sil" cx="120" cy="28" rx="18" ry="22"/>
  <path class="sil" d="M110 48h20v14h-20z"/>
  <path class="sil" d="M78 64c10-8 24-12 42-12s32 4 42 12c6 6 10 16 10 28v78c0 12-8 20-20 20H88c-12 0-20-8-20-20V92c0-12 4-22 10-28z"/>
  <path class="sil" d="M78 78c-16 4-26 18-26 36v70c0 12 8 18 16 18h12V96c0-8-1-14-2-18z"/>
  <path class="sil" d="M162 78c16 4 26 18 26 36v70c0 12-8 18-16 18h-12V96c0-8 1-14 2-18z"/>
  <path class="sil" d="M84 188h32v118c0 14-6 22-16 22s-16-8-16-22z"/>
  <path class="sil" d="M124 188h32v118c0 14-6 22-16 22s-16-8-16-22z"/>
  <path class="sil" d="M86 322h28v78c0 10-5 16-14 16s-14-6-14-16z"/>
  <path class="sil" d="M126 322h28v78c0 10-5 16-14 16s-14-6-14-16z"/>
  <ellipse class="sil" cx="100" cy="412" rx="16" ry="8"/>
  <ellipse class="sil" cx="140" cy="412" rx="16" ry="8"/>`;
}
function silBack(){return silFront()}
function bodyFront(vol,max,sel){
  const C=id=>heat(vol[id].sets,max);
  const on=id=>sel===id?" sel":"";
  const m=(id,d)=>`<path class="mu${on(id)}" data-muscle="${id}" d="${d}" fill="${C(id)}"/>`;
  return silFront()+`
  ${m("sch_seit","M70 70c-12 2-18 12-16 24 10 0 18-8 20-18 1-6-1-8-4-6z")}
  ${m("sch_seit","M170 70c12 2 18 12 16 24-10 0-18-8-20-18-1-6 1-8 4-6z")}
  ${m("sch_vorn","M86 68c-10 2-14 12-10 22 10-2 16-8 18-16 1-6-2-8-8-6z")}
  ${m("sch_vorn","M154 68c10 2 14 12 10 22-10-2-16-8-18-16-1-6 2-8 8-6z")}
  ${m("brust","M118 86c-18-2-32 8-32 24 0 14 12 24 32 22z")}
  ${m("brust","M122 86c18-2 32 8 32 24 0 14-12 24-32 22z")}
  ${m("trizeps","M54 112c-8 6-8 22-4 34 8 0 12-10 12-22 0-8-2-12-8-12z")}
  ${m("trizeps","M186 112c8 6 8 22 4 34-8 0-12-10-12-22 0-8 2-12 8-12z")}
  ${m("bizeps","M66 114c-8 4-10 18-6 30 8 0 12-8 12-20 0-8-2-12-6-10z")}
  ${m("bizeps","M174 114c8 4 10 18 6 30-8 0-12-8-12-20 0-8 2-12 6-10z")}
  ${m("unterarme","M56 158c-6 8-6 24-2 38 8 0 12-8 12-20 0-10-2-16-10-18z")}
  ${m("unterarme","M184 158c6 8 6 24 2 38-8 0-12-8-12-20 0-10 2-16 10-18z")}
  ${m("seitbauch","M86 128c-6 10-6 32-2 50 8 0 12-8 12-22 0-14-2-24-10-28z")}
  ${m("seitbauch","M154 128c6 10 6 32 2 50-8 0-12-8-12-22 0-14 2-24 10-28z")}
  ${m("bauch","M104 128h32c3 0 5 4 5 10v46c0 8-4 12-10 12h-22c-6 0-10-4-10-12v-46c0-6 2-10 5-10z")}
  ${m("adduktoren","M106 196c-6 12-6 38 0 56 8 2 12-8 12-20v-32c0-6-6-8-12-4z")}
  ${m("adduktoren","M134 196c6 12 6 38 0 56-8 2-12-8-12-20v-32c0-6 6-8 12-4z")}
  ${m("quad","M86 196c-6 10-8 40-4 78 2 16 8 24 16 24s14-10 14-24V204c0-8-10-12-26-8z")}
  ${m("quad","M154 196c6 10 8 40 4 78-2 16-8 24-16 24s-14-10-14-24V204c0-8 10-12 26-8z")}
  ${m("waden","M88 328c-6 10-6 30-2 50 2 10 8 14 14 14s10-6 10-16v-46c-6-4-14-4-22-2z")}
  ${m("waden","M152 328c6 10 6 30 2 50-2 10-8 14-14 14s-10-6-10-16v-46c6-4 14-4 22-2z")}
  ${hit("sch_seit",52,62,36,40)}${hit("sch_seit",152,62,36,40)}
  ${hit("sch_vorn",78,62,32,36)}${hit("sch_vorn",130,62,32,36)}
  ${hit("bizeps",58,108,28,42)}${hit("bizeps",154,108,28,42)}
  ${hit("trizeps",46,106,26,44)}${hit("trizeps",168,106,26,44)}
  ${hit("unterarme",48,152,28,50)}${hit("unterarme",164,152,28,50)}
  ${hit("adduktoren",104,194,32,58)}
  `;
}
function hit(id,x,y,w,h){return `<rect class="muhit" data-muscle="${id}" x="${x}" y="${y}" width="${w}" height="${h}"/>`}
function bodyBack(vol,max,sel){
  const C=id=>heat(vol[id].sets,max);
  const on=id=>sel===id?" sel":"";
  const m=(id,d)=>`<path class="mu${on(id)}" data-muscle="${id}" d="${d}" fill="${C(id)}"/>`;
  return silBack()+`
  ${m("sch_seit","M70 70c-12 2-18 12-16 24 10 0 18-8 20-18 1-6-1-8-4-6z")}
  ${m("sch_seit","M170 70c12 2 18 12 16 24-10 0-18-8-20-18-1-6 1-8 4-6z")}
  ${m("sch_hint","M88 70c-10 2-14 12-10 22 10 0 16-6 18-14 1-6-2-10-8-8z")}
  ${m("sch_hint","M152 70c10 2 14 12 10 22-10 0-16-6-18-14-1-6 2-10 8-8z")}
  ${m("trapez","M98 64c8-6 14-8 22-8s14 2 22 8c-2 16-10 28-22 34-12-6-20-18-22-34z")}
  ${m("lat","M86 108c-4 16-2 38 8 54 10-4 16-16 18-32 0-12-8-20-26-22z")}
  ${m("lat","M154 108c4 16 2 38-8 54-10-4-16-16-18-32 0-12 8-20 26-22z")}
  ${m("unterer_ruecken","M104 156h32c2 8 2 20-2 30-6 4-22 4-28 0-4-10-4-22-2-30z")}
  ${m("trizeps","M56 112c-8 6-8 22-4 34 8 0 12-10 12-22 0-8-2-12-8-12z")}
  ${m("trizeps","M184 112c8 6 8 22 4 34-8 0-12-10-12-22 0-8 2-12 8-12z")}
  ${m("unterarme","M56 158c-6 8-6 24-2 38 8 0 12-8 12-20 0-10-2-16-10-18z")}
  ${m("unterarme","M184 158c6 8 6 24 2 38-8 0-12-8-12-20 0-10 2-16 10-18z")}
  ${m("gesaess","M86 186c-4 10-2 26 10 34 10 4 20 0 22-10v-20c-8-8-22-10-32-4z")}
  ${m("gesaess","M154 186c4 10 2 26-10 34-10 4-20 0-22-10v-20c8-8 22-10 32-4z")}
  ${m("adduktoren","M108 214c-4 12-2 30 4 44 6-2 8-12 8-22v-18c-4-4-8-6-12-4z")}
  ${m("adduktoren","M132 214c4 12 2 30-4 44-6-2-8-12-8-22v-18c4-4 8-6 12-4z")}
  ${m("beinbeuger","M86 214c-6 12-6 40-2 70 2 14 8 20 16 20s12-8 12-20V222c-6-8-16-12-26-8z")}
  ${m("beinbeuger","M154 214c6 12 6 40 2 70-2 14-8 20-16 20s-12-8-12-20V222c6-8 16-12 26-8z")}
  ${m("waden","M88 328c-6 10-6 30-2 50 2 10 8 14 14 14s10-6 10-16v-46c-6-4-14-4-22-2z")}
  ${m("waden","M152 328c6 10 6 30 2 50-2 10-8 14-14 14s-10-6-10-16v-46c6-4 14-4 22-2z")}
  ${hit("sch_seit",52,62,36,40)}${hit("sch_seit",152,62,36,40)}
  ${hit("sch_hint",80,64,32,34)}${hit("sch_hint",128,64,32,34)}
  ${hit("trizeps",46,106,26,44)}${hit("trizeps",168,106,26,44)}
  ${hit("unterarme",48,152,28,50)}${hit("unterarme",164,152,28,50)}
  ${hit("unterer_ruecken",98,150,44,42)}
  ${hit("adduktoren",104,210,32,50)}
  `;
}
function svgMap(side,vol,max,sel){
  const body=side==="back"?bodyBack(vol,max,sel):bodyFront(vol,max,sel);
  return `<svg class="mmap" viewBox="0 0 240 428" role="img" aria-label="Körperkarte ${side==="back"?"hinten":"vorne"}">${body}</svg>`;
}
function mergeItems(items){
  const out=[], seen=new Map();
  items.forEach(it=>{
    const k=it.day+"|"+it.name+"|"+it.role;
    if(seen.has(k)){seen.get(k).sets+=it.sets;return}
    const row={...it}; seen.set(k,row); out.push(row);
  });
  return out;
}
function sheetInner(id){
  const m=BY_ID[id]; if(!m)return"";
  const V=volume(), row=V.vol[id], items=mergeItems(row.items);
  const alts=ALT[id]||[];
  const phase=V.phase;
  let h=`<div class="row"><div class="sp"><h3 style="margin:0">${esc(m.name)}</h3>
    <div class="mut small">${phase?`Phase ${phase.nr} · ${esc(phase.name)}`:"Plan"} · ${fmtSets(row.sets)} Sätze / Woche</div></div>
    <button class="btn icon" data-mapclose aria-label="Schliessen">×</button></div>
    <div class="mapmeta"><span>${fmtSets(row.primary)} primär</span><span>${fmtSets(row.secondary)} sekundär (halb gezählt)</span></div>
    <h4 class="maph">In deinem Plan</h4>`;
  if(!items.length)h+=`<div class="empty small">In dieser Phase keine Übung für diesen Muskel.</div>`;
  else{
    h+=items.map(it=>`<div class="mapex"><div class="nm">${esc(it.name)}</div>
      <div class="mut small">${esc(it.day)} · ${esc(it.sess)} · ${esc(it.sxw)} · ${it.role==="p"?"primär":"sekundär"} · ${fmtSets(it.sets)} Sätze</div></div>`).join("");
    h+=`<div class="note">Wochentotal: ${fmtSets(row.sets)} Sätze (primär voll, sekundär halb).</div>`;
  }
  h+=`<h4 class="maph">Alternativen</h4>`;
  alts.forEach(a=>{
    const locked=a.lock&&!cpPassed(a.lock);
    h+=`<div class="mapalt${locked?" locked":""}${a.warn?" warned":""}">
      <div class="nm">${esc(a.n)}${locked?` <span class="lock">erst nach ${esc(a.lock)}</span>`:a.lock&&cpPassed(a.lock)?` <span class="okcp">${esc(a.lock)} ✓</span>`:""}</div>
      <div class="chips"><span class="chip">${esc(a.eq)}</span></div>
      ${a.note?`<div class="mut small">${esc(a.note)}</div>`:""}
      ${a.warn?`<div class="trigban warn">${esc(a.warn)}</div>`:""}
    </div>`;
  });
  h+=`<button class="btn wide" data-mapclose style="margin-top:10px">Schliessen</button>`;
  return h;
}
function view(){
  const side=sidePref(), V=volume(), phase=V.phase;
  const list=MUSCLES.filter(m=>side==="back"?m.back:m.front);
  let h=`<div class="card mapcard">
    <div class="row"><span class="badge teal">${phase?"Phase "+phase.nr:"Plan"}</span>
    <span class="mut small sp">${phase?esc(phase.name):""}${V.deload?" · Deload-Woche, Karte zeigt die Phasen-Sätze":""}</span></div>
    <h2 style="margin-top:8px">Körperkarte</h2>
    <p class="mut small">Wochensätze der aktuellen Phase. Primär voll, sekundär halb. Tippe einen Muskel.</p>
    <div class="seg" style="margin-top:8px">
      <button data-mapside="front" class="${side==="front"?"on":""}">Vorne</button>
      <button data-mapside="back" class="${side==="back"?"on":""}">Hinten</button>
    </div>
    <div class="mapwrap">${svgMap(side,V.vol,V.max,UI.muscle)}</div>
    <div class="maplegend"><span>wenig</span><i></i><span>viele Sätze</span></div>
  </div>
  <div class="card"><h3>Muskeln ${side==="back"?"hinten":"vorne"}</h3>
    <div class="mapchips">${list.map(m=>{
      const s=V.vol[m.id].sets;
      return `<button class="mapchip" data-muscle="${m.id}"><i style="background:${heat(s,V.max)}"></i><span>${esc(m.name)}</span><b>${fmtSets(s)}</b></button>`;
    }).join("")}</div>
  </div>`;
  return h;
}
const UI={muscle:null};
function paintSheet(){
  const el=$("#mapsheet"); if(!el)return;
  if(!UI.muscle){el.hidden=true;el.innerHTML="";document.body.classList.remove("noscroll");return}
  el.hidden=false; document.body.classList.add("noscroll");
  el.innerHTML=`<div class="sheetcard mapsheet">${sheetInner(UI.muscle)}</div>`;
}
function open(id){if(!BY_ID[id])return;UI.muscle=id;paintSheet();if(window.__app)window.__app.render()}
function closeQuiet(){UI.muscle=null;paintSheet()}
function close(){closeQuiet();if(window.__app)window.__app.render()}
function setSide(side){if(side!=="front"&&side!=="back")return;saveSide(side);if(window.__app)window.__app.render()}
function onDocClick(ev){
  if(ev.target.id==="mapsheet"){close();return true}
  const b=ev.target.closest("[data-mapclose],[data-mapside],[data-muscle]");
  if(!b)return false;
  if(b.hasAttribute("data-mapclose")){close();return true}
  if(b.dataset.mapside){setSide(b.dataset.mapside);return true}
  if(b.dataset.muscle){open(b.dataset.muscle);return true}
  return false;
}
window.MAP={MUSCLES,EX,ALT,lookup,volume,view,open,close,closeQuiet,paintSheet,onDocClick,sidePref,heat,phaseInfo,
  missing(){
    const names=new Set();
    (window.PLAN.phases||[]).forEach(p=>Object.values(p.sessions||{}).forEach(s=>(s.ex||[]).forEach(e=>names.add(e.name))));
    return[...names].filter(n=>!EX[n]);
  }
};
})();
