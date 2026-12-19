/* SVG-Grafiken und Geräusche (alles selbst erzeugt) */
const NS = "http://www.w3.org/2000/svg";

function portrait(color, w=64){
  return `<svg viewBox="0 0 64 64" width="${w}" height="${w}" aria-hidden="true">
    <rect width="64" height="64" fill="#d8d2c4"/>
    <circle cx="32" cy="25" r="12" fill="${color}" opacity=".85"/>
    <path d="M10 64 C12 44 52 44 54 64Z" fill="${color}" opacity=".85"/>
    <text x="32" y="30" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">?</text>
  </svg>`;
}

function tatortSkizze(){
  return `<svg viewBox="0 0 640 330" role="img" aria-label="Tatortskizze Biologie-Sammlung">
  <rect x="0" y="0" width="640" height="330" fill="#fffdf6"/>
  <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#e9e2cf" stroke-width="1"/></pattern></defs>
  <rect x="0" y="0" width="640" height="330" fill="url(#grid)"/>
  <rect x="20" y="20" width="360" height="280" fill="none" stroke="#333" stroke-width="5"/>
  <text x="34" y="44" font-size="15" font-weight="700" fill="#333">Biologie-Sammlung</text>
  <rect x="60" y="70" width="80" height="200" fill="#e8e1d0" stroke="#555"/><text x="100" y="175" font-size="12" text-anchor="middle" fill="#555" transform="rotate(-90 100 175)">Schrank: Präparate</text>
  <rect x="200" y="110" width="110" height="70" fill="#dff1fb" stroke="#1f5fa8" stroke-width="3"/>
  <text x="255" y="100" font-size="13" text-anchor="middle" fill="#1f5fa8" font-weight="700">Vitrine (leer)</text>
  <path d="M215 120 L245 160 L230 130 L275 170 L260 125 L300 165" stroke="#1f5fa8" stroke-width="1.5" fill="none"/>
  <g fill="#9fd4f0" stroke="#1f5fa8"><path d="M240 200 l12 -6 l-3 12z"/><path d="M270 214 l10 4 l-8 6z"/><path d="M222 220 l7 -9 l5 10z"/></g>
  <g fill="#b3261e"><circle cx="262" cy="232" r="5"/><circle cx="290" cy="250" r="4"/><circle cx="318" cy="268" r="4"/><circle cx="345" cy="280" r="3"/></g>
  <text x="236" y="262" font-size="11" fill="#b3261e" font-weight="700">① Blut an Scherbe</text>
  <path d="M312 140 q14 -20 26 -4 q10 14 22 -4 q8 -10 14 0" stroke="#3b2a1a" stroke-width="2" fill="none"/><circle cx="374" cy="136" r="2.5" fill="#3b2a1a"/>
  <text x="372" y="160" font-size="11" fill="#3b2a1a" font-weight="700" text-anchor="end">② langes Haar</text>
  <path d="M160 215 q6 -8 14 -2" stroke="#3b2a1a" stroke-width="2" fill="none"/>
  <text x="150" y="236" font-size="11" fill="#3b2a1a" font-weight="700">③ kurzes Haar</text>
  <g transform="translate(200 186)" stroke="#6b4e2e" fill="none" stroke-width="1"><ellipse rx="9" ry="12"/><ellipse rx="6" ry="9"/><ellipse rx="3" ry="5"/></g>
  <text x="150" y="200" font-size="11" fill="#6b4e2e" font-weight="700">④ Fingerabdruck</text>
  <rect x="372" y="250" width="16" height="44" fill="#fffdf6"/><path d="M380 250 a40 40 0 0 1 40 40" stroke="#333" fill="none" stroke-dasharray="4 3"/>
  <text x="340" y="318" font-size="12" fill="#333">Tür</text>
  <rect x="400" y="20" width="220" height="290" fill="#f1ede3" stroke="#999"/>
  <text x="510" y="44" font-size="14" text-anchor="middle" font-weight="700" fill="#555">Flur</text>
  <path d="M390 272 C450 272 470 200 480 150" stroke="#b3261e" stroke-width="3" fill="none" stroke-dasharray="8 6" marker-end="url(#ar)"/>
  <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b3261e"/></marker></defs>
  <g font-size="13" font-weight="700">
    <rect x="440" y="70" width="160" height="26" rx="6" fill="#fff" stroke="#b3261e"/><text x="520" y="88" text-anchor="middle" fill="#b3261e">🩹 Fundort Saniraum</text>
    <rect x="440" y="104" width="160" height="26" rx="6" fill="#fff" stroke="#b3261e"/><text x="520" y="122" text-anchor="middle" fill="#b3261e">🚪 Fundort Klassenraum</text>
    <rect x="440" y="138" width="160" height="26" rx="6" fill="#fff" stroke="#b3261e"/><text x="520" y="156" text-anchor="middle" fill="#b3261e">🗂️ Fundort OS-Büro</text>
  </g>
  <text x="500" y="230" font-size="12" fill="#b3261e" text-anchor="middle">Fluchtweg des Täters</text>
  <text x="500" y="246" font-size="12" fill="#b3261e" text-anchor="middle">(laut Spürhund)</text>
  </svg>`;
}

