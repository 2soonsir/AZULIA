/* ===== STORY.JS v2 — mod Cerita AZULIA (gaya Tekken / Street Fighter) =====
   Dimuat SEBELUM skrip utama. Pemain wajib ADLI (tukar STORY.hero jika mahu).
   Tidak perlu ubah HTML: semua fungsi yang index.html panggil masih sama
   (startStory, storyBg, storyCanSpecial, storyRoundSetup, storyRig, storyHitMod,
    storyClamp, storyInput, storyDraw, storyEnd).

   CIRI BAHARU
   - Dialog dua hala: potret penutur terang, yang lain malap, nama berwarna, bunyi "tik"
   - Latar dialog ikut latar bab (bg), klik / Enter / Space / J untuk teruskan, butang Langkau
   - Peta cerita + simpan kemajuan (localStorage 'azulia_story')
   - Gred S / A / B / C selepas setiap bab (masa + baki nyawa), gred terbaik disimpan
   - Fasa 2 bos (nyawa pulih separa, AI naik level, dialog tengah pertarungan)
   - Cemuhan lawan pada permulaan bab (taunt)
   - Kesukaran (Mudah/Biasa/Susah) turut mempengaruhi AI mod cerita
   - Kredit penutup bergulung selepas bab terakhir
   - Cutscene animasi (fail cutscene1.html dalam folder yang sama)

   FORMAT BAB
   tajuk, lawan (nama dalam CH), bg (kunci latar), menang (pusingan menang),
   rig:'lose' (pemain wajib kalah), special (boleh guna Spesial), tenaga (tenaga awal),
   lv (tahap AI), hint (papar petunjuk Spesial), par (masa sasaran saat untuk gred),
   taunt (teks lawan semasa mula), fasa2:{bila,pulih,lv,teks},
   cutscene (dimainkan selepas menang, sebelum dialog 'selepas'),
   pra / selepas = senarai dialog:  [ ['PENUTUR','teks'], ... ]
     PENUTUR = nama watak (cth 'ADLI'), 'N' (narator), 'HERO', atau 'LAWAN'.
     Teks boleh guna {lawan} dan {hero}. String biasa = narator.
   Penutur yang bukan hero/lawan bab itu akan muncul sementara di sebelah kanan. */

