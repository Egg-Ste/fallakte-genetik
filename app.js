/* Fallakte G-10 – App-Logik */
const P = new URLSearchParams(location.search);
const MODE = P.get("modus")==="digital" ? "digital" : "vorort";
const RAUM = (P.get("raum")||"").trim();
const LABOR = P.has("labor");
const KEY = "fallakte-g10-v1";
const PIN = "6202";
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s=>String(s||"").trim().toUpperCase().replace(/\s+/g,"").replace(/Ä/g,"AE").replace(/Ö/g,"OE").replace(/Ü/g,"UE");

if(RAUM) ORTE.klasse.wo = "Tür von Raum "+RAUM+" (Klassenraum eurer Lehrkraft)";

let S = load();
function blank(){ return {team:null,start:null,solved:{},ans:{},arrived:{},beschluss:null,pultOpen:false,seqInput:[],gel:{loaded:[],ran:false},final:null,imported:{}}; }
function load(){ try{ const s=JSON.parse(localStorage.getItem(KEY)); if(s&&s.solved) return Object.assign(blank(),s);}catch(e){} return blank(); }
function save(){ try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} }
function toast(msg,ms=2600){ const t=$("#toast"); t.innerHTML=msg; t.classList.add("show"); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove("show"),ms); }

const CORE = ["zeugen","seq","gel","sani","klasse","obs"];
const solvedCore = ()=>CORE.filter(id=>S.solved[id]).length;
const team = ()=>TEAMS.find(t=>t.n===S.team);
function route(){ const base=["sani","klasse","obs"]; const k=((S.team||1)-1)%3; return base.slice(k).concat(base.slice(0,k)); }
function routeDelay(){ return Math.floor(((S.team||1)-1)/3); }  // Teams 1–3: sofort, 4–6: nach 1 Beweis, 7–8: nach 2
function outsideOpen(){ return MODE==="digital" || solvedCore() >= routeDelay(); }
function nextStop(){ return route().find(o=>!S.arrived[o]); }
function arrived(id){ return MODE==="digital" || !!S.arrived[id]; }
function solve(id){
  if(S.solved[id]) return;
  S.solved[id]=Date.now(); save(); sndOk();
  const b=BEWEISE.find(x=>x.id===id);
  toast("✅ Beweis gesichert: "+esc(b?b.name:id));
}