/* Karyogramm 46,XY – Metaphase-Chromosomen (Zwei-Chromatid) */
const KARYO_LEN = [249,243,198,191,182,171,159,146,141,135,135,133,114,107,102,90,83,80,59,64,47,51];
const KARYO_CEN = [.48,.39,.46,.27,.27,.36,.38,.31,.33,.30,.40,.27,.15,.15,.15,.40,.30,.30,.46,.45,.30,.32];
function rng(seed){let s=seed%2147483647; if(s<=0)s+=2147483646; return ()=> (s=s*16807%2147483647)/2147483647;}
let CPN=0;
function chromosome(x,y,lenMb,cen,seed,scale){
  const cid="cp"+(++CPN);
  const h=lenMb*scale, w=7, gap=1.5, cy=y+h*cen, r=rng(seed);
  let bands="";
  let pos=3; while(pos<h-4){ const bh=2+r()*5; if(r()>.45 && Math.abs(y+pos-cy)>4) bands+=`<rect x="${x}" y="${y+pos}" width="${2*w+gap}" height="${bh}" fill="#3d3d3d" opacity="${.45+r()*.45}"/>`; pos+=bh+2+r()*6; }
  const arm=(xx)=>`<rect x="${xx}" y="${y}" width="${w}" height="${cy-y-1.5}" rx="3.5" fill="#d9d4ca" stroke="#555" stroke-width=".8"/><rect x="${xx}" y="${cy+1.5}" width="${w}" height="${y+h-cy-1.5}" rx="3.5" fill="#d9d4ca" stroke="#555" stroke-width=".8"/>`;
  return `<g>${arm(x)}${arm(x+w+gap)}<clipPath id="${cid}"><rect x="${x}" y="${y}" width="${2*w+gap}" height="${h}" rx="3.5"/></clipPath><g clip-path="url(#${cid})">${bands}</g><ellipse cx="${x+w+gap/2}" cy="${cy}" rx="${w+1}" ry="2.2" fill="#555"/></g>`;
}
function karyogramm(sex="XY"){
  const rows=[[1,2,3,4,5],[6,7,8,9,10,11,12],[13,14,15,16,17,18],[19,20,21,22,"X","Y"]];
  const scale=.5, W=760; let out="", y=20;
  rows.forEach((row,ri)=>{
    const maxLen=Math.max(...row.map(c=>c==="X"?156:c==="Y"?57:KARYO_LEN[c-1]));
    const colW=W/row.length;
    row.forEach((c0,ci)=>{ let c=c0;
      const cx=ci*colW+colW/2;
      if(c==="Y" && sex==="XX") c="X";
      if(c==="X"||c==="Y"){
        const len=c==="X"?156:57, cen=c==="X"?.40:.30, yy=y+maxLen*scale-len*scale;
        const xx = c==="X"? cx-8: cx-8;
        out+=chromosome(xx,yy,len,cen,900+(c0==="X"?1:2)+(sex==="XX"?10:0),scale);
        out+=`<text x="${cx}" y="${y+maxLen*scale+16}" text-anchor="middle" font-size="13" font-weight="700">${c}</text>`;
      } else {
        const len=KARYO_LEN[c-1], cen=KARYO_CEN[c-1], yy=y+maxLen*scale-len*scale;
        out+=chromosome(cx-19,yy,len,cen,c*7+1,scale)+chromosome(cx+3,yy,len,cen,c*7+1,scale);
        out+=`<text x="${cx}" y="${y+maxLen*scale+16}" text-anchor="middle" font-size="13" font-weight="700">${c}</text>`;
      }
    });
    y+=maxLen*scale+40;
  });
  return `<svg viewBox="0 0 ${W} ${y}" role="img" aria-label="Karyogramm"><rect width="${W}" height="${y}" fill="#fff"/>${out}</svg>`;
}