const STORY={
 hero:'ADLI',
 bab:[
  {tajuk:'BAB 1 BAHAGIAN 1· LATIHAN ADLI',lawan:'TOK BAHAR',bg:'gelanggangrahim',menang:1,special:false,tenaga:0,lv:.3,par:70,
   taunt:'Tumbuk, tendang, tahan, lompat. Tunjuk pada Tok cepat.',
   pra:[
    ['N','Di Nusaraya, seni mempertahankan diri ialah warisan, maruah dan lambang kekuatan setiap puak.'],
    ['N','Di gelanggang keluarga Rahim, Kampung Sentosa Baru, Tok Bahar dari Puak Silat Waja melatih anak muridnya, Adli.'],
    ['TOK BAHAR','Kuat saja tak cukup, Adli. Kau kena tahu bila nak menyerang, bertahan dan mengelak.'],
    ['ADLI','Baik, Tok Bahar!']
   ],
   selepas:[
    ['TOK BAHAR','Bagus. Asas kau dah ada. Tapi ingat, asas baru permulaan.']
   ]},
  {tajuk:'BAB 1 BAHAGIAN 2 · SETERU',lawan:'HARIMAU',bg:'gelanggangrahim',menang:1,rig:'lose',special:false,tenaga:0,lv:1.4,
   taunt:'Mari, budak mentah. Aku bagi kau sepuluh saat.',
   pra:[
    ['N','Selepas latihan, suasana di gelanggang kembali tenang.'],
    ['TOK BAHAR','Tok nak ke Pasar Segar. Ada orang luar berkeliaran di sana. Jaga gelanggang.'],
    ['N','Tidak lama kemudian, seorang pemuda dari Puak Taring Kelam menendang pintu gelanggang.'],
    ['HARIMAU','Aku Harimau. Mana guru silat bernama Bahar?'],
    ['ADLI','Tok Bahar tiada.'],
    ['HARIMAU','Kalau orang tua itu menyorok, biar gelanggangnya yang jawab.'],
    ['ADLI','Sentuh gelanggang ni, kau kena hadapi aku dulu!']
   ],
   selepas:[
    ['N','Adli tewas di tangan {lawan}. Keyakinan sahaja tidak mampu melindungi apa-apa.'],
    ['HARIMAU','Kosong. Suruh gurumu cari aku sebelum purnama. Kalau tidak, gelanggang ni jadi abu.']
   ]},
  {tajuk:'BAB 1 BAHAGIAN 3· TENAGA DALAMAN',lawan:'TOK BAHAR',bg:'gelanggangrahim',menang:1,special:true,tenaga:50,lv:.5,hint:true,par:70,
   pra:[
    ['TOK BAHAR','Adli! Siapa buat semua ni?'],
    ['ADLI','Harimau, dari Taring Kelam. Maaf, Tok. Saya kalah.'],
    ['TOK BAHAR','Jadi Taring Kelam sudah mula bergerak... Kau kalah, tapi kau tak lari.'],
    ['TOK BAHAR','Masanya kau belajar tenaga dalam, yang pernah aku pelajari asasnya dari ayahku.'],
    ['TOK BAHAR','Tarik nafas. Fikirkan apa yang kau nak lindungi. Tekan SPESIAL apabila bar biru penuh separuh.'],
    ['ADLI','Baik, Tok. Saya bersedia.']
   ],
   selepas:[
    ['ADLI','Wow! Ini... Blue Pulse saya?'],
    ['TOK BAHAR','Ya. Tapi ilmu ini bukan untuk bermegah. Ia untuk melindungi.'],
    ['ADLI','Tok, perut saya pun ada tenaga dalam. Dari tadi berbunyi.'],
    ['TOK BAHAR','Pergilah makan di Pasar Segar warung Pak Atan masih buka. Jangan cari masalah.']
   ]},
  {tajuk:'BAB 1 · ASKAR REBELLION',lawan:'ASKAR',cutscene:true,bg:'pasarsegar',menang:5,special:true,tenaga:0,lv:1,par:220,
   pusingan:['Budak ni biar aku settle.','Cuba tangkap aku dulu!','Tumbuklah sampai penat.','Kau dah kacau kerja kami.','Cukup main-mainnya. Aku sendiri turun.'],
   pra:[
    ['N','Pasar Segar huru-hara. Gerai terbalik dan askar Rebellion menutup semua jalan keluar.'],
    ['ASKAR','Ini bukan urusan kau, budak. Beredar!'],
    ['ADLI','Tok suruh jangan cari masalah... tapi masalah yang cari orang pasar ni.']
   ],
   selepas:[
    ['ASKAR','Blue Pulse... Rebellion akan kembali, budak. Dan bukan untuk pasar.'],
    ['N','Pasar Segar selamat, buat masa ini. Tetapi purnama semakin hampir.']
   ]}
 ],
 tamat:'BAB 1 TAMAT. Bersambung...'
};

/* ---------------- keadaan ---------------- */
let storyIdx=0,hintDone=false,styTm=0,fasaDone=false,capT=0,cap=null;
let st={f:0,taken:0,landed:0};
let dlg=null,sAC=null;
const bab=()=>STORY.bab[storyIdx];
const chIdx=n=>CH.findIndex(c=>c.n===n);
const storyBg=()=>bab().bg;
const storyCanSpecial=()=>!!bab().special;
const storyRig=()=>bab().rig==='lose';
const GR={S:4,A:3,B:2,C:1};