/* ---------- Sprachausgabe ---------- */
let VOICES=[];
function loadVoices(){ if(!("speechSynthesis" in window))return; VOICES=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang)); }
if("speechSynthesis" in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
function pickVoice(g){
  if(!VOICES.length) loadVoices();
  const fem=/anna|helena|petra|katja|marlene|vicki|sandy|shelley|flo|female|frau|hedda|katharina|amala|seraphina|elke/i;
  const mal=/martin|markus|yannick|hans|stefan|thomas|daniel|reed|eddy|rocko|grandpa|male|mann|conrad|killian|ralf|florian/i;
  const re=g==="m"?mal:fem;
  return VOICES.find(v=>re.test(v.name)&&/de-DE/i.test(v.lang)) || VOICES.find(v=>re.test(v.name)) || VOICES.find(v=>/de-DE/i.test(v.lang)) || VOICES[0] || null;
}
let speaking=null;
let curAudio=null;
function stopSpeak(){ if(curAudio){ curAudio.pause(); curAudio=null; } if("speechSynthesis" in window) speechSynthesis.cancel(); if(speaking){ speaking.el&&speaking.el.classList.remove("playing"); const b=speaking.el&&$(".play",speaking.el); if(b){b.classList.remove("on"); b.textContent="▶";} } speaking=null; }
function speak(key, el){
  const a=AUDIO[key];
  if(speaking&&speaking.key===key){ stopSpeak(); return; }
  stopSpeak();
  if(!P.has("stimme")){
    // Aufgenommene Datei (audio/<key>.mp3) bevorzugen, sonst Vorlesestimme des Geräts
    const au=new Audio("audio/"+key+".mp3"); curAudio=au;
    speaking={key,el}; if(el){el.classList.add("playing"); const b=$(".play",el); b.classList.add("on"); b.textContent="■";}
    au.onended=()=>{ if(speaking&&speaking.key===key) stopSpeak(); };
    au.onerror=()=>{ if(curAudio===au){ curAudio=null; speaking=null; if(el){el.classList.remove("playing");} speakTTS(key,el); } };
    au.play().catch(()=>{ if(curAudio===au){ curAudio=null; speaking=null; speakTTS(key,el);} });
    return;
  }
  speakTTS(key,el);
}
function speakTTS(key, el){
  const a=AUDIO[key];
  if(!("speechSynthesis" in window)){ toast("Dieses Gerät kann keine Sprachausgabe – bitte die Abschrift lesen."); return; }
  sndStatic();
  speaking={key,el}; if(el){el.classList.add("playing"); const b=$(".play",el); b.classList.add("on"); b.textContent="■";}
  const parts=a.text.match(/[^.!?]+[.!?]*/g)||[a.text];
  const v=pickVoice(a.voice);
  // Wenn keine passende männliche/weibliche Stimme existiert: Tonhöhe stärker variieren
  const genderMatch = v && (a.voice==="m" ? /martin|markus|yannick|hans|stefan|thomas|daniel|reed|eddy|rocko|grandpa|male|conrad|killian|ralf|florian/i.test(v.name) : true);
  setTimeout(()=>{
    parts.forEach((p,i)=>{
      const u=new SpeechSynthesisUtterance(p.trim());
      u.lang="de-DE"; if(v)u.voice=v;
      u.pitch = genderMatch ? a.pitch : (a.voice==="m" ? Math.max(.1,a.pitch-.35) : a.pitch);
      u.rate=a.rate;
      if(i===parts.length-1) u.onend=()=>{ if(speaking&&speaking.key===key) stopSpeak(); };
      speechSynthesis.speak(u);
    });
  },450);
}
function bindVoices(root){
  $$("[data-speak]",root).forEach(b=>b.onclick=()=>speak(b.dataset.speak,b.closest(".voice")));
  $$("[data-tr]",root).forEach(b=>b.onclick=()=>{ const t=b.nextElementSibling; t.classList.toggle("hidden"); b.textContent=t.classList.contains("hidden")?"📝 Abschrift anzeigen":"📝 Abschrift ausblenden"; });
}
function voiceCard(key){
  const a=AUDIO[key]; const bars=Array.from({length:38},(_,i)=>`<i style="height:${20+Math.round(70*Math.abs(Math.sin(i*1.7+key.length)))}%;animation-delay:${(i%7)*.08}s"></i>`).join("");
  return `<div class="voice" data-key="${key}">
    <div class="row"><button class="play" data-speak="${key}" aria-label="Sprachnachricht abspielen">▶</button><div class="wave">${bars}</div></div>
    <div><div class="who">${esc(a.who)}</div><div class="meta">${esc(a.meta)}</div></div>
    <button class="tr" data-tr>📝 Abschrift anzeigen</button>
    <div class="transcript hidden">„${esc(a.text)}“</div>
  </div>`;
}

/* ---------- Fragen ---------- */
function qHTML(mod, qs){
  const A=S.ans[mod]||{};
  return qs.map((q,i)=>{
    let body="";
    if(q.t==="mc"||q.t==="multi"){
      body=`<div class="opts">`+q.o.map((o,j)=>{ const sel = q.t==="mc" ? A[q.id]===j : (A[q.id]||[]).includes(j);
        return `<button class="opt ${q.t==="multi"?"multi":""} ${sel?"sel":""}" data-q="${q.id}" data-j="${j}" data-type="${q.t}"><span class="box"></span><span>${o}</span></button>`;}).join("")+`</div>`;
    } else {
      body=`<input class="txt" data-q="${q.id}" data-type="${q.t}" inputmode="${q.t==="num"?"numeric":"text"}" value="${esc(A[q.id]||"")}" placeholder="${q.ph||"Antwort"}" style="max-width:${q.t==="num"?"160px":"420px"}">`;
    }
    const st = S.solved[mod] ? "ok" : "";
    return `<div class="qbox ${st}" id="qb-${q.id}"><div class="qt"><span class="qn">${i+1}.</span>${q.q}</div>${body}<div class="fb"></div></div>`;
  }).join("") + (S.solved[mod] ? "" : `<button class="btn primary" data-check="${mod}">Antworten prüfen</button>`);
}
function bindQ(mod, qs, onSolved){
  $$(".opt[data-q]").forEach(b=>b.onclick=()=>{
    const id=b.dataset.q, j=+b.dataset.j, A=(S.ans[mod]=S.ans[mod]||{});
    if(b.dataset.type==="mc"){ A[id]=j; $$(`.opt[data-q="${id}"]`).forEach(x=>x.classList.toggle("sel",+x.dataset.j===j)); }
    else { const arr=A[id]=A[id]||[]; const k=arr.indexOf(j); k>=0?arr.splice(k,1):arr.push(j); b.classList.toggle("sel"); }
    save();
  });
  $$("input.txt[data-q]").forEach(inp=>inp.oninput=()=>{ (S.ans[mod]=S.ans[mod]||{})[inp.dataset.q]=inp.value; save(); });
  const btn=$(`[data-check="${mod}"]`);
  if(btn) btn.onclick=()=>{
    const A=S.ans[mod]||{}; let all=true;
    qs.forEach(q=>{
      let ok=false, v=A[q.id];
      if(q.t==="mc") ok = v===q.a;
      else if(q.t==="multi") ok = Array.isArray(v) && v.length===q.a.length && q.a.every(x=>v.includes(x));
      else if(q.t==="num") ok = String(v||"").replace(/\D/g,"")===String(q.a);
      else ok = (Array.isArray(q.a)?q.a:[q.a]).some(x=>norm(v)===norm(x));
      const box=$("#qb-"+q.id); box.classList.remove("ok","bad"); box.classList.add(ok?"ok":"bad");
      $(".fb",box).innerHTML = ok ? (q.ok||"Richtig.") : (v===undefined||v===""||(Array.isArray(v)&&!v.length) ? "Noch keine Antwort." : (q.fb||"Noch nicht richtig – prüft eure Begründung."));
      if(!ok) all=false;
    });
    if(all){ solve(mod); if(onSolved) onSolved(); else render(); }
    else { sndNo(); toast("Noch nicht alles richtig. Nutzt die Hilfekarten, wenn ihr feststeckt."); }
  };
}
function hints(list){ return `<div class="label-arrow">Hilfe</div><div class="help">`+list.map((h,i)=>`<details><summary>💡 Hilfekarte ${i+1}${i===list.length-1&&list.length>1?" (starke Hilfe)":""}</summary><div style="padding:6px 2px">${h}</div></details>`).join("")+`</div>`; }
function sprinter(html){ return `<div class="sprinter"><h4>⚡ Schon fertig?</h4>${html}</div>`; }
function successBox(id){ const b=BEWEISE.find(x=>x.id===id); return S.solved[id] ? `<div class="success"><span class="stamp green">GESICHERT</span><div><b>Beweis-Code für eure anderen Tablets:</b><br><span class="small muted">Auf einem anderen Tablet eures Teams unter „Beweisboard“ eingeben.</span></div><span class="code">${b.code}</span></div>` : ""; }
function taskBox(items){ return `<div class="label-arrow">Aufgaben</div><div class="task"><ol>${items.map(i=>`<li>${i}</li>`).join("")}</ol></div>`; }

/* ---------- Modul-Inhalte ---------- */
const SUS = id=>VERDAECHTIGE.find(v=>v.id===id);
const susOpts = ["Dr. Jana Brandt (A)","Tobias Wendt (B)","Leon Petersen (C)","Mika Hoffmann (D)"];

const Q = {
  zeugen:[
    {id:"z1",t:"mc",q:"Welche Aussage enthält einen Hinweis auf ein <b>erbliches</b> Merkmal des Täters?",o:["Frau Lindner: graue Kapuzenjacke","Schulsanitätsdienst: „Das grüne bitte“ – nimmt das rote Pflaster","Mailbox: Angebot von 20 000 €","Leon Petersen: „Ich war am Buffet“"],a:1,fb:"Kleidung und Aufenthaltsort sind nicht erblich. Welche Person hat sich bei einer Farbe vertan?"},
    {id:"z2",t:"mc",q:"<b>Benennt</b> das Merkmal, auf das die Aussage hinweist.",o:["Albinismus","Rot-Grün-Sehschwäche","Kurzsichtigkeit","Vollständige Farbenblindheit (nur Grautöne)"],a:1,fb:"Er verwechselt genau zwei Farben."},
    {id:"z3",t:"mc",q:"Nach welchem Erbgang wird dieses Merkmal vererbt?",o:["autosomal-dominant","autosomal-rezessiv","X-chromosomal-rezessiv","X-chromosomal-dominant"],a:2,fb:"Das Merkmal tritt bei Männern viel häufiger auf als bei Frauen."},
    {id:"z4",t:"mc",q:"<b>Erklärt</b>, warum Männer häufiger betroffen sind.",o:["Männer haben nur ein X-Chromosom – ein rezessives Allel darauf wird immer ausgeprägt.","Das Y-Chromosom trägt das Allel für die Sehschwäche.","Männer haben mehr Gene für das Farbensehen.","Testosteron schädigt die Zapfen in der Netzhaut."],a:0,fb:"Denkt an die Gonosomen: XX bzw. XY."},
    {id:"z5",t:"mc",q:"<b>Beurteilt</b> die Aussage von Frau Lindner („eher ein Mann“).",o:["Sie beweist, dass der Täter ein Mann ist.","Sie ist ein unsicherer Hinweis, der durch Spuren überprüft werden muss.","Sie ist wertlos und darf nicht beachtet werden."],a:1,fb:"Zeugenaussagen können sich irren – aber sind sie deshalb wertlos?"},
    {id:"z6",t:"mc",q:"Wessen <b>Motiv</b> wird in den Sprachnachrichten am deutlichsten?",o:["Dr. Jana Brandt","Tobias Wendt","Leon Petersen","Mika Hoffmann"],a:2,fb:"Hört euch die gesicherte Mailbox-Nachricht noch einmal an."}
  ],
  seq:[
    {id:"s1",t:"multi",q:"Welche Referenzprobe(n) stimmen im untersuchten Abschnitt <b>vollständig</b> mit der Tatortspur überein?",o:susOpts.filter((_,i)=>i!==2),a:[1],fb:"Vergleicht Base für Base. Rot markierte Positionen sind Unterschiede."},
    {id:"s2",t:"mc",q:"<b>Beurteilt</b> das Ergebnis.",o:["Tobias Wendt ist damit überführt.","Tobias Wendt kann nicht ausgeschlossen werden – ein einzelner kurzer Abschnitt ist als Beweis zu schwach, weitere Untersuchungen sind nötig.","Jana Brandt ist die Täterin, weil nur eine Base abweicht."],a:1,fb:"Viele Menschen können in einem kurzen Abschnitt identisch sein."},
    {id:"s3",t:"mc",q:"Aus welchen Bestandteilen ist ein DNA-Nukleotid aufgebaut?",o:["Phosphat, Desoxyribose, Base","Phosphat, Ribose, Aminosäure","Zucker, Fett, Base","Base, Protein, Phosphat"],a:0},
    {id:"s4",t:"mc",q:"Warum kann man aus <b>einem</b> Strang den Gegenstrang vollständig ableiten?",o:["Weil beide Stränge identisch sind.","Weil die Basenpaarung komplementär ist: A–T und G–C.","Weil die DNA nur aus zwei Basen besteht."],a:1}
  ],
  gel:[
    {id:"g1",t:"mc",q:"Welche Probe zeigt <b>dasselbe</b> Bandenmuster wie die Tatortspur?",o:["Probe A (Brandt)","Probe B (Wendt)","Probe D (Hoffmann)","Keine der Proben"],a:3,fb:"Vergleicht jede einzelne Bande auf gleicher Höhe – alle sechs müssen passen."},
    {id:"g2",t:"mc",q:"<b>Erklärt</b>, warum kurze DNA-Fragmente im Gel weiter wandern.",o:["Sie sind stärker geladen.","Sie werden vom Gelnetz weniger gebremst.","Sie sind schwerer und sinken schneller.","Sie werden vom Minuspol abgestoßen und lange Fragmente nicht."],a:1},
    {id:"g3",t:"mc",q:"<b>Vergleicht</b> mit Labor 1: Was folgt für Tobias Wendt?",o:["Er ist überführt, weil Labor 1 eine Übereinstimmung zeigte.","Er ist entlastet: Mehrere Banden weichen ab – ein übereinstimmender Einzelabschnitt war Zufall.","Man kann nichts sagen, weil sich die Methoden widersprechen."],a:1},
    {id:"g4",t:"mc",q:"Was <b>folgt</b> daraus für die Ermittlung?",o:["Der Täter ist vermutlich eine Person, die keine Probe abgegeben hat.","Die Tatortspur ist verunreinigt und wertlos.","Der Täter war gar nicht am Tatort."],a:0}
  ],
  sani:[
    {id:"b1",t:"multi",q:"Welche Verdächtigen <b>können</b> Blutgruppe AB haben?",o:susOpts,a:[0,2],fb:"Prüft für jede Person: Ist die Blutgruppe bekannt? Wenn nicht: Welche Allele können die Eltern weitergeben?"},
    {id:"b2",t:"mc",q:"<b>Begründet</b> für Mika Hoffmann.",o:["Mutter A und Vater 0 können nur Kinder mit A oder 0 bekommen – kein Elternteil besitzt das Allel B.","Mika kann AB haben, weil A dominant ist.","Mika hat sicher Blutgruppe 0."],a:0},
    {id:"b3",t:"mc",q:"Wie verhalten sich die Allele A und B zueinander?",o:["A ist dominant über B","kodominant – beide werden ausgeprägt","beide sind rezessiv","intermediär – es entsteht eine Mischform"],a:1},
    {id:"b4",t:"mc",q:"Welche Genotypen sind bei Leons Mutter (Blutgruppe A) möglich?",o:["nur AA","AA oder A0","A0 oder 00","AB oder A0"],a:1},
    {id:"b5",t:"mc",q:"In welchem Vorgang werden die beiden Allele eines Elternteils auf verschiedene Keimzellen verteilt?",o:["Mitose","Meiose","Befruchtung","Replikation"],a:1}
  ],
  klasse:[
    {id:"k1",t:"num",q:"<b>Ermittelt</b> die Anzahl der Chromosomen im Karyogramm.",a:46,ph:"Zahl",fb:"Zählt jedes Paar doppelt – nur X und Y einzeln."},
    {id:"k2",t:"mc",q:"Welche Gonosomen liegen vor?",o:["XX","XY","X0","XXY"],a:1},
    {id:"k3",t:"multi",q:"Wer wird durch diesen Befund <b>ausgeschlossen</b>?",o:susOpts,a:[0],fb:"Der Befund verrät das Geschlecht der Person, von der das Haar stammt."},
    {id:"k4",t:"mc",q:"In welcher Mitosephase wurden die Chromosomen fotografiert?",o:["Prophase","Metaphase","Anaphase","Telophase"],a:1,fb:"Die Chromosomen sind maximal verdichtet und liegen in der Äquatorialebene."},
    {id:"k5",t:"mc",q:"Die Chromosomen im Karyogramm sind …",o:["Ein-Chromatid-Chromosomen","Zwei-Chromatid-Chromosomen","bereits halbierte Chromosomen aus der Meiose"],a:1,fb:"Schaut genau hin: Jedes Chromosom hat zwei Hälften, die am Zentromer zusammenhängen."},
    {id:"k6",t:"num",q:"Wie viele Chromosomen hätte eine Spermienzelle dieser Person?",a:23,ph:"Zahl"}
  ],
  obs:[
    {id:"o1",t:"mc",q:"Kann Tobias Wendt rot-grün-sehschwach sein?",o:["Ja – er erbt es von seinem Vater.","Nein – vom Vater erhält er das Y-Chromosom, und seine Mutter ist laut Gentest keine Überträgerin.","Ja, mit 50 % Wahrscheinlichkeit."],a:1,fb:"Welches Gonosom gibt ein Vater an seinen Sohn weiter?"},
    {id:"o2",t:"mc",q:"Leons Mutter ist …",o:["selbst rot-grün-sehschwach.","sicher Überträgerin (Konduktorin), denn sie hat von ihrem betroffenen Vater ein X mit dem Allel erhalten.","sicher keine Überträgerin, da sie nicht betroffen ist."],a:1},
    {id:"o3",t:"mc",q:"Mit welcher Wahrscheinlichkeit ist Leon rot-grün-sehschwach (ohne weitere Infos)?",o:["0 %","25 %","50 %","100 %"],a:2,fb:"Zeichnet ein Kreuzungsschema: Mutter XᴬXᵃ × Vater XᴬY. Betrachtet nur die Söhne."},
    {id:"o4",t:"multi",q:"Wer kommt nach Zeugenaussage <b>und</b> Stammbäumen als rot-grün-sehschwacher Täter infrage?",o:susOpts,a:[2,3],fb:"Denkt auch an die Vernehmungen: Wer gibt selbst eine Rot-Grün-Sehschwäche zu, wer schließt sie aus?"}
  ],
  pult:[
    {id:"p1",t:"mc",q:"<b>Vergleicht</b> das Bandenmuster von Leons Kaffeebecher mit der Tatortspur.",o:["Alle Banden stimmen überein.","Die Hälfte der Banden stimmt überein.","Keine Bande stimmt überein."],a:0},
    {id:"p2",t:"mc",q:"<b>Beurteilt</b> die Beweiskraft.",o:["Gering – zufällig gleiche Muster sind häufig.","Sehr hoch – bei mehreren variablen Genorten ist ein identisches Muster bei zwei Menschen extrem unwahrscheinlich (Ausnahme: eineiige Zwillinge).","Absolut sicher, auch bei eineiigen Zwillingen."],a:1}
  ]
};

/* Poster-Inhalte (für Druck und Digital-Modus) */
function posterContent(id){
  if(id==="sani") return `
    <h3>🩸 Laborbefund: Blutspur an der Glasscherbe</h3>
    <p><b>Ergebnis der Blutgruppenbestimmung:</b> <span style="font-size:1.3em;font-weight:800">Blutgruppe AB</span></p>
    <p class="small">Sani-Einsatzprotokoll, 19:52 Uhr: Schnittwunde Zeigefinger rechts, männlich, ca. 50 Jahre, Pflaster ausgegeben. Name nicht angegeben.</p>
    <table class="std"><tr><th>Blutgruppe (Phänotyp)</th><th>mögliche Genotypen</th></tr>
      <tr><td>A</td><td>AA, A0</td></tr><tr><td>B</td><td>BB, B0</td></tr><tr><td>AB</td><td>AB</td></tr><tr><td>0</td><td>00</td></tr></table>
    <p class="small">Die Allele A und B sind gegenüber 0 dominant; A und B sind <b>kodominant</b> zueinander.</p>
    <table class="std"><tr><th>Verdächtige</th><th>Blutgruppe</th></tr>
      <tr><td>A · Dr. Jana Brandt</td><td>AB (Blutspendeausweis)</td></tr>
      <tr><td>B · Tobias Wendt</td><td>0 (Betriebsarzt)</td></tr>
      <tr><td>C · Leon Petersen</td><td>unbekannt – Mutter A, Vater B</td></tr>
      <tr><td>D · Mika Hoffmann</td><td>unbekannt – Mutter A, Vater 0</td></tr></table>`;
  if(id==="klasse") return `
    <h3>🔬 Befund: Haar mit Haarwurzel vom Tatort</h3>
    <p class="small">Zellen der Haarwurzel wurden im Labor vermehrt. Die Zellteilung wurde in der Phase gestoppt, in der die Chromosomen am stärksten verdichtet sind und in einer Ebene liegen. Anschließend wurden die Chromosomen fotografiert und geordnet:</p>
    <div style="border:1px solid #ccc">${karyogramm()}</div>`;
  if(id==="obs") return `
    <h3>📁 Familienstammbäume: Rot-Grün-Sehschwäche</h3>
    <p class="small">Aus den Ermittlungsakten. Die Angaben stammen aus Befragungen der Familien.</p>
    <div class="two">${stammbaumWendt()}${stammbaumPetersen()}</div>
    ${legendeStammbaum()}`;
  return "";
}

const MODS = {
  briefing:{ic:"📂",t:"Einsatzbesprechung",d:"Sprachnachricht der Kommissarin, Tatortskizze, Verdächtige",always:true},
  zeugen:{ic:"🎙️",t:"Zeugenaussagen",d:"Sprachnachrichten und Vernehmungen auswerten"},
  seq:{ic:"🧬",t:"Labor 1: DNA-Abgleich",d:"Gegenstrang ergänzen, Sequenzen vergleichen"},
  gel:{ic:"⚡",t:"Labor 2: Genetischer Fingerabdruck",d:"Gelelektrophorese durchführen und auswerten"},
  aussen:{ic:"🚶",t:MODE==="digital"?"Asservate vom Fluchtweg":"Außeneinsatz: Fundorte",d:MODE==="digital"?"Spuren aus Saniraum, Klassenraum und Oberstufenbüro":"Drei Fundorte im Schulgebäude – in eurer Reihenfolge"},
  beschluss:{ic:"⚖️",t:"Richterlicher Beschluss",d:"Verdacht begründen, Probe beantragen"},
  pult:{ic:"☕",t:"Asservat 7",d:MODE==="digital"?"Der beschlagnahmte Kaffeebecher":"Liegt am Pult der Lehrkraft – erst mit Beschluss"},
  abschluss:{ic:"🗄️",t:"Abschlussbericht",d:"Beweiskette vorlegen, Fall schließen"},
  board:{ic:"📌",t:"Beweisboard",d:"Codes von anderen Tablets eintragen",always:true},
  glossar:{ic:"📖",t:"Fachbegriffe",d:"Die wichtigsten Begriffe zum Nachschlagen",always:true}
};
if(LABOR) MODS.extraktion={ic:"🍅",t:"Echtes Labor: DNA isolieren",d:"Bonus-Station, falls aufgebaut",always:true};

function modStatus(id){
  if(id==="aussen"){
    const done=["sani","klasse","obs"].filter(x=>S.solved[x]).length;
    if(done===3) return ["done","3/3 gesichert"];
    if(!outsideOpen()) return ["locked",`🔒 erst nach ${routeDelay()} gesichertem Beweis`];
    return ["active",`${done}/3 gesichert`];
  }
  if(id==="beschluss"){ if(S.beschluss&&S.beschluss.ok) return ["done","Beschluss erteilt"]; return solvedCore()>=3?["active","beantragen möglich"]:["locked",`🔒 ab 3 Beweisen (${solvedCore()}/3)`]; }
  if(id==="pult"){ if(S.solved.pult) return ["done","gesichert"]; return S.beschluss&&S.beschluss.ok?["active","freigegeben"]:["locked","🔒 nur mit Beschluss"]; }
  if(id==="abschluss"){ if(S.final) return ["done","Fall gelöst"]; return S.solved.pult?["active","bereit"]:["locked","🔒 nach Asservat 7"]; }
  if(MODS[id].always) return ["active",""];
  return S.solved[id]?["done","✔ gesichert"]:["active","offen"];
}

/* ---------- Ansichten ---------- */
function header(){
  const t=team(); const total=7; const n=BEWEISE.filter(b=>S.solved[b.id]).length;
  return `<div class="topbar"><span class="case">${FALL.akte}</span><span class="chip">${t?t.sym+" Team "+t.n:""}</span><span class="chip">${MODE==="digital"?"💻 Digital-Modus":"🏫 Vor-Ort-Modus"}</span><span class="sp"></span><a class="btn ghost sm" href="#board">Übersicht</a></div>
  <div class="progress" title="${n} von ${total} Beweisen"><div style="width:${n/total*100}%"></div></div>`;
}
function stundenfrage(){ return `<div class="titlebox"><div class="small muted mono">STUNDENFRAGE</div><div class="q">${FALL.stundenfrage}</div></div>`; }

function renderStart(){
  $("#app").innerHTML=`<div class="wrap"><div class="cover"><div class="label">
    <div class="flexrow" style="justify-content:space-between"><span class="mono"><b>${FALL.akte}</b> · Kriminalkommissariat · Spurensicherung</span><span class="stamp">VERTRAULICH</span></div>
    <h1 class="mono" style="font-size:2rem;margin:.4em 0 .2em">${FALL.titel}</h1>
    <p>${FALL.intro}</p>
    <p class="small muted">Wiederholung Genetik Sek I: DNA · Chromosomen · Mitose · Karyogramm · Meiose · Erbgänge · Blutgruppen</p>
    <h3 class="mono">Welches Ermittlungsteam seid ihr?</h3>
    <p class="small">Alle Tablets eines Teams wählen <b>dieselbe</b> Teamnummer. Teilt euch auf: Ein Tablet bleibt im Labor, eines geht mit auf Außeneinsatz.</p>
    <div class="teams">${TEAMS.map(t=>`<button class="teambtn" data-team="${t.n}"><span class="sym">${t.sym}</span>Team ${t.n}</button>`).join("")}</div>
    <p class="small muted">Der Fall ist frei erfunden. Ähnlichkeiten mit echten Personen sind zufällig.</p>
  </div></div></div>`;
  $$(".teambtn").forEach(b=>b.onclick=()=>{ ac(); S.team=+b.dataset.team; S.start=S.start||Date.now(); save(); location.hash="#m/briefing"; render(); });
}

function renderBoard(){
  const order=["briefing","zeugen","seq","gel","aussen","beschluss","pult","abschluss","board","glossar"].concat(LABOR?["extraktion"]:[]);
  $("#app").innerHTML=`<div class="wrap">${header()}
  <div class="sheet tab" data-tab="ERMITTLUNGSAKTE">${stundenfrage()}
    <p class="small">Bearbeitet die Akten in beliebiger Reihenfolge. Jedes Tablet eures Teams kann einen anderen Teil übernehmen. Gesicherte Beweise übertragt ihr mit dem Beweis-Code ins <b>Beweisboard</b> der anderen Tablets.</p>
    ${MODE==="vorort"?`<p class="small"><b>Eure Route:</b> ${route().map((o,i)=>`${i+1}. ${ORTE[o].ic} ${ORTE[o].name}`).join(" → ")} ${routeDelay()>0?`<span class="muted">(Start nach ${routeDelay()} gesichertem Beweis)</span>`:`<span class="muted">(ihr dürft sofort los)</span>`}</p>`:""}
  </div>
  <div class="grid">${order.map(id=>{ const m=MODS[id]; const [st,txt]=modStatus(id);
    return `<button class="card ${st}" data-go="${id}" ${st==="locked"?'aria-disabled="true"':""}><span class="ic">${m.ic}</span><span class="t">${m.t}</span><span class="d">${m.d}</span><span class="st">${txt}</span></button>`;}).join("")}</div></div>`;
  $$("[data-go]").forEach(b=>b.onclick=()=>{ const id=b.dataset.go; if(modStatus(id)[0]==="locked"){ sndNo(); toast(modStatus(id)[1]); return; } location.hash="#m/"+id; });
}

function page(id, inner){
  $("#app").innerHTML=`<div class="wrap">${header()}<a class="btn ghost sm back" href="#board">← zurück zur Übersicht</a>
  <div class="sheet tab" data-tab="${MODS[id].ic} ${MODS[id].t.toUpperCase()}">${inner}</div></div>`;
  bindVoices(document);
  window.scrollTo(0,0);
}

function renderBriefing(){
  page("briefing",`${stundenfrage()}
  <div class="two"><div>
    <h2>Lagebericht</h2><p>${FALL.intro}</p>
    <div class="voicelist">${voiceCard("briefing")}</div>
    <p class="flexrow" style="margin-top:10px"><button class="btn sm" id="snd">🔊 Tonspur Flurmikrofon 19:41 Uhr</button></p>
  </div><div><h2>Tatortskizze</h2><div style="border:1px solid #c9b88f;border-radius:6px;overflow:hidden">${tatortSkizze()}</div></div></div>
  <h2 style="margin-top:18px">Die Verdächtigen</h2>
  <div class="suspects">${VERDAECHTIGE.map(v=>`<div class="suspect"><div class="ph">${portrait(v.farbe)}</div><div class="nm">${v.id} · ${v.name}</div><div class="small muted">${v.alter} Jahre · ${v.rolle}</div><ul>${v.fakten.map(f=>`<li>${f}</li>`).join("")}</ul></div>`).join("")}</div>
  ${taskBox(["<b>Hört</b> die Sprachnachricht der Kommissarin und die Tonspur an.","<b>Stellt</b> eine erste Vermutung <b>auf</b>: Wer ist verdächtig und warum? (mündlich im Team)","<b>Teilt</b> eure Tablets <b>auf</b>: Labor (Labor 1 und 2), Zeugen, Außeneinsatz. Startet danach."])}
  ${sprinter("<b>Nennt</b> drei Arten von Spuren, aus denen man DNA gewinnen kann, und <b>begründet</b>, warum rote Blutkörperchen allein dafür ungeeignet sind.")}`);
  $("#snd").onclick=()=>{ sndAlarm(); setTimeout(sndGlass,1900); };
}

function renderZeugen(){
  page("zeugen",`${taskBox(["<b>Hört</b> alle Sprachnachrichten <b>an</b> (Abschrift bei Bedarf).","<b>Analysiert</b> sie auf Hinweise, die mit Genetik zu tun haben.","<b>Beantwortet</b> die Fragen."])}
  <div class="voicelist">${["lindner","sani","mailbox","brandt","wendt","hoffmann","petersen","parkhaus"].map(voiceCard).join("")}</div>
  <h2 style="margin-top:18px">Auswertung</h2>${qHTML("zeugen",Q.zeugen)}${successBox("zeugen")}
  ${hints(["Achtet darauf, was der Mann im Saniraum <b>sagt</b> und was er <b>tatsächlich nimmt</b>.","Die Gene für die Rot- und Grün-Rezeptoren (Opsine) liegen auf dem X-Chromosom. Ein rezessives Allel wirkt sich bei Männern immer aus, bei Frauen nur, wenn es auf beiden X-Chromosomen vorliegt."])}
  ${sprinter("<b>Erklärt</b> schriftlich, warum ein rot-grün-sehschwacher Vater das Merkmal <b>nie</b> an seinen Sohn, aber immer das Allel an seine Töchter weitergibt. Nutzt ein Kreuzungsschema.")}`);
  bindQ("zeugen",Q.zeugen);
}

function renderSeq(){
  const M=DNA.matrize, n=M.length; const inp=S.seqInput; let cur=Math.min(inp.findIndex(x=>!x)===-1?inp.length:inp.findIndex(x=>!x), n-1); if(inp.length<n&&inp.filter(Boolean).length===inp.length) cur=inp.length;
  const done = !!S.seqOk;
  const compl = {A:"T",T:"A",G:"C",C:"G"};
  const slots = Array.from({length:n},(_,i)=>{ const b=inp[i]; return `<button class="slot ${b?"base b-"+b:""} ${i===cur&&!done?"cur":""}" data-slot="${i}">${b||""}</button>`; }).join("");
  const cmpRow=(name,seq)=>`<div class="cmp"><span class="nm">${name}</span>${[...seq].map((c,i)=>`<span class="c ${c===DNA.tatort[i]?"same":"diff"}">${c}</span>`).join("")}</div>`;
  page("seq",`${taskBox(["<b>Ergänzt</b> zum DNA-Einzelstrang aus der Blutspur den komplementären Gegenstrang (Feld antippen, Base wählen).","<b>Vergleicht</b> die ergänzte Tatort-Sequenz mit den Referenzproben der Verdächtigen.","<b>Beurteilt</b> das Ergebnis."])}
  <div class="voicelist" style="margin-bottom:10px">${voiceCard("labor1")}</div>
  <p class="small">Probe ①: Blut an der Glasscherbe. Leon Petersen hat keine Probe abgegeben.</p>
  <div class="dna">
    <div class="strand"><span class="end"></span>${[...M].map(b=>`<span class="base b-${b}">${b}</span>`).join("")}<span class="end"></span></div>
    <div class="hbonds">${[...M].map(b=>`<span>${b==="G"||b==="C"?"┊┊┊":"┊┊"}</span>`).join("")}</div>
    <div class="strand"><span class="end"></span>${slots}<span class="end"></span></div>
  </div>
  ${done?"":`<div class="keypad">${["A","T","G","C"].map(b=>`<button class="b-${b}" data-key="${b}">${b}</button>`).join("")}<button style="background:#777;width:auto;padding:0 14px;font-size:1rem" data-key="del">⌫</button><button class="btn primary" id="chk" style="width:auto;height:56px">Strang prüfen</button></div>`}
  ${done?`<h2>Sequenzvergleich</h2><div class="dna">${cmpRow("Tatortspur",DNA.tatort)}${DNA.refs.map(r=>cmpRow(SUS(r.id).id+" · "+SUS(r.id).name,r.seq)).join("")}<div class="cmp"><span class="nm">C · Leon Petersen</span><span class="muted small">Probe verweigert</span></div></div>
    ${qHTML("seq",Q.seq)}${successBox("seq")}`:""}
  ${hints(["Basenpaarungsregel: <b>A</b> paart mit <b>T</b>, <b>G</b> paart mit <b>C</b>. Schreibt zu jeder Base oben die passende Partnerbase darunter.","Die ersten fünf Basen des Gegenstrangs lauten: <span class='mono'><b>A T G G C</b></span> …"])}
  ${sprinter("<b>Erläutert</b> den Weg vom Gen zum Merkmal: Wie kann ein veränderter DNA-Abschnitt dazu führen, dass jemand Rot und Grün nicht unterscheiden kann? Verwendet die Begriffe <i>Gen, Protein, Sehfarbstoff (Opsin), Zapfen</i>.")}`);
  if(!done){
    let pos=cur;
    $$("[data-slot]").forEach(b=>b.onclick=()=>{ pos=+b.dataset.slot; $$("[data-slot]").forEach(x=>x.classList.toggle("cur",+x.dataset.slot===pos)); });
    $$("[data-key]").forEach(b=>b.onclick=()=>{
      const k=b.dataset.key;
      if(k==="del"){ S.seqInput[pos]=""; if(pos>0&&!S.seqInput[pos])pos=Math.max(0,pos-1); }
      else { S.seqInput[pos]=k; pos=Math.min(n-1,pos+1); }
      for(let i=0;i<n;i++) if(S.seqInput[i]===undefined) S.seqInput[i]="";
      save(); renderSeqKeep(pos);
    });
    $("#chk").onclick=()=>{
      const wrong=[]; for(let i=0;i<n;i++) if(S.seqInput[i]!==compl[M[i]]) wrong.push(i);
      if(!wrong.length){ S.seqOk=true; save(); sndOk(); toast("Gegenstrang korrekt! Jetzt vergleichen."); render(); }
      else { sndNo(); wrong.forEach(i=>$(`[data-slot="${i}"]`).classList.add("wrong")); toast(`${wrong.length} Position(en) stimmen noch nicht.`); }
    };
  } else bindQ("seq",Q.seq);
}
function renderSeqKeep(pos){ renderSeq(); $$("[data-slot]").forEach(x=>x.classList.toggle("cur",+x.dataset.slot===pos)); // Position merken
  const n=DNA.matrize.length; let p=pos;
  $$("[data-slot]").forEach(b=>b.onclick=()=>{ p=+b.dataset.slot; $$("[data-slot]").forEach(x=>x.classList.toggle("cur",+x.dataset.slot===p)); });
  $$("[data-key]").forEach(b=>b.onclick=()=>{ const k=b.dataset.key; if(k==="del"){ S.seqInput[p]=""; p=Math.max(0,p-1);} else { S.seqInput[p]=k; p=Math.min(n-1,p+1);} save(); renderSeqKeep(p); });
  const el=$(`[data-slot="${pos}"]`); if(el&&el.scrollIntoView) el.scrollIntoView({block:"nearest",inline:"center"});
}

const GEL_SAMPLES = [
  {id:"M",label:"Marker",desc:"Längenstandard (bp)",bands:GEL.marker,marker:true,color:"#9be7ff"},
  {id:"T",label:"Tatort",desc:"Blutspur, Glasscherbe",bands:GEL.tatort,color:"#ffe36e"},
  {id:"A",label:"A",desc:"Dr. Jana Brandt",bands:GEL.A},
  {id:"B",label:"B",desc:"Tobias Wendt",bands:GEL.B},
  {id:"D",label:"D",desc:"Mika Hoffmann",bands:GEL.D},
  {id:"C",label:"C",desc:"Leon Petersen – Probe verweigert",bands:null}
];
let gelAnim=null;
function renderGel(){
  const G=S.gel; const ready=["M","T","A","B","D"].every(x=>G.loaded.includes(x));
  const lanes=G.loaded.map(id=>{const s=GEL_SAMPLES.find(x=>x.id===id); return {label:s.label,bands:s.bands,marker:s.marker,color:s.color};});
  page("gel",`${taskBox(["<b>Ladet</b> den Marker, die Tatortprobe und alle vorhandenen Referenzproben in die Taschen des Gels (Probe antippen).","<b>Entscheidet</b>, wie das Gel gepolt sein muss, und startet die Elektrophorese.","<b>Wertet</b> das Bandenmuster <b>aus</b> und beantwortet die Fragen."])}
  <div class="voicelist" style="margin:8px 0">${voiceCard("labor2")}</div>
  <details class="help" style="margin:6px 0" ${G.ran?"":"open"}><summary class="btn sm">ℹ️ Erklärkarte: Wie funktioniert ein genetischer Fingerabdruck? (eigener Text)</summary><div style="margin-top:8px">${gelErklaerung()}</div></details>
  <div class="gelwrap">
    <div class="samples">${GEL_SAMPLES.map(s=>`<button class="tube ${G.loaded.includes(s.id)?"loaded":""} ${s.bands?"":"no"}" data-sample="${s.id}"><span class="tb"></span><span><b>${s.label}</b><br><span class="small">${s.desc}</span></span></button>`).join("")}</div>
    <div class="gelbox"><div id="gelsvg">${gelSVG(lanes.length?lanes:[{label:"",empty:"noch leer"}], G.ran?1:0, {})}</div>
      <div class="flexrow" style="margin-top:10px"><span class="small">Pluspol (+) muss …</span>
        <button class="btn sm" data-pol="unten" ${!ready||G.ran?"disabled":""}>unten sein</button>
        <button class="btn sm" data-pol="oben" ${!ready||G.ran?"disabled":""}>oben sein (bei den Taschen)</button>
        ${G.loaded.length&&!G.ran?`<button class="btn sm ghost" id="gelreset">Gel leeren</button>`:""}</div>
    </div>
  </div>
  ${G.ran?`<h2 style="margin-top:16px">Auswertung</h2>${qHTML("gel",Q.gel)}${successBox("gel")}`:""}
  ${hints(["Gleiche Höhe = gleiche Fragmentlänge. Für eine Übereinstimmung müssen <b>alle</b> Banden einer Spur auf derselben Höhe liegen wie bei der Tatortprobe.","DNA ist negativ geladen. Gegensätzliche Ladungen ziehen sich an. Lineal oder Finger quer über das Gel legen hilft."])}
  ${sprinter("Eineiige Zwillinge haben dasselbe Bandenmuster. <b>Erklärt</b> das mithilfe der Mitose und <b>erläutert</b>, warum zweieiige Zwillinge sich unterscheiden (Meiose).")}`);
  $$("[data-sample]").forEach(b=>b.onclick=()=>{
    const id=b.dataset.sample; if(G.ran) return;
    if(id==="C"){ sndNo(); toast("Leon Petersen hat die Probe verweigert. Ohne richterlichen Beschluss keine Untersuchung."); return; }
    if(!G.loaded.includes(id)){ G.loaded.push(id); save(); renderGel(); }
  });
  const rs=$("#gelreset"); if(rs) rs.onclick=()=>{ G.loaded=[]; save(); renderGel(); };
  $$("[data-pol]").forEach(b=>b.onclick=()=>runGel(b.dataset.pol==="unten", lanes));
  if(G.ran) bindQ("gel",Q.gel);
}
function runGel(ok, lanes){
  const box=$("#gelsvg"); let t=0; cancelAnimationFrame(gelAnim);
  $$("[data-pol]").forEach(b=>b.disabled=true);
  const step=()=>{ t=Math.min(1,t+0.012); box.innerHTML=gelSVG(lanes,t,{reverse:!ok}); if(t<1) gelAnim=requestAnimationFrame(step); else {
      if(ok){ S.gel.ran=true; save(); sndOk(); toast("Elektrophorese abgeschlossen."); renderGel(); }
      else { sndNo(); toast("Oh nein! Die DNA ist aus den Taschen nach oben herausgelaufen – sie ist negativ geladen. Neu laden!",4200); S.gel.loaded=[]; save(); setTimeout(renderGel,1500); }
  }};
  step();
}

function renderAussen(){
  const blocks=route().map((o,i)=>{
    const O=ORTE[o]; const arr=arrived(o); const isNext = MODE==="vorort" && nextStop()===o && outsideOpen();
    let st = S.solved[o]?"done":(arr?"cur":(isNext?"cur":"locked"));
    let inner="";
    if(MODE==="vorort" && !arr){
      inner = isNext ? `<p><b>Geht jetzt zu zweit</b> zur <b>${esc(O.wo)}</b>. Fotografiert den Aushang <b>vollständig</b> (nicht abnehmen!) und gebt hier den Fundort-Code ein.</p>
        <div class="flexrow"><input class="txt code" id="code-${o}" placeholder="CODE" autocomplete="off" autocapitalize="characters"><button class="btn primary" data-code="${o}">Code prüfen</button></div>`
        : `<p class="small muted">🔒 ${outsideOpen()?"Erst den vorherigen Fundort abschließen.":`Euer Außeneinsatz startet, sobald ihr ${routeDelay()} Beweis(e) gesichert habt. So stehen nicht alle Teams gleichzeitig vor derselben Tür.`}</p>`;
    } else {
      inner = (MODE==="digital"?`<div class="poster-mini"><div class="small mono muted">ASSERVAT-SCAN · ${O.name.toUpperCase()}</div>${posterContent(o)}</div>`:`<p class="small">📸 Nutzt euer Foto vom Aushang. Ihr könnt die Fragen auch zurück im Raum beantworten.</p>`) + `<h3>Auswertung</h3>${qHTML(o,Q[o])}${successBox(o)}`;
    }
    return `<div class="sheet" style="background:#fffaf0;box-shadow:none;border:2px solid ${st==="done"?"var(--green)":st==="cur"?"var(--amber)":"#ccc"}"><div class="flexrow" style="justify-content:space-between"><h2 style="border:none;margin:0">${MODE==="vorort"?(i+1)+". ":""}${O.ic} Fundort ${O.name}</h2><span class="st mono small">${S.solved[o]?"✔ gesichert":MODE==="digital"?"Asservat":arr?"vor Ort gewesen":"offen"}</span></div>${inner}</div>`;
  }).join("");
  page("aussen",`${MODE==="vorort"?taskBox(["Immer nur <b>zwei Personen</b> eures Teams gehen los, der Rest arbeitet im Labor weiter.","Haltet eure <b>Reihenfolge</b> ein – andere Teams sind zu anderen Zeiten an den Fundorten.","Leise im Flur, Aushänge <b>nicht abnehmen</b>, nur fotografieren.","<b>Wertet</b> die Fundstücke <b>aus</b> und beantwortet die Fragen."]):taskBox(["<b>Wertet</b> die drei Asservate vom Fluchtweg des Täters <b>aus</b>.","<b>Beantwortet</b> zu jedem Asservat die Fragen."])}
  ${MODE==="vorort"?`<div class="route">${route().map((o,i)=>`<div class="stop ${S.solved[o]?"done":nextStop()===o&&outsideOpen()?"cur":arrived(o)?"done":"locked"}"><div class="n">STATION ${i+1}</div><b>${ORTE[o].ic} ${ORTE[o].name}</b><div class="small">${esc(ORTE[o].wo)}</div></div>`).join("")}</div>`:""}
  <div class="voicelist" style="margin:8px 0">${voiceCard("hund")}</div>
  ${blocks}
  ${hints(["<b>Blutgruppen:</b> Schreibt für jede unklare Person die möglichen Allele der Eltern auf und kombiniert sie. <b>Karyogramm:</b> Erst die Paare zählen, dann ×2, X und Y einzeln. <b>Stammbaum:</b> Ein Vater gibt seinem Sohn immer das Y-Chromosom.","<b>Blut:</b> Mutter A (AA oder A0) × Vater B (BB oder B0) → AB ist möglich. Mutter A × Vater 0 (00) → nur A oder 0. <b>Stammbaum:</b> Leons Großvater ist betroffen (XᵃY) und gibt sein X an jede Tochter → Leons Mutter ist sicher XᴬXᵃ. Leon bekommt von ihr mit je 50 % Xᴬ oder Xᵃ."])}
  ${sprinter("<b>Beschreibt</b>, wie das Karyogramm einer Person mit Trisomie 21 aussehen würde, und <b>erklärt</b>, wie es durch einen Fehler in der Meiose zu dieser Genommutation kommen kann.")}`);
  $$("[data-code]").forEach(b=>b.onclick=()=>{ const o=b.dataset.code; const v=norm($("#code-"+o).value);
    if(v===norm(ORTE[o].code)){ S.arrived[o]=Date.now(); save(); sndOk(); toast("📍 Fundort bestätigt: "+ORTE[o].name); renderAussen(); }
    else { sndNo(); toast("Falscher Code. Seid ihr am richtigen Fundort?"); } });
  route().forEach(o=>{ if(arrived(o)) bindQ(o,Q[o],()=>renderAussen()); });
}

function renderBeschluss(){
  const B=S.beschluss||{};
  page("beschluss",`<p>Leon Petersen verweigert eine DNA-Probe. Gegen den Willen einer Person darf eine Probe nur untersucht werden, wenn ein Gericht es anordnet. Dafür braucht ihr einen <b>begründeten Tatverdacht</b>.</p>
  ${taskBox(["<b>Wählt</b> die Person, gegen die ihr den Beschluss beantragt.","<b>Begründet</b> den Verdacht mit mindestens <b>zwei</b> genetischen Befunden aus euren Ermittlungen (mind. 3 Sätze).","Wenn der Beschluss erteilt ist: Holt <b>Asservat 7</b>"+(MODE==="vorort"?" am Pult eurer Lehrkraft.":".")])}
  ${B.ok?`<div class="voicelist" style="margin:8px 0">${voiceCard("richterOk")}</div><div class="success"><span class="stamp green">BESCHLUSS ERTEILT</span><div>Die Untersuchung des Kaffeebechers von Leon Petersen ist angeordnet. ${MODE==="vorort"?"Holt das Asservat am <b>Pult</b> und gebt den Code bei „Asservat 7“ ein.":"Öffnet „Asservat 7“."}</div></div><p><b>Eure Begründung:</b><br><i>${esc(B.text)}</i></p>`:`
  <h3>Antrag gegen:</h3><div class="opts" id="who">${VERDAECHTIGE.map(v=>`<button class="opt ${B.who===v.id?"sel":""}" data-who="${v.id}"><span class="box"></span><span>${v.id} · ${v.name}</span></button>`).join("")}</div>
  <h3>Begründung</h3><textarea class="txt" id="why" placeholder="Wir beantragen …, weil …">${esc(B.draft||"")}</textarea>
  <div class="formul" style="margin-top:8px"><b>Formulierungshilfe:</b> „Der Befund … zeigt, dass … Daraus folgt … Zusammen mit … ergibt sich …“</div>
  <p><button class="btn red" id="antrag">⚖️ Beschluss beantragen</button></p><div id="urteil"></div>`}
  ${sprinter("<b>Nehmt Stellung:</b> Sollte die Polizei von allen Menschen in Deutschland einen genetischen Fingerabdruck speichern dürfen? Nennt mindestens ein Argument dafür und eines dagegen.")}`);
  if(B.ok) return;
  let who=B.who||null;
  $$("[data-who]").forEach(b=>b.onclick=()=>{ who=b.dataset.who; $$("[data-who]").forEach(x=>x.classList.toggle("sel",x===b)); });
  $("#why").oninput=e=>{ S.beschluss=Object.assign(S.beschluss||{},{draft:e.target.value,who}); save(); };
  $("#antrag").onclick=()=>{
    const text=$("#why").value.trim(); const u=$("#urteil");
    if(!who){ toast("Wählt zuerst eine Person."); return; }
    if(text.length<90){ sndNo(); u.innerHTML=`<div class="qbox bad"><b>Abgelehnt.</b> Die Begründung ist zu knapp. Das Gericht braucht mindestens zwei Befunde und eine Schlussfolgerung (mind. 3 Sätze).</div>`; return; }
    const reasons={A:"Das Karyogramm der Haarwurzel zeigt die Gonosomen XY – prüft, ob die Spur zu dieser Person passen kann.",B:"Prüft die Blutgruppe dieser Person und das Ergebnis der Gelelektrophorese.",D:"Prüft, welche Blutgruppen bei den Eltern dieser Person überhaupt möglich sind."};
    if(who!=="C"){ sndNo(); S.beschluss={draft:text,who}; save(); u.innerHTML=`<div class="qbox bad"><b>Antrag abgelehnt.</b> Ein Befund spricht gegen diese Person. ${reasons[who]}</div><div class="voicelist">${voiceCard("richterNein")}</div>`; bindVoices(u); speak("richterNein",$(".voice",u)); return; }
    S.beschluss={ok:true,who,text,t:Date.now()}; save(); sndOk(); renderBeschluss(); setTimeout(()=>speak("richterOk",$('.voice[data-key="richterOk"]')),600);
  };
}

function renderPult(){
  const open = MODE==="digital" || S.pultOpen;
  const lanes=[{label:"Marker",bands:GEL.marker,marker:true,color:"#9be7ff"},{label:"Tatort",bands:GEL.tatort,color:"#ffe36e"},{label:"C",bands:GEL.C}];
  page("pult",`<p><b>Asservat 7:</b> Kaffeebecher, den Leon Petersen beim Empfang benutzt hat – sichergestellt mit richterlichem Beschluss. Aus den Mundschleimhautzellen am Becherrand wurde DNA gewonnen.</p>
  ${open?`${taskBox(["<b>Vergleicht</b> das Bandenmuster und die Sequenz mit der Tatortspur.","<b>Beurteilt</b> die Beweiskraft."])}
    <div class="voicelist" style="margin:8px 0">${voiceCard("treffer")}</div>
    <div class="two"><div class="gelbox">${gelSVG(lanes,1)}</div><div>
      <h3>Sequenz aus Labor 1</h3>
      <div class="dna"><div class="cmp"><span class="nm">Tatort</span>${[...DNA.tatort].map(c=>`<span class="c same">${c}</span>`).join("")}</div><div class="cmp"><span class="nm">C · Petersen</span>${[...DNA.leon].map((c,i)=>`<span class="c ${c===DNA.tatort[i]?"same":"diff"}">${c}</span>`).join("")}</div></div>
    </div></div>
    ${qHTML("pult",Q.pult)}${successBox("pult")}`:
  `${taskBox(["Holt das Asservat am <b>Pult</b> eurer Lehrkraft (nur eine Person, Asservat liegen lassen).","Gebt den Code ein, der darauf steht."])}
   <div class="flexrow"><input class="txt code" id="pcode" placeholder="CODE" autocomplete="off" autocapitalize="characters"><button class="btn primary" id="pchk">Code prüfen</button></div>`}
  ${hints(["Legt ein Lineal quer über die Gelbahnen und prüft jede Bande einzeln."])}
  ${sprinter("<b>Erörtert</b>: Die DNA am Tatort beweist, dass Leon <i>am Tatort war</i>. Beweist sie auch, dass er den Herbarbogen <i>gestohlen</i> hat? Welche weiteren Beweise würdet ihr suchen?")}`);
  if(!open) $("#pchk").onclick=()=>{ if(norm($("#pcode").value)===PULT_CODE){ S.pultOpen=true; save(); sndOk(); renderPult(); } else { sndNo(); toast("Falscher Code."); } };
  else bindQ("pult",Q.pult);
}

const FINAL_ST = [
  {id:"klasse",s:"Die Spur stammt von einem Mann (Gonosomen XY)."},
  {id:"sani",s:"Die Person hat Blutgruppe AB – nur Brandt und Petersen sind dafür möglich."},
  {id:"zeugen",s:"Der Täter ist vermutlich rot-grün-sehschwach (X-chromosomal-rezessiv)."},
  {id:"obs",s:"Wendt kann das Merkmal nicht vom Vater geerbt haben, Petersen kann es über seine Mutter haben."},
  {id:"seq",s:"Ein kurzer DNA-Abschnitt passt zu Wendt – das reicht aber nicht als Beweis."},
  {id:"gel",s:"Keine freiwillig abgegebene Probe hat das Bandenmuster der Tatortspur."},
  {id:"pult",s:"Das Bandenmuster vom Kaffeebecher stimmt in allen Banden mit der Tatortspur überein."}
];
function renderAbschluss(){
  const F=S.final;
  const shuffled=[...FINAL_ST].sort((a,b)=>a.s.length%3-b.s.length%3);
  if(F){
    const mins=S.start?Math.round((F.t-S.start)/60000):null;
    page("abschluss",`<div style="text-align:center;padding:10px"><span class="stamp green" style="font-size:2rem">FALL GELÖST</span>
      <h1 style="margin-top:20px">Täter: Leon Petersen</h1><p>Team ${team().n} ${team().sym}${mins?` · Ermittlungsdauer: ${mins} Minuten`:""}</p></div>
      <div class="voicelist" style="margin:8px 0">${voiceCard("finale")}</div>
      ${stundenfrage()}<p><b>Eure Antwort:</b><br><i>${esc(F.antwort)}</i></p><p><b>Eure Stellungnahme zur DNA-Datenbank:</b><br><i>${esc(F.bewertung||"– (im Plenum)")}</i></p>
      <p class="small muted">Haltet euch bereit, eure Beweiskette im Plenum vorzustellen.</p>`);
    return;
  }
  const A=S.ans.abschluss||{};
  page("abschluss",`${stundenfrage()}${taskBox(["<b>Ordnet</b> jedem Beweisstück zu, was es zeigt.","<b>Benennt</b> den Täter.","<b>Beantwortet</b> die Stundenfrage in 2–3 Sätzen.","Wenn noch Zeit ist: <b>Nehmt Stellung</b> zur Frage einer DNA-Datenbank für alle (wird auch im Plenum besprochen)."])}
  <table class="std"><tr><th>Beweisstück</th><th>Was zeigt es?</th></tr>
  ${BEWEISE.map(b=>`<tr><td><b>${b.name}</b></td><td><select class="txt" data-fin="${b.id}"><option value="">– wählen –</option>${shuffled.map(f=>`<option value="${f.id}" ${A[b.id]===f.id?"selected":""}>${f.s}</option>`).join("")}</select></td></tr>`).join("")}</table>
  <h3>Täter</h3><select class="txt" id="taeter" style="max-width:360px"><option value="">– wählen –</option>${VERDAECHTIGE.map(v=>`<option value="${v.id}" ${A.taeter===v.id?"selected":""}>${v.id} · ${v.name}</option>`).join("")}</select>
  <h3>Antwort auf die Stundenfrage</h3><textarea class="txt" id="antwort" placeholder="Genetische Spuren können einen Täter überführen, indem …">${esc(A.antwort||"")}</textarea>
  <h3>Stellungnahme: DNA-Datenbank für alle? <span class="small muted">(freiwillig)</span></h3><textarea class="txt" id="bewertung" placeholder="Einerseits … andererseits … Wir halten … für …, weil …">${esc(A.bewertung||"")}</textarea>
  <div class="formul" style="margin-top:8px"><b>Fachbegriffe, die in eure Antwort gehören:</b> Gonosomen · Allel · kodominant · X-chromosomal-rezessiv · komplementär · Bandenmuster · Genort</div>
  <p><button class="btn red" id="fin">🗄️ Akte schließen</button></p><div id="finfb"></div>`);
  const store=()=>{ const a=(S.ans.abschluss=S.ans.abschluss||{}); $$("[data-fin]").forEach(s=>a[s.dataset.fin]=s.value); a.taeter=$("#taeter").value; a.antwort=$("#antwort").value; a.bewertung=$("#bewertung").value; save(); };
  $$("select,textarea").forEach(e=>e.onchange=e.oninput=store);
  $("#fin").onclick=()=>{ store(); const a=S.ans.abschluss; let wrong=0;
    $$("[data-fin]").forEach(s=>{ const ok=s.value===s.dataset.fin; s.style.borderColor=ok?"var(--green)":"var(--red)"; if(!ok)wrong++; });
    const fb=$("#finfb");
    if(wrong){ sndNo(); fb.innerHTML=`<div class="qbox bad">${wrong} Zuordnung(en) stimmen noch nicht (rot markiert).</div>`; return; }
    if(a.taeter!=="C"){ sndNo(); fb.innerHTML=`<div class="qbox bad">Die Beweiskette passt nicht zu dieser Person.</div>`; return; }
    if((a.antwort||"").trim().length<60){ sndNo(); fb.innerHTML=`<div class="qbox bad">Die Antwort auf die Stundenfrage ist noch zu kurz (2–3 Sätze).</div>`; return; }
    S.final={t:Date.now(),antwort:a.antwort,bewertung:a.bewertung}; save(); sndOk(); setTimeout(sndOk,350); renderAbschluss(); setTimeout(()=>speak("finale",$('.voice[data-key="finale"]')),700);
  };
}

function renderBoardCodes(){
  page("board",`<p>Hier seht ihr, welche Beweise dieses Tablet schon hat. Beweise, die ein anderes Tablet eures Teams gesichert hat, übertragt ihr mit dem Beweis-Code.</p>
  <div class="evlist">${BEWEISE.map(b=>`<div class="ev ${S.solved[b.id]?"done":""}"><span class="nm">${S.solved[b.id]?"✅":"⬜"} ${b.name}</span>${S.solved[b.id]?`<span class="mono"><b>${b.code}</b></span>`:`<input class="txt code" style="max-width:170px;font-size:1rem" data-imp="${b.id}" placeholder="Code"><button class="btn sm" data-impbtn="${b.id}">übertragen</button>`}</div>`).join("")}</div>
  <p class="small muted" style="margin-top:14px">Tablet zurücksetzen (z. B. für eine andere Lerngruppe): <button class="btn sm" id="reset">Alles löschen</button></p>`);
  $$("[data-impbtn]").forEach(b=>b.onclick=()=>{ const id=b.dataset.impbtn; const v=norm($(`[data-imp="${id}"]`).value); const B=BEWEISE.find(x=>x.id===id);
    if(v===norm(B.code)){ S.imported[id]=true; if(ORTE[id]) S.arrived[id]=S.arrived[id]||Date.now(); if(id==="pult") S.pultOpen=true; if(id==="seq"){ S.seqInput=[...DNA.tatort]; S.seqOk=true; } solve(id); renderBoardCodes(); } else { sndNo(); toast("Code passt nicht zu diesem Beweis."); } });
  $("#reset").onclick=()=>{ if(confirm("Wirklich alle Ermittlungsergebnisse auf diesem Tablet löschen?")){ localStorage.removeItem(KEY); S=blank(); location.hash=""; render(); } };
}

function renderGlossar(){
  page("glossar",`<p>Die wichtigsten Fachbegriffe zur Genetik aus Klasse 10 – zum Nachschlagen und für die Klausurvorbereitung.</p><div class="gloss">${GLOSSAR.map(([b,e])=>`<div><b>${b}</b><br>${e}</div>`).join("")}</div>`);
}

function renderExtraktion(){
  page("extraktion",`<p>Bonus-Station: Ihr isoliert echte DNA – so wie die Spurensicherung, nur mit Tomate statt Blut.</p>
  ${taskBox(["Eine halbe Tomate (oder Kiwi) im Gefrierbeutel <b>zerdrücken</b>.","3 Teelöffel Spülmittel-Salz-Lösung (100 ml Wasser, 1 TL Salz, 1 TL Spülmittel) dazugeben, 5 min vorsichtig kneten.","Durch einen Kaffeefilter in ein Reagenzglas filtrieren (ca. 2 cm hoch).","Eiskalten Brennspiritus vorsichtig an der Glaswand <b>überschichten</b> (gleiche Menge). Schutzbrille!","<b>Beobachtet</b> die Grenzschicht 2 min und <b>beschreibt</b>, was ihr seht.","<b>Erklärt</b> die Funktion von Spülmittel und Salz."])}
  ${hints(["Spülmittel löst die Membranen (Lipide) von Zelle und Zellkern. Salz sorgt dafür, dass die DNA-Fäden sich zusammenlagern und ausfallen können.","Die weißen Fäden an der Grenzschicht sind Millionen verklumpter DNA-Moleküle – einzelne Moleküle sind viel zu dünn, um sie zu sehen."])}`);
}

/* ---------- Beamer ---------- */
let timerI=null, timerLeft=50*60, timerRun=false;
function renderBeamer(){
  document.title="Beamer · "+FALL.titel;
  const lp=["DNA & Nukleotide","Chromosomen & Mitose","Karyogramm","Meiose","Erbgänge & Stammbäume","Blutgruppen"];
  $("#app").innerHTML=`<div class="wrap beamer" style="max-width:1300px">
  <div class="flexrow" style="justify-content:space-between"><span class="big"><b>${FALL.akte}</b> · ${FALL.titel}</span><span class="stamp" style="background:#fff">VERTRAULICH</span></div>
  <div class="lernpfad"><span>Lernpfad Wiederholung Genetik Kl. 10:</span>${lp.map(x=>`<span>${x}</span>`).join("")}<span class="now">Heute: alles zusammen im Kriminalfall</span></div>
  <div class="two" style="margin-top:14px">
    <div class="sheet"><h2>Tatort Biologie-Sammlung</h2>${tatortSkizze()}
      <div class="flexrow" style="margin-top:10px"><button class="btn" id="bsnd">🔊 Tonspur 19:41 Uhr</button><span class="voicelist" style="flex:1">${voiceCard("briefing")}</span></div></div>
    <div>
      <div class="sheet"><h2>Stundenfrage</h2><div id="sfq" class="titlebox" style="font-size:1.6rem;font-weight:700;min-height:70px;display:flex;align-items:center">
        <button class="btn" id="sfbtn">aufdecken</button></div></div>
      <div class="sheet"><h2>Ermittlungszeit</h2><div class="timer" id="tm">50:00</div>
        <div class="flexrow" style="justify-content:center"><button class="btn primary" id="tstart">▶ Start / Pause</button><button class="btn" data-tset="45">45 min</button><button class="btn" data-tset="50">50 min</button><button class="btn" data-tset="55">55 min</button></div></div>
    </div>
  </div>
  <div class="sheet"><h2>Regeln für die Ermittlung</h2><ul style="font-size:1.15rem">
    <li>Alle Tablets eines Teams wählen <b>dieselbe Teamnummer</b>. Teilt die Akten auf, Beweis-Codes bringen alles zusammen.</li>
    ${MODE==="vorort"?`<li>Außeneinsatz: <b>nur zu zweit</b>, eure <b>Reihenfolge</b> einhalten, leise im Flur, Aushänge <b>nur fotografieren</b>.</li><li>Asservat 7 am Pult gibt es <b>nur mit richterlichem Beschluss</b> aus der App.</li>`:"<li>Alle Asservate findet ihr digital in der Akte.</li>"}
    <li>Ziel: eine <b>lückenlose Beweiskette</b>. Eine einzelne Spur reicht vor Gericht nicht.</li></ul></div>
  <div class="sheet"><h2>Sicherung</h2><details><summary class="btn">Impulse für die Sicherung einblenden</summary><ol style="font-size:1.15rem">
    <li>Stellt eure Beweiskette vor: Welche Spur schließt wen aus – und mit welchem Fachwissen?</li>
    <li>Warum war Tobias Wendt nach Labor 1 verdächtig, aber nach Labor 2 entlastet?</li>
    <li>Warum kann ein rot-grün-sehschwacher Vater das Merkmal nicht an seinen Sohn vererben?</li>
    <li>Basiskonzepte: Wo habt ihr heute <i>Struktur und Funktion</i>, wo <i>Information und Kommunikation</i> bzw. <i>Individuelle Entwicklung (Vererbung)</i> genutzt?</li>
    <li>Zurück zur Stundenfrage: ${FALL.stundenfrage}</li>
    <li>Bewertung: DNA-Datenbank für alle – ja oder nein? (Positionslinie im Raum)</li></ol></details></div>
  </div>`;
  $$("[data-speak]").forEach(b=>b.onclick=()=>speak(b.dataset.speak,b.closest(".voice")));
  $$("[data-tr]").forEach(b=>b.onclick=()=>{ const t=b.nextElementSibling; t.classList.toggle("hidden"); });
  $("#bsnd").onclick=()=>{ sndAlarm(); setTimeout(sndGlass,1900); };
  $("#sfbtn").onclick=()=>{ $("#sfq").innerHTML=FALL.stundenfrage; };
  const show=()=>{ const m=Math.floor(timerLeft/60), s=timerLeft%60; $("#tm").textContent=`${m}:${String(s).padStart(2,"0")}`; $("#tm").style.color=timerLeft<=300?"#ff8a7a":"#ffe9a8"; };
  $("#tstart").onclick=()=>{ ac(); timerRun=!timerRun; clearInterval(timerI); if(timerRun) timerI=setInterval(()=>{ if(timerLeft>0){timerLeft--; show(); if(timerLeft===300) speak("warn5"); if(timerLeft===0){ sndAlarm(); setTimeout(()=>speak("ende"),1900);} } },1000); };
  $$("[data-tset]").forEach(b=>b.onclick=()=>{ timerLeft=+b.dataset.tset*60; show(); });
  show();
}

/* ---------- Druck ---------- */
function renderDruck(){
  document.title="Aushänge · "+FALL.titel;
  const pg=(o)=>`<div class="page"><div class="tape"></div><div class="pkopf"><span><b>${FALL.akte}</b> · Spurensicherung</span><span>Fundort: ${ORTE[o].name}</span></div>
    <div class="flexrow" style="justify-content:space-between;align-items:flex-start"><div><h1>${ORTE[o].ic} Fundort ${ORTE[o].name}</h1><div class="warn">⚠ Nicht abnehmen – nur fotografieren!</div></div>
    <div style="text-align:center"><div class="small">Fundort-Code</div><div class="codebig">${ORTE[o].code}</div></div></div>
    <div style="margin-top:4mm">${posterContent(o)}</div>
    <p class="small" style="margin-top:4mm">→ Code in der Fallakte unter „Außeneinsatz“ eingeben, Fragen dort beantworten.</p></div>`;
  $("#app").innerHTML=`<div class="noprint wrap" style="color:#fff"><h2 class="mono">Aushänge drucken</h2><p>5 Seiten A4: drei Fundorte, Asservat 7 für das Pult und eine Erklärkarte Gelelektrophorese für die Tische. Druckdialog öffnen, „Hintergrundgrafiken“ aktivieren.${RAUM?"":" Tipp: Mit <span class='mono'>?druck&amp;raum=123</span> erscheint die Raumnummer in der App."}</p><button class="btn" onclick="print()">🖨️ Drucken</button></div>
  ${pg("sani")}${pg("klasse")}${pg("obs")}
  <div class="page"><div class="pkopf"><span><b>${FALL.akte}</b> · Asservatenkammer</span><span>Pult der Lehrkraft</span></div>
    <div style="border:4px solid #111;padding:10mm;text-align:center;margin-bottom:10mm">
      <h1 style="font-size:34pt">☕ ASSERVAT 7</h1><p style="font-size:15pt">Kaffeebecher – benutzt von L. Petersen beim Empfang<br>sichergestellt am Tatabend</p>
      <div class="warn" style="font-size:13pt">Nur mit richterlichem Beschluss öffnen! Auf dem Pult liegen lassen.</div>
      <p class="small">Aufkleber für Umschlag oder Becher</p></div>
    <div style="border-top:2px dashed #111;padding-top:8mm;text-align:center"><p class="small">✂ – – – – – Inneres Kärtchen (in den Umschlag oder unter den Becher) – – – – –</p>
      <p style="font-size:15pt">Labor-Freigabe für Asservat 7</p><div class="codebig" style="font-size:38pt">${PULT_CODE}</div>
      <p>DNA aus Mundschleimhautzellen am Becherrand.<br>Code in der Fallakte unter „Asservat 7“ eingeben.</p></div></div>
  <div class="page"><div class="pkopf"><span><b>${FALL.akte}</b> · Labor</span><span>Erklärkarte (für die Tische)</span></div>
    <h1>⚡ Genetischer Fingerabdruck</h1><p>So funktioniert die Gelelektrophorese – in fünf Schritten.</p>${gelErklaerung()}
    <div class="formul" style="margin-top:6mm"><b>Merke:</b> DNA ist negativ geladen und wandert zum Pluspol. Kurze Fragmente wandern weiter als lange. Ein Bandenmuster aus mehreren Genorten ist für jeden Menschen typisch (Ausnahme: eineiige Zwillinge).</div></div>`;
}

/* ---------- Lehrkraft ---------- */
function renderLehrkraft(){
  if(sessionStorage.getItem("fa-pin")!==PIN){
    $("#app").innerHTML=`<div class="wrap"><div class="sheet" style="max-width:420px;margin:60px auto"><h2>Lehrkraft-Bereich</h2><input class="txt" id="pin" type="password" inputmode="numeric" placeholder="PIN"><p><button class="btn primary" id="pinok">Öffnen</button></p></div></div>`;
    $("#pinok").onclick=()=>{ if($("#pin").value===PIN){ sessionStorage.setItem("fa-pin",PIN); renderLehrkraft(); } else toast("Falsche PIN"); };
    return;
  }
  const base=location.origin+location.pathname;
  const rq=RAUM?"&raum="+encodeURIComponent(RAUM):"";
  const link=(q,t)=>{ const u=base+(q?"?"+q.replace(/^&/,""):""); return `<li><b>${t}:</b> <a href="${u}" target="_blank">${u}</a></li>`; };
  const sol=(id)=>`<ol>${Q[id].map(q=>`<li>${q.q.replace(/<[^>]+>/g,"")} → <b>${q.t==="mc"?q.o[q.a]:q.t==="multi"?q.a.map(i=>q.o[i]).join(", "):q.a}</b></li>`).join("")}</ol>`;
  $("#app").innerHTML=`<div class="wrap"><div class="sheet"><h1>Lehrkraft-Bereich · ${FALL.akte}</h1>
  <h2>Links</h2>
  <p class="flexrow">Raum des Fundorts „Klassenraum“ (optional): <input class="txt" id="raum" style="max-width:140px" value="${esc(RAUM)}" placeholder="z. B. B204"><button class="btn sm" id="raumok">übernehmen</button></p>
  <ul>${link(rq,"Schüler-Link vor Ort (mit Verstecken)")}${link("modus=digital","Schüler-Link digital (ohne Verstecke, z. B. Gruppe nach den Ferien)")}${link("beamer"+rq,"Beamer-Ansicht (Einstieg, Timer, Sicherung)")}${link("druck"+rq,"Aushänge drucken (5 Seiten)")}</ul>
  <p class="small">Zusatz <span class="mono">&amp;labor</span> blendet die Bonus-Station „DNA aus Tomaten isolieren“ ein (nur wenn aufgebaut).</p>
  <h2>Ablauf (80 min)</h2>
  <table class="std"><tr><th>Zeit</th><th>Phase</th><th>Inhalt</th></tr>
  <tr><td>0–8</td><td>Einstieg</td><td>Beamer: Tonspur 19:41 + Sprachnachricht der Kommissarin, Tatortskizze. SuS äußern Vermutungen → Stundenfrage aufdecken.</td></tr>
  <tr><td>8–12</td><td>Organisation</td><td>Teams (4–5 SuS) mit 2–3 Tablets, Teamnummer 1–6 vergeben. Regeln (Beamer). Timer starten.</td></tr>
  <tr><td>12–62</td><td>Ermittlung</td><td>Zeugen, Labor 1 + 2, Außeneinsatz (Teams 1–3 sofort, 4–6 nach dem ersten Beweis), Beschluss → Asservat 7 am Pult → Abschlussbericht.</td></tr>
  <tr><td>62–75</td><td>Sicherung</td><td>Teams stellen Beweiskette vor (Impulse auf dem Beamer), Fachbegriffe, Stundenfrage beantworten.</td></tr>
  <tr><td>75–80</td><td>Bewertung</td><td>Positionslinie: DNA-Datenbank für alle? Kurze Begründungen.</td></tr></table>
  <h2>Gestaffelte Routen (vor Ort)</h2>
  <table class="std"><tr><th>Team</th><th>Reihenfolge</th><th>Start</th></tr>
  ${TEAMS.map(t=>{ const k=(t.n-1)%3; const r=["sani","klasse","obs"]; const rr=r.slice(k).concat(r.slice(0,k)); return `<tr><td>${t.sym} ${t.n}</td><td>${rr.map(o=>ORTE[o].name).join(" → ")}</td><td>${Math.floor((t.n-1)/3)===0?"sofort":"nach "+Math.floor((t.n-1)/3)+" Beweis(en)"}</td></tr>`;}).join("")}</table>
  <p class="small">Die Reihenfolgen sind zyklisch versetzt: Zur selben Zeit startet jedes Team an einem anderen Fundort. Teams 4–6 gehen erst los, wenn sie einen Beweis gesichert haben (ca. 10–15 min später). Der nächste Fundort öffnet erst, wenn der Code des vorherigen eingegeben ist. Nur 2 Personen pro Team sind unterwegs.</p>
  <h2>Verstecken</h2><ul>
  <li>Aushänge (Druckansicht) an die Türen von <b>Saniraum</b>, <b>Klassenraum</b> und <b>Oberstufenbüro</b> kleben. Fundort-Codes: ${Object.values(ORTE).map(o=>`${o.name} <b>${o.code}</b>`).join(", ")}.</li>
  <li><b>Pult:</b> Seite 4 als Umschlag-Aufkleber + Code-Kärtchen; gern mit echtem (leerem) Kaffeebecher. Code <b>${PULT_CODE}</b>. Asservat erst nach erteiltem Beschluss in der App herausgeben (Tablet zeigen lassen).</li>
  <li><b>Gruppe ohne Verstecke:</b> Digital-Link verwenden. Die Aushänge erscheinen dann als „Asservat-Scans“ in der App, Asservat 7 öffnet nach dem Beschluss automatisch.</li></ul>
  <h2>Sprachnachrichten</h2><p class="small">Die Nachrichten liegen als MP3 im Ordner <span class="mono">audio/</span> (erzeugt mit der freien Sprachsynthese Piper, Stimmen „Thorsten“, „Kerstin“, „Eva K“, „Ramona“, „Karlsson“; Telefon- bzw. Raumklang nachbearbeitet). Eigene Aufnahmen (z. B. von Kolleginnen und Kollegen) einfach unter demselben Dateinamen ersetzen: ${Object.keys(AUDIO).map(k=>k+".mp3").join(", ")}. Mit <span class="mono">?stimme=ipad</span> wird stattdessen die Vorlesestimme des Geräts benutzt.</p>
  <h2>Lösungen</h2>
  <p><b>Täter: C · Leon Petersen.</b> Beweiskette: Karyogramm 46,XY → Mann (Brandt raus). Blutgruppe AB → nur Brandt oder Petersen möglich (Wendt 0; Hoffmann: Eltern A × 0). Zeugen: Täter rot-grün-sehschwach (X-chrom.-rezessiv); Stammbaum: Wendt nein (Y vom Vater, Mutter keine Überträgerin), Petersen 50 % (Mutter Konduktorin), Hoffmann ja. Labor 1: kurzer Abschnitt identisch mit Wendt (Fehlvorstellung „ein Treffer = Täter“). Labor 2: keine freiwillige Probe passt, Wendt entlastet. Asservat 7: Petersen in allen Banden identisch.</p>
  <h3>Zeugen</h3>${sol("zeugen")}<h3>Labor 1</h3><p>Gegenstrang: <span class="mono">5'-${DNA.tatort}-3'</span></p>${sol("seq")}<h3>Labor 2</h3><p>Polung: Pluspol unten (DNA negativ).</p>${sol("gel")}
  <h3>Saniraum</h3>${sol("sani")}<h3>Klassenraum</h3>${sol("klasse")}<h3>Oberstufenbüro</h3>${sol("obs")}<h3>Asservat 7</h3>${sol("pult")}
  <h3>Beweis-Codes (Übertragung zwischen Tablets)</h3><p>${BEWEISE.map(b=>`${b.name}: <b>${b.code}</b>`).join(" · ")}</p>
  <h2>Kompetenzen & Basiskonzepte</h2>
  <p class="small">UV 10.4/10.5 (IF 6 Genetik): DNA, Karyogramm, Mitose, Meiose, Gen/Allel, Stammbäume, Blutgruppen. Sachkompetenz (UF1/UF2/UF4), Erkenntnisgewinnung (E5 Auswertung fachtypischer Darstellungen, E6 Modell Gelelektrophorese), Kommunikation (Begründung des Beschlusses, Vorstellung der Beweiskette), Bewertung (Beschluss gegen den Willen, DNA-Datenbank). Basiskonzepte: Struktur und Funktion (Basenpaarung, Chromosomen), Information und Kommunikation (Gen → Protein → Merkmal), Individuelle und evolutive Entwicklung (Vererbung, Meiose). Fehlvorstellungen: „Ein übereinstimmender DNA-Abschnitt beweist die Täterschaft“, „Betroffener Vater → betroffener Sohn“, „Blutgruppe AB ist eine Mischung“.</p>
  </div></div>`;
  $("#raumok").onclick=()=>{ const v=$("#raum").value.trim(); location.search = "lehrkraft"+(v?"&raum="+encodeURIComponent(v):""); };
}

/* ---------- Router ---------- */
function render(){
  stopSpeak();
  if(P.has("lehrkraft")) return renderLehrkraft();
  if(P.has("druck")) return renderDruck();
  if(P.has("beamer")) return renderBeamer();
  if(!S.team) return renderStart();
  const h=location.hash.replace(/^#/,"");
  if(h.startsWith("m/")){
    const id=h.slice(2);
    if(MODS[id] && modStatus(id)[0]!=="locked" || (MODS[id]&&modStatus(id)[0]==="locked"&&false)){
      return ({briefing:renderBriefing,zeugen:renderZeugen,seq:renderSeq,gel:renderGel,aussen:renderAussen,beschluss:renderBeschluss,pult:renderPult,abschluss:renderAbschluss,board:renderBoardCodes,glossar:renderGlossar,extraktion:renderExtraktion}[id])();
    }
  }
  renderBoard();
}
window.addEventListener("hashchange",render);
render();