/* Stammbäume Rot-Grün-Sehschwäche */
function pedNode(n){
  const s=34, x=n.x, y=n.y; let shape;
  const fill = n.aff===true ? "#222" : "#fff";
  if(n.sex==="m") shape=`<rect x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" fill="${fill}" stroke="#222" stroke-width="2.5"/>`;
  else shape=`<circle cx="${x}" cy="${y}" r="${s/2}" fill="${fill}" stroke="#222" stroke-width="2.5"/>`;
  if(n.aff==="?") shape+=`<text x="${x}" y="${y+8}" text-anchor="middle" font-size="22" font-weight="800" fill="#b3261e">?</text>`;
  if(n.label) shape+=`<text x="${x}" y="${y+s/2+16}" text-anchor="middle" font-size="12.5">${n.label}</text>`;
  if(n.label2) shape+=`<text x="${x}" y="${y+s/2+30}" text-anchor="middle" font-size="11" fill="#555">${n.label2}</text>`;
  return shape;
}
function pedigree(title, nodes, couples, kids, h=330){
  let lines="";
  couples.forEach(([a,b])=>{const A=nodes[a],B=nodes[b]; lines+=`<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#222" stroke-width="2.5"/>`;});
  kids.forEach(([a,b,children])=>{
    const A=nodes[a],B=nodes[b], mx=(A.x+B.x)/2, my=A.y, cy=nodes[children[0]].y-40;
    lines+=`<line x1="${mx}" y1="${my}" x2="${mx}" y2="${cy}" stroke="#222" stroke-width="2.5"/>`;
    const xs=children.map(c=>nodes[c].x); const x1=Math.min(...xs,mx), x2=Math.max(...xs,mx);
    lines+=`<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="#222" stroke-width="2.5"/>`;
    children.forEach(c=>{lines+=`<line x1="${nodes[c].x}" y1="${cy}" x2="${nodes[c].x}" y2="${nodes[c].y-17}" stroke="#222" stroke-width="2.5"/>`;});
  });
  const gens=`<g font-size="14" font-weight="700" fill="#888"><text x="8" y="66">I</text><text x="8" y="176">II</text><text x="8" y="286">III</text></g>`;
  return `<svg viewBox="0 0 420 ${h}" role="img" aria-label="${title}"><rect width="420" height="${h}" fill="#fff"/><text x="210" y="20" text-anchor="middle" font-weight="700" font-size="15">${title}</text>${gens}${lines}${Object.values(nodes).map(pedNode).join("")}</svg>`;
}
function stammbaumWendt(){
  const N={
    gv:{x:220,y:60,sex:"m",aff:false,label:"Großvater"},
    gm:{x:320,y:60,sex:"f",aff:false,label:"Großmutter"},
    va:{x:120,y:170,sex:"m",aff:true,label:"Vater"},
    mu:{x:270,y:170,sex:"f",aff:false,label:"Mutter",label2:"(Gentest: keine Überträgerin)"},
    sw:{x:150,y:280,sex:"f",aff:false,label:"Schwester"},
    to:{x:250,y:280,sex:"m",aff:"?",label:"Tobias"}
  };
  return pedigree("Familie Wendt",N,[["gv","gm"],["va","mu"]],[["gv","gm",["mu"]],["va","mu",["sw","to"]]]);
}
function stammbaumPetersen(){
  const N={
    gv:{x:250,y:60,sex:"m",aff:true,label:"Großvater"},
    gm:{x:350,y:60,sex:"f",aff:false,label:"Großmutter"},
    va:{x:120,y:170,sex:"m",aff:false,label:"Vater"},
    mu:{x:300,y:170,sex:"f",aff:false,label:"Mutter"},
    br:{x:110,y:280,sex:"m",aff:true,label:"Bruder"},
    le:{x:210,y:280,sex:"m",aff:"?",label:"Leon"},
    sw:{x:310,y:280,sex:"f",aff:false,label:"Schwester"}
  };
  return pedigree("Familie Petersen",N,[["gv","gm"],["va","mu"]],[["gv","gm",["mu"]],["va","mu",["br","le","sw"]]]);
}
function stammbaumHoffmann(){
  const N={
    gv:{x:220,y:60,sex:"m",aff:true,label:"Großvater"},
    gm:{x:320,y:60,sex:"f",aff:false,label:"Großmutter"},
    va:{x:110,y:170,sex:"m",aff:false,label:"Vater"},
    mu:{x:270,y:170,sex:"f",aff:true,label:"Mutter"},
    mi:{x:150,y:280,sex:"m",aff:"?",label:"Mika"},
    sw:{x:250,y:280,sex:"f",aff:false,label:"Schwester"}
  };
  return pedigree("Familie Hoffmann",N,[["gv","gm"],["va","mu"]],[["gv","gm",["mu"]],["va","mu",["mi","sw"]]]);
}
function legendeStammbaum(){
  return `<div class="small flexrow" style="gap:16px">
  <span><svg width="18" height="18"><rect x="1" y="1" width="16" height="16" fill="#fff" stroke="#222" stroke-width="2"/></svg> Mann</span>
  <span><svg width="18" height="18"><circle cx="9" cy="9" r="8" fill="#fff" stroke="#222" stroke-width="2"/></svg> Frau</span>
  <span><svg width="18" height="18"><rect x="1" y="1" width="16" height="16" fill="#222"/></svg> rot-grün-sehschwach</span>
  <span><b style="color:#b3261e">?</b> unbekannt</span></div>`;
}