/* ---------------- simpan kemajuan ---------------- */
const SKEY='azulia_story_v3';
function sv(){try{const o=JSON.parse(localStorage.getItem(SKEY));return o&&typeof o.p==='number'?o:{p:0,g:[]}}catch(e){return{p:0,g:[]}}}
function ss(o){try{localStorage.setItem(SKEY,JSON.stringify(o))}catch(e){}}

/* ---------------- bunyi tik dialog ---------------- */
function blip(){
 if(typeof mute!=='undefined'&&mute)return;
 try{
  sAC=sAC||new(window.AudioContext||window.webkitAudioContext)();
  if(sAC.state==='suspended')sAC.resume();
  const o=sAC.createOscillator(),gn=sAC.createGain(),t=sAC.currentTime;
  o.type='square';o.frequency.value=330+Math.random()*90;
  gn.gain.setValueAtTime(.025,t);gn.gain.exponentialRampToValueAtTime(.001,t+.05);
  o.connect(gn);gn.connect(sAC.destination);o.start(t);o.stop(t+.05);
 }catch(e){}
}

/* ---------------- UI ---------------- */
function ensureSty(){
 if($('sty'))return;
 const s=document.createElement('style');
 s.textContent=
 '#sty,#smp,#scr{justify-content:flex-start;gap:10px}'+
 '#sty{background:linear-gradient(#1a1230,#0d0a16 70%);background-size:cover}'+
 '#stt,#smt{font-size:clamp(20px,6.5vw,32px);color:#ffcf4a;text-shadow:3px 3px 0 #c0172b;margin:0}'+
 '#sr{display:flex;align-items:flex-end;justify-content:center;gap:4px;width:min(100%,420px)}'+
 '#sr .pt{transition:filter .2s,transform .2s;width:min(40%,140px);text-align:center}'+
 '#sr .pt canvas{width:100%;aspect-ratio:160/220;display:block}'+
 '#sr .pt.dim{filter:brightness(.38) grayscale(.6);transform:scale(.95)}'+
 '#sr .pt.on{transform:scale(1.05) translateY(-4px)}'+
 '#sr .pn{font-weight:700;font-size:12px;margin-top:2px}'+
 '#sr .vs{align-self:center;color:#ffcf4a;font-weight:700}'+
 '#sb{position:relative;width:min(100%,420px);box-sizing:border-box;min-height:120px;text-align:left;background:rgba(0,0,0,.65);border:3px solid #ffcf4a;border-radius:10px;padding:12px 14px 14px;cursor:pointer}'+
 '#sl{display:inline-block;font-size:12px;font-weight:700;color:#14101f;background:#ffcf4a;padding:2px 8px;border-radius:5px;margin-bottom:6px}'+
 '#sx{font-size:14px;line-height:1.6;min-height:68px}'+
 '#sa{position:absolute;right:10px;bottom:4px;color:#ffcf4a;font-size:12px;visibility:hidden;animation:sab .7s steps(2) infinite}'+
 '@keyframes sab{50%{opacity:0}}'+
 '#sg{font-size:13px;line-height:1.6;color:#ffcf4a;min-height:0}'+
 '#sg b{font-size:30px;color:#fff;text-shadow:3px 3px 0 #c0172b;margin-right:8px}'+
 '#ssk{font-size:11px;min-height:0;padding:4px 10px;opacity:.8}'+
 '.nd{display:flex;align-items:center;gap:10px;width:min(100%,380px);box-sizing:border-box;text-align:left;padding:10px 12px;background:#231a3a;border:3px solid #3d2f63;border-radius:10px;color:var(--ink);font:700 14px "Courier New",monospace;cursor:pointer}'+
 '.nd small{display:block;font-weight:400;font-size:10px;opacity:.75}'+
 '.nd .gr{margin-left:auto;font-size:22px;color:#ffcf4a}'+
 '.nd.cur{border-color:#ffcf4a;box-shadow:0 0 12px rgba(255,207,74,.4)}'+
 '.nd.lk{opacity:.45;cursor:default}'+
 '#scl{width:min(100%,380px);display:flex;flex-direction:column;align-items:center;gap:8px}'+
 '#srl{position:relative;flex:1;width:min(100%,420px);overflow:hidden;min-height:260px}'+
 '#sro{position:absolute;left:0;right:0;top:0;text-align:center;line-height:1.9;animation:srl 32s linear forwards}'+
 '#sro h2{color:#ffcf4a;margin:18px 0 4px;font-size:18px}#sro p{margin:0;font-size:13px}#sro .pl{font-size:11px;opacity:.8}'+
 '@keyframes srl{from{transform:translateY(55vh)}to{transform:translateY(-100%)}}';
 document.head.appendChild(s);

 const o=document.createElement('div');o.id='sty';o.className='ov off';
 o.innerHTML='<h1 id="stt"></h1>'+
  '<div id="sr"><div class="pt" id="sp1"><canvas id="sc1" width="160" height="220"></canvas><div class="pn" id="sn1"></div></div>'+
  '<div class="vs">VS</div>'+
  '<div class="pt" id="sp2"><canvas id="sc2" width="160" height="220"></canvas><div class="pn" id="sn2"></div></div></div>'+
  '<div id="sb"><div id="sl"></div><div id="sx"></div><div id="sa">▼</div></div>'+
  '<div id="sg"></div><div class="row" id="sbt"></div>'+
  '<button class="btn alt" id="ssk">Langkau ⏭</button>';
 document.body.appendChild(o);

 const m=document.createElement('div');m.id='smp';m.className='ov off';
 m.innerHTML='<h1 id="smt">PETA CERITA</h1><div id="scl"></div><div class="row" id="smb"></div>';
 document.body.appendChild(m);

 const c=document.createElement('div');c.id='scr';c.className='ov off';
 c.innerHTML='<div id="srl"><div id="sro"></div></div><div class="row" id="scb"></div>';
 document.body.appendChild(c);

 $('sb').onclick=adv;
 $('ssk').onclick=skipAll;
 document.addEventListener('keydown',e=>{
  if(!dlg||dlg.over||$('sty').classList.contains('off'))return;
  if(e.key==='Enter'||e.key===' '||e.key==='j'||e.key==='J'){
   if(e.target&&e.target.tagName==='BUTTON')return;
   e.preventDefault();adv();
  }
 });
 const h=window.hideAll;
 window.hideAll=()=>{h();clearInterval(styTm);['sty','smp','scr'].forEach(k=>$(k).classList.add('off'))};
}

/* ---- dialog ---- */
function norm(l){return typeof l==='string'?{w:'N',t:l}:{w:l[0],t:l[1]}}
function whoIs(w){
 if(!w||w==='N'||w==='NARATOR')return null;
 if(w==='HERO')return STORY.hero;
 if(w==='LAWAN')return bab().lawan;
 return w;
}
function port(id,ci,flip){
 drawPort($(id).getContext('2d'),CH[ci],160,220,false,3);
 $(id).style.transform=flip?'scaleX(-1)':'';
}
/* o: {title,label,lines,btns,bg,extra} */
function dialog(o){
 ensureSty();hideAll();
 const url=(typeof BG!=='undefined'&&BG[o.bg])?BG[o.bg]:'';
 $('sty').style.background='linear-gradient(rgba(13,10,22,.8),rgba(13,10,22,.94))'+(url?',url('+url+') center/cover':'');
 $('stt').textContent=o.title;
 port('sc1',pick,VS_FLIP.l);port('sc2',oppIdx,VS_FLIP.r);
 $('sn1').textContent=CH[pick].n;$('sn2').textContent=CH[oppIdx].n;
 dlg={lines:o.lines.map(norm),i:0,txt:'',done:false,over:false,btns:o.btns,extra:o.extra||'',label:o.label};
 $('sbt').innerHTML='';$('sg').innerHTML='';$('ssk').style.display='';
 showLine(0);
 $('sty').classList.remove('off');
}
function showLine(i){
 clearInterval(styTm);
 dlg.i=i;dlg.done=false;
 const l=dlg.lines[i],w=whoIs(l.w),wi=w?chIdx(w):-1,c=wi>=0?CH[wi]:null;
 const heroSpk=w===STORY.hero,oppSpk=w===bab().lawan;
 /* penutur luar: papar sementara di kanan */
 const rIdx=(c&&!heroSpk&&!oppSpk)?wi:oppIdx;
 port('sc2',rIdx,VS_FLIP.r);$('sn2').textContent=CH[rIdx].n;
 $('sp1').className='pt '+(heroSpk?'on':'dim');
 $('sp2').className='pt '+((oppSpk||(c&&!heroSpk))?'on':'dim');
 $('sl').textContent=c?c.n:(dlg.label||'KISAH');
 $('sl').style.background=c?c.fc:'#ffcf4a';
 $('sb').style.borderColor=c?c.fc:'#ffcf4a';
 $('sa').style.visibility='hidden';
 const txt=T(l.t);dlg.txt=txt;
 let k=0;const e=$('sx');e.textContent='';
 styTm=setInterval(()=>{
  e.textContent=txt.slice(0,++k);
  if(k%2&&txt[k-1]!==' ')blip();
  if(k>=txt.length)finishType();
 },24);
}
function finishType(){
 if(!dlg)return;
 clearInterval(styTm);$('sx').textContent=dlg.txt;dlg.done=true;
 if(dlg.i>=dlg.lines.length-1)showBtns();else $('sa').style.visibility='visible';
}
function adv(){
 if(!dlg||dlg.over)return;
 if(!dlg.done){finishType();return}
 if(dlg.i<dlg.lines.length-1)showLine(dlg.i+1);
}
function skipAll(){
 if(!dlg||dlg.over)return;
 showLine(dlg.lines.length-1);finishType();
}
function showBtns(){
 if(dlg.over)return;
 dlg.over=true;
 $('ssk').style.display='none';$('sa').style.visibility='hidden';
 $('sg').innerHTML=dlg.extra;
 const b=$('sbt');b.innerHTML='';
 dlg.btns.forEach(([t,fn,alt])=>{const x=document.createElement('button');x.className='btn'+(alt?' alt':'');x.textContent=t;x.onclick=fn;b.appendChild(x)});
}