/* Gel */
function gelY(bp, top, H){ const a=Math.log(520), b=Math.log(90); return top + (a-Math.log(bp))/(a-b)*H; }
function gelSVG(lanes, t=1, opts={}){
  // lanes: [{label, bands:[bp], color}] ; t: 0..1 Laufstrecke ; opts.reverse: falsche Polung
  const W=Math.max(360, 70*lanes.length+110), top=46, H=300, wellY=36, laneW=50;
  let out=`<rect x="0" y="0" width="${W}" height="${top+H+40}" rx="10" fill="#2b3340"/>`;
  out+=`<rect x="20" y="${wellY-12}" width="${W-40}" height="${H+40}" rx="6" fill="#9fb4c8" opacity=".25"/>`;
  out+=`<text x="${W-26}" y="${wellY-16}" font-size="15" font-weight="800" fill="${opts.reverse?'#ff7a6e':'#8fb3ff'}" text-anchor="end">${opts.reverse?'+':'–'} Pol</text>`;
  out+=`<text x="${W-26}" y="${top+H+34}" font-size="15" font-weight="800" fill="${opts.reverse?'#8fb3ff':'#ff7a6e'}" text-anchor="end">${opts.reverse?'–':'+'} Pol</text>`;
  lanes.forEach((ln,i)=>{
    const cx=50+i*70;
    out+=`<rect x="${cx-laneW/2}" y="${wellY-6}" width="${laneW}" height="8" rx="2" fill="#11161d"/>`;
    out+=`<text x="${cx}" y="${wellY-14}" text-anchor="middle" font-size="12" fill="#e7edf4" font-weight="700">${ln.label}</text>`;
    if(ln.empty){ out+=`<text x="${cx}" y="${top+H/2}" text-anchor="middle" font-size="11" fill="#c9d3de" transform="rotate(-90 ${cx} ${top+H/2})">${ln.empty}</text>`; return; }
    (ln.bands||[]).forEach(bp=>{
      let y=gelY(bp,top,H);
      if(opts.reverse){ y = wellY - (y-wellY)*t*0.25 - 4; }
      else y = wellY + (y-wellY)*t;
      out+=`<rect x="${cx-laneW/2+3}" y="${y-3}" width="${laneW-6}" height="6" rx="2" fill="${ln.color||'#ffe36e'}" opacity="${opts.reverse?Math.max(0,1-t):0.95}" filter="url(#glow)"/>`;
      if(ln.marker && t===1) out+=`<text x="${cx-laneW/2-4}" y="${y+4}" font-size="9.5" fill="#c9d3de" text-anchor="end">${bp}</text>`;
    });
  });
  return `<svg viewBox="0 0 ${W} ${top+H+42}" role="img" aria-label="Elektrophorese-Gel"><defs><filter id="glow"><feGaussianBlur stdDeviation="1.2"/></filter></defs>${out}</svg>`;
}