/* ---------------- aliran cerita ---------------- */
function startStory(){
 mode='story';ensureSty();
 if(sv().p>0)openMap();else{storyIdx=0;storyIntro()}
}
function storyIntro(){
 const b=bab();pick=chIdx(STORY.hero);oppIdx=chIdx(b.lawan);
 P1=P2=null;scene='story';
 dialog({title:T(b.tajuk),label:'KISAH',bg:b.bg,lines:b.pra,
  btns:[['Lawan!',begin],['Peta cerita',openMap,true],['Menu utama',goMenu,true]]});
}
/* ---------------- peta Nusaraya (gambar: peta.jpg 1536x1024) ----------------
   x,y = kedudukan pin dalam piksel gambar asal. Ubah jika pin tersasar. */
const LOK={gelanggangrahim:{x:375,y:225,n:'Gelanggang Rahim'},pasarsegar:{x:706,y:320,n:'Pasar Segar'}};
const LALUAN='M375 385 C420 480 560 470 706 450';
function petaSty(){
 if($('pty'))return;
 const s=document.createElement('style');s.id='pty';
 s.textContent=
 '#smp{justify-content:safe center;gap:12px;padding:14px 8px;background:radial-gradient(#173a78,#081226)}'+
 '#pw{position:relative;flex:0 0 auto;width:min(100%,900px,calc((100dvh - 240px)*1.5));min-width:min(100%,340px);aspect-ratio:3/2;border:3px solid #ffcf4a;border-radius:8px;overflow:hidden;animation:pmIn .9s cubic-bezier(.2,.8,.2,1) both}'+
 '#pw img,#pw svg{position:absolute;inset:0;width:100%;height:100%}'+
 '#pw path{fill:none;stroke:#ff2d3f;stroke-width:12;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;animation:lk 1s .8s ease-out forwards}'+
 '.pin{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;padding:0;border:3px solid #fff;border-radius:6px;background:#c0172b;color:#fff;font:700 16px monospace;cursor:pointer;animation:pinIn .4s .9s cubic-bezier(.2,1.8,.4,1) both}'+
 '.pin.kini{width:46px;height:46px;margin:-23px 0 0 -23px;border-color:#ffcf4a;background:url(menu_adli.jpg) 50% 17%/230% no-repeat #2f6fe0;animation:pinIn .4s .9s both,denyut 1.2s 1.3s infinite}'+
 '.pin span{position:absolute;left:50%;top:-17px;transform:translateX(-50%);white-space:nowrap;background:#ff5a2a;font-size:9px;padding:1px 5px}'+
 '#scl .nd{animation:pinIn .4s .5s both}'+
 '@keyframes pmIn{from{transform:scale(1.35) rotate(-3deg);opacity:0}to{transform:none;opacity:1}}'+
 '@keyframes lk{to{stroke-dashoffset:0}}'+
 '@keyframes pinIn{from{translate:0 -30px;opacity:0}to{translate:0 0;opacity:1}}'+
 '@keyframes denyut{0%{box-shadow:0 0 0 0 rgba(255,207,74,.9)}100%{box-shadow:0 0 0 18px rgba(255,207,74,0)}}';
 document.head.appendChild(s);
}
function openMap(){
 mode='story';ensureSty();petaSty();hideAll();dlg=null;scene='story';P1=P2=null;
 const d=sv(),box=$('scl');box.innerHTML='';
 const siap=d.p>=STORY.bab.length,kini=siap?0:d.p;
 const main=()=>{storyIdx=kini;storyIntro()};
 let w=$('pw');if(w)w.remove();
 w=document.createElement('div');w.id='pw';
 w.innerHTML='<img src="peta.jpg" alt="Peta Nusaraya">'+
  '<svg viewBox="0 0 1536 1024">'+(d.p>=3?'<path pathLength="1" d="'+LALUAN+'"/>':'')+'</svg>';
 const kunci=STORY.bab[kini].bg;
 for(const k in LOK){
  /* pin: lokasi semasa, atau lokasi yang sudah dilalui */
  const lalu=STORY.bab.slice(0,d.p).some(b=>b.bg===k);
  if(k!==kunci&&!lalu)continue;
  const l=LOK[k],x=document.createElement('button');
  x.className='pin'+(k===kunci?' kini':'');x.style.left=l.x/15.36+'%';x.style.top=l.y/10.24+'%';
  x.setAttribute('aria-label',l.n);
  if(k===kunci){x.innerHTML='<span>TUJUAN</span>';x.onclick=main}
  else{x.textContent='✓';x.onclick=()=>{storyIdx=STORY.bab.findIndex(b=>b.bg===k);storyIntro()}}
  w.appendChild(x);
 }
 box.before(w);
 const n=document.createElement('button');n.className='nd cur';
 n.innerHTML='⚔️<span>BAB 1 — CABARAN DARI TARING KELAM<small>'+(siap?'Tamat · main semula':'Bahagian '+(d.p+1)+'/'+STORY.bab.length+' · '+LOK[kunci].n)+'</small></span>';
 n.onclick=main;box.appendChild(n);
 const mb=$('smb');mb.innerHTML='';
 [['Mula baharu',()=>{if(confirm('Padam kemajuan cerita dan mula dari Bab 1?')){ss({p:0,g:[]});storyIdx=0;storyIntro()}},true],
  ['Menu utama',goMenu,true]].forEach(([t,fn,alt])=>{const y=document.createElement('button');y.className='btn'+(alt?' alt':'');y.textContent=t;y.onclick=fn;mb.appendChild(y)});
 $('smp').classList.remove('off');
}
/* T() memerlukan lawan semasa; untuk peta, tajuk tidak guna {lawan} jadi ringkaskan */
const T0=s=>String(s).replace(/\{(lawan|hero)\}/g,'');