/* Geräusche */
let AC=null;
function ac(){ if(!AC){ try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){} } if(AC&&AC.state==="suspended")AC.resume(); return AC; }
function noiseBuf(ctx,dur){ const b=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate); const d=b.getChannelData(0); for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1; return b; }
function sndStatic(dur=.45){ const c=ac(); if(!c)return; const s=c.createBufferSource(); s.buffer=noiseBuf(c,dur); const f=c.createBiquadFilter(); f.type="bandpass"; f.frequency.value=1800; f.Q.value=.7; const g=c.createGain(); g.gain.setValueAtTime(.18,c.currentTime); g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur); s.connect(f).connect(g).connect(c.destination); s.start(); const o=c.createOscillator(); o.frequency.value=1200; const g2=c.createGain(); g2.gain.setValueAtTime(.08,c.currentTime+dur*.8); g2.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur+.12); o.connect(g2).connect(c.destination); o.start(c.currentTime+dur*.8); o.stop(c.currentTime+dur+.15); }
function sndGlass(){ const c=ac(); if(!c)return; const t0=c.currentTime;
  const s=c.createBufferSource(); s.buffer=noiseBuf(c,1.2); const hp=c.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=2500; const g=c.createGain(); g.gain.setValueAtTime(.5,t0); g.gain.exponentialRampToValueAtTime(.001,t0+1.1); s.connect(hp).connect(g).connect(c.destination); s.start(t0);
  for(let i=0;i<14;i++){ const o=c.createOscillator(); o.type="sine"; o.frequency.value=3000+Math.random()*5000; const gg=c.createGain(); const t=t0+.05+Math.random()*1.0; gg.gain.setValueAtTime(0,t); gg.gain.linearRampToValueAtTime(.06,t+.005); gg.gain.exponentialRampToValueAtTime(.0005,t+.25); o.connect(gg).connect(c.destination); o.start(t); o.stop(t+.3); }
  const th=c.createOscillator(); th.frequency.setValueAtTime(120,t0); th.frequency.exponentialRampToValueAtTime(40,t0+.2); const tg=c.createGain(); tg.gain.setValueAtTime(.5,t0); tg.gain.exponentialRampToValueAtTime(.001,t0+.25); th.connect(tg).connect(c.destination); th.start(t0); th.stop(t0+.3);
  // Schritte
  for(let i=0;i<6;i++){ const t=t0+1.4+i*.32; const o=c.createOscillator(); o.frequency.setValueAtTime(90,t); o.frequency.exponentialRampToValueAtTime(45,t+.08); const gg=c.createGain(); gg.gain.setValueAtTime(.35*(1-i/7),t); gg.gain.exponentialRampToValueAtTime(.001,t+.1); o.connect(gg).connect(c.destination); o.start(t); o.stop(t+.12); }
}
function sndAlarm(){ const c=ac(); if(!c)return; const t0=c.currentTime; for(let i=0;i<6;i++){ const o=c.createOscillator(); o.type="square"; o.frequency.value=i%2?620:880; const g=c.createGain(); g.gain.setValueAtTime(.06,t0+i*.3); g.gain.setValueAtTime(0,t0+i*.3+.28); o.connect(g).connect(c.destination); o.start(t0+i*.3); o.stop(t0+i*.3+.3);} }
function sndOk(){ const c=ac(); if(!c)return; const t0=c.currentTime; [523,659,784].forEach((f,i)=>{const o=c.createOscillator(); o.frequency.value=f; const g=c.createGain(); g.gain.setValueAtTime(.12,t0+i*.1); g.gain.exponentialRampToValueAtTime(.001,t0+i*.1+.3); o.connect(g).connect(c.destination); o.start(t0+i*.1); o.stop(t0+i*.1+.32);}); }
function sndNo(){ const c=ac(); if(!c)return; const t0=c.currentTime; const o=c.createOscillator(); o.type="sawtooth"; o.frequency.setValueAtTime(220,t0); o.frequency.exponentialRampToValueAtTime(110,t0+.3); const g=c.createGain(); g.gain.setValueAtTime(.08,t0); g.gain.exponentialRampToValueAtTime(.001,t0+.35); o.connect(g).connect(c.destination); o.start(); o.stop(t0+.36); }