/* dipanggil dalam startRound selepas P1/P2 dibuat */
function storyRoundSetup(){
 const b=bab();need=b.menang;P1.en=b.tenaga||0;hintDone=false;fasaDone=false;
 if(round===1){st={f:0,taken:0,landed:0}}
 if(P2.ai)P2.ai.lv=(b.lv||1)*(typeof DIFFS!=='undefined'?DIFFS[di][1]:1);
 const tk=b.pusingan?b.pusingan[round-1]:(round===1?b.taunt:'');
 if(tk){cap={w:b.lawan,t:tk};capT=170}else{cap=null;capT=0}
}

/* pemain kena lebih kuat (bab rig); lawan tak boleh jatuh bawah 60% HP */
function storyHitMod(a,t,dmg){
 if(t===P1)st.taken++;else if(t===P2)st.landed++;
 return storyRig()&&t===P1?Math.round(dmg*1.4):dmg;
}
function storyClamp(t){if(storyRig()&&t===P2)t.hp=Math.max(t.hp,Math.round(t.mhp*.6))}

/* tapis input + masa + fasa 2 */
function storyInput(k){
 st.f++;
 const b=bab(),f2=b.fasa2;
 if(f2&&!fasaDone&&P2&&P2.hp>0&&P2.hp<=P2.mhp*(f2.bila||.4)){
  fasaDone=true;
  P2.hp=Math.min(P2.mhp,P2.hp+Math.round(P2.mhp*(f2.pulih||.3)));
  if(P2.ai)P2.ai.lv*=f2.lv||1.25;
  P2.flash=20;
  try{shake=12}catch(e){}
  try{snd('mula')}catch(e){}
  cap={w:b.lawan,t:f2.teks||'Belum tamat!'};capT=170;
 }
 if(!b.special)return{...k,s:0};
 if(k.s&&P1.en>=50)hintDone=true;
 return k;
}