/* Erklärkarte Gelelektrophorese (eigener Text) */
function gelErklaerung(){
  const rep=(n,c)=>Array.from({length:n},(_,i)=>`<rect x="${30+i*16}" y="${c}" width="14" height="12" rx="2" fill="#e0a526"/>`).join("");
  const s1=`<svg viewBox="0 0 220 90"><text x="4" y="18" font-size="11" font-weight="700">Person 1</text><rect x="10" y="24" width="20" height="12" fill="#888"/>${rep(3,24)}<rect x="78" y="24" width="20" height="12" fill="#888"/><text x="110" y="34" font-size="10">kurz</text>
    <text x="4" y="58" font-size="11" font-weight="700">Person 2</text><rect x="10" y="64" width="20" height="12" fill="#888"/>${rep(7,64)}<rect x="142" y="64" width="20" height="12" fill="#888"/><text x="170" y="74" font-size="10">lang</text></svg>`;
  const s2=`<svg viewBox="0 0 220 90"><rect x="10" y="10" width="200" height="74" rx="6" fill="#9fb4c8" opacity=".5"/>${[0,1,2,3].map(i=>`<rect x="${28+i*48}" y="16" width="30" height="8" fill="#223"/>`).join("")}<path d="M43 2 v10" stroke="#2f6fbf" stroke-width="3"/><path d="M37 0 h12" stroke="#2f6fbf" stroke-width="3"/><text x="110" y="60" font-size="11" text-anchor="middle">Proben in die Taschen</text></svg>`;
  const s3=`<svg viewBox="0 -8 220 106"><rect x="40" y="10" width="140" height="70" rx="6" fill="#9fb4c8" opacity=".5"/><text x="110" y="9" font-size="16" font-weight="800" text-anchor="middle" fill="#1f5fa8">– Pol</text><text x="110" y="92" font-size="16" font-weight="800" text-anchor="middle" fill="#b3261e">+ Pol</text>
    <circle cx="80" cy="30" r="9" fill="#e0a526"/><text x="80" y="35" font-size="13" text-anchor="middle" font-weight="800">–</text><path d="M80 42 v22" stroke="#b3261e" stroke-width="3" marker-end="url(#ar2)"/><defs><marker id="ar2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b3261e"/></marker></defs><text x="100" y="52" font-size="10">DNA ist negativ</text><text x="100" y="64" font-size="10">→ wandert zum Pluspol</text></svg>`;
  const s4=`<svg viewBox="0 0 220 90"><g stroke="#9a8" stroke-width="1.2">${Array.from({length:12},(_,i)=>`<line x1="${10+i*18}" y1="5" x2="${i*18-20}" y2="85"/><line x1="${10+i*18}" y1="5" x2="${i*18+40}" y2="85"/>`).join("")}</g>
    <rect x="30" y="20" width="16" height="6" rx="2" fill="#2f8f4e"/><text x="54" y="26" font-size="10" font-weight="700">kurz → weit</text><rect x="120" y="62" width="60" height="6" rx="2" fill="#b3261e"/><text x="120" y="80" font-size="10" font-weight="700">lang → bleibt hängen</text></svg>`;
  const s5=`<svg viewBox="0 0 220 90"><rect x="10" y="4" width="200" height="82" rx="6" fill="#2b3340"/>${["Tatort","X","Y"].map((l,i)=>`<text x="${50+i*60}" y="16" font-size="10" fill="#fff" text-anchor="middle">${l}</text>`).join("")}
    ${[[30,50,72],[30,50,72],[38,50,64]].map((b,i)=>b.map(y=>`<rect x="${32+i*60}" y="${y}" width="36" height="5" rx="2" fill="#ffe36e"/>`).join("")).join("")}<line x1="14" y1="32" x2="206" y2="32" stroke="#fff" stroke-dasharray="3 3" opacity=".6"/></svg>`;
  const step=(n,t,svg,txt)=>`<div style="background:#fff;border:1.5px solid #c9b88f;border-radius:12px;padding:10px"><div style="font-weight:800;font-family:var(--mono)">${n} · ${t}</div>${svg}<div class="small">${txt}</div></div>`;
  return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
    ${step(1,"Variable DNA-Abschnitte",s1,"An bestimmten Stellen im Erbgut wiederholt sich eine kurze Basenfolge. <b>Wie oft</b>, ist bei jedem Menschen anders. Darum sind diese Abschnitte unterschiedlich <b>lang</b>.")}
    ${step(2,"Vervielfältigen & auftragen",s2,"Die Abschnitte werden im Labor millionenfach kopiert. Jede Probe kommt in eine eigene <b>Tasche</b> eines Gels (eine Art fester Wackelpudding).")}
    ${step(3,"Strom an",s3,"Die Phosphatgruppen machen DNA <b>negativ geladen</b>. Im elektrischen Feld wandert sie deshalb zum <b>Pluspol</b>.")}
    ${step(4,"Das Gel als Sieb",s4,"Das Gel ist ein feines Netz. <b>Kurze</b> Stücke schlüpfen schnell hindurch und wandern weit, <b>lange</b> bleiben öfter hängen – wie kleine und große Tiere im dichten Gebüsch.")}
    ${step(5,"Muster vergleichen",s5,"Jede Bande ist eine Stückchenlänge. Gleiche Höhe = gleiche Länge. Nur wenn <b>alle</b> Banden übereinstimmen, stammt die DNA vermutlich von derselben Person. (Hier passt X, Y nicht.)")}
  </div>`;
}

/* Fingerabdrücke (stilisiert): Schleifenmuster mit markierten Merkmalen */
function fingerprint(label, feats, seed=1){
  let paths="";
  // Kern: ineinanderliegende Schleifen (nach unten offen)
  for(let i=0;i<11;i++){ const w=5+i*6.5, cx=86, top=62;
    paths+=`<path d="M${cx-w} 240 L${cx-w} ${top+w} A${w} ${w} 0 0 1 ${cx+w} ${top+w} L${cx+w} 240" stroke="#333" stroke-width="2.4" fill="none"/>`; }
  // äußere Bögen
  for(let i=0;i<6;i++){ const y=22+i*7; paths+=`<path d="M0 ${y+60} C30 ${y-14}, 140 ${y-14}, 175 ${y+60}" stroke="#333" stroke-width="2.4" fill="none"/>`; }
  const fs=feats.map((f,i)=>`<circle cx="${f.x}" cy="${f.y}" r="9" fill="rgba(255,255,255,.55)" stroke="#d62828" stroke-width="3"/><text x="${f.x}" y="${f.y+4.5}" text-anchor="middle" font-size="12" font-weight="800" fill="#d62828">${i+1}</text>`).join("");
  return `<svg viewBox="0 0 170 230" role="img" aria-label="Fingerabdruck ${label}"><defs><clipPath id="fp${label}"><ellipse cx="85" cy="118" rx="72" ry="100"/></clipPath></defs><rect width="170" height="230" fill="#fff"/><g clip-path="url(#fp${label})">${paths}</g><ellipse cx="85" cy="118" rx="72" ry="100" fill="none" stroke="#bbb"/>${fs}</svg>
  <div class="small" style="text-align:left">${feats.map((f,i)=>`<b style="color:#d62828">${i+1}</b> ${f.t} (${f.pos})`).join("<br>")}</div>`;
}
const FP_LEON=[{x:54,y:100,t:"Gabelung",pos:"links oben"},{x:118,y:150,t:"Linienende",pos:"rechts Mitte"},{x:73,y:188,t:"Insel",pos:"links unten"}];
const FP_LARS=[{x:114,y:96,t:"Gabelung",pos:"rechts oben"},{x:60,y:146,t:"Insel",pos:"links Mitte"},{x:105,y:190,t:"Linienende",pos:"rechts unten"}];