function storyDraw(g){
 const b=bab();
 if(b.hint&&!hintDone&&P1&&P1.en>=50&&!fin&&bannerT<=0&&(P1.t>>4)%2){
  g.font='bold 9px monospace';g.textAlign='center';g.fillStyle='#ffcf4a';
  g.fillText('TOK BAHAR: Tekan SPESIAL! (L / butang)',160,50);
 }
 /* kapsyen dialog dalam pertarungan */
 if(cap&&capT>0&&bannerT<=0&&!fin){
  if(!(typeof paused!=='undefined'&&paused))capT--;
  const wi=chIdx(cap.w),c=CH[wi]||{n:'',fc:'#ffcf4a'},line=c.n+': '+cap.t;
  g.font='bold 8px monospace';
  const w=Math.min(300,g.measureText(line).width+14);
  g.fillStyle='rgba(0,0,0,.72)';g.fillRect(160-w/2,56,w,15);
  g.strokeStyle=c.fc;g.lineWidth=1;g.strokeRect(160-w/2+.5,56.5,w-1,14);
  g.textAlign='center';g.fillStyle=c.fc;g.fillText(line,160,66);
 }
}

/* ---------------- gred ---------------- */
function calcGrade(){
 const b=bab(),sec=st.f/60,par=b.par||75,hp=P1?P1.hp/P1.mhp:0;
 const ts=sec<=par?50:sec>=par*3?0:50*(1-(sec-par)/(par*2));
 const sc=Math.max(0,hp)*50+ts;
 const g=sc>=85?'S':sc>=65?'A':sc>=45?'B':'C';
 const m=Math.floor(sec/60),s=Math.floor(sec%60);
 return{g,hp:Math.round(Math.max(0,hp)*100),time:m+':'+(s<10?'0':'')+s,taken:st.taken,landed:st.landed};
}

/* ---------------- cutscene ---------------- */
function playCutscene(siap){
 ensureSty();hideAll();dlg=null;
 const f=document.createElement('iframe'),x=document.createElement('button');
 f.src='cutscene1.html';
 f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#07060f;z-index:9998';
 x.className='btn alt';x.textContent='Langkau ⏭';
 x.style.cssText='position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:9999';
 let done=false;
 const msg=e=>{if(e.source===f.contentWindow&&e.data==='cutscene-tamat')tamat()};
 const tamat=()=>{
  if(done)return;done=true;
  window.removeEventListener('message',msg);
  f.remove();x.remove();siap();
 };
 window.addEventListener('message',msg);
 x.onclick=tamat;
 f.onload=()=>f.focus();
 document.body.append(f,x);
}

function storyEnd(w,sk,on){
 const b=bab(),last=storyIdx>=STORY.bab.length-1;
 if(w>0||(w<0&&b.rig==='lose')){
  const d=sv();let extra='';
  d.p=Math.max(d.p,Math.min(storyIdx+1,STORY.bab.length));
  if(w>0&&!storyRig()){
   const r=calcGrade();
   if(!d.g[storyIdx]||GR[r.g]>GR[d.g[storyIdx]])d.g[storyIdx]=r.g;
   extra='<b>'+r.g+'</b>GRED · Masa '+r.time+' · Nyawa '+r.hp+'% · Kena '+r.taken+'x';
  }
  ss(d);
  const lines=(b.selepas||[]).map(norm);
  if(w>0&&last&&STORY.tamat)lines.push({w:'N',t:STORY.tamat});
  const btns=(w>0&&last)
   ?[['Kredit',credits],['Peta cerita',openMap,true],['Menu utama',goMenu,true]]
   :[['Teruskan',()=>{storyIdx++;storyIntro()}],['Peta cerita',openMap,true],['Menu utama',goMenu,true]];
  const papar=()=>dialog({title:w>0&&last?'BAB 1 TAMAT':T(b.tajuk),label:w>0?'MENANG':'KALAH',bg:b.bg,lines:lines.map(l=>[l.w,l.t]),btns,extra});
  if(w>0&&b.cutscene)playCutscene(papar);else papar();
 }else{
  showPanel(w<0?'KALAH':'SERI',w<0?on+' terlalu kuat'+sk+'. Cuba lagi!':'Kedua-duanya sama kuat'+sk+'.',
   [['Cuba lagi',begin],['Peta cerita',openMap,true],['Menu utama',goMenu,true]]);
 }
}

/* ---------------- kredit ---------------- */
function credits(){
 ensureSty();hideAll();dlg=null;scene='story';
 const roles=typeof SD!=='undefined'?SD:{};
 let h='<h2>AZULIA</h2><p class="pl">GAGAKZ STUDIO</p><h2>CERITA</h2><p>'+T0(STORY.tamat)+'</p><h2>WATAK</h2>';
 CH.forEach(c=>{if(c.secret)return;h+='<p><b style="color:'+c.fc+'">'+c.n+'</b></p>'+(roles[c.n]?'<p class="pl">'+String(roles[c.n]).trim()+'</p>':'')});
 h+='<h2>TERIMA KASIH KERANA BERMAIN</h2><p>&nbsp;</p>';
 const o=$('sro');o.innerHTML=h;
 o.style.animation='none';void o.offsetWidth;o.style.animation='';
 const cb=$('scb');cb.innerHTML='';
 const x=document.createElement('button');x.className='btn';x.textContent='Menu utama';x.onclick=goMenu;cb.appendChild(x);
 $('scr').classList.remove('off');
}

