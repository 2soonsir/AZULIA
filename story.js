/* ===== STORY.JS — mod Cerita AZULIA =====
   Dimuat SEBELUM skrip utama. Pemain wajib ADLI.
   Medan bab: tajuk, lawan (nama dalam CH), bg (kunci latar), menang (pusingan menang),
   rig:'lose' (pemain wajib kalah), special, tenaga, lv, hint, pra (teks sebelum), selepas (teks selepas) */
const STORY={
 hero:'ADLI',
 bab:[
  {tajuk:'BAB 1 — SETERU',lawan:'HARIMAU',bg:'gelanggangrahim',menang:1,rig:'lose',special:false,tenaga:0,lv:1.4,
   pra:'Adli tiba di gelanggang keluarga Rahim, tempat beliau belajar seni pertahankan diri daripada guru silat yang dihormati di Kampung Sentosa Baru, iaitu Tok Bahar. Namun secara tiba tiba munculnya seorang pemuda dari puak taring kelam yang bernama Harimau di gelanggan keluarga Rahim.',
   selepas:'Adli tewas di tangan {lawan}. Dia masih belum cukup kuat.'},
  {tajuk:'BAB 2 — TENAGA DALAMAN',lawan:'TOK BAHAR',bg:'gelanggangrahim',menang:1,special:true,tenaga:50,lv:.5,hint:true,
   pra:'Selepas tewas di tangan Harimau, Tok Bahar mula mengajar Adli menggunakan tenaga dalam yang dipelajari dari ayahnya. Tekan SPESIAL apabila bar biru penuh separuh.',
   selepas:'Adli menguasai tenaga dalam. Kini dia boleh melepaskan serangan Spesial.'},
  {tajuk:'BAB 3 — ASKAR REBELLION',lawan:'ASKAR',bg:'pasarsegar',menang:2,special:true,tenaga:0,lv:1,
   pra:'Askar Rebellion mengganas di Pasar Segar. Adli mesti menghentikan mereka.',
   selepas:'Askar Rebellion rebah. Pasar Segar kembali aman.'}
 ],
 tamat:'Adli berdiri sebagai pahlawan Nadi Fighters. (Cerita sebenar menyusul.)'
};

let storyIdx=0,hintDone=false,styTm=0,styTxt='';
const bab=()=>STORY.bab[storyIdx];
const chIdx=n=>CH.findIndex(c=>c.n===n);
const storyBg=()=>bab().bg;
const storyCanSpecial=()=>!!bab().special;

/* ---- Skrin cerita: potret hero vs lawan, kotak dialog menaip ---- */
function ensureSty(){
 if($('sty'))return;
 const s=document.createElement('style');
 s.textContent=
 '#sty{background:linear-gradient(#1a1230,#0d0a16 70%);justify-content:flex-start;gap:10px}'+
 '#stt{font-size:clamp(20px,6.5vw,32px);color:#ffcf4a;text-shadow:3px 3px 0 #c0172b}'+
 '#sr{display:flex;align-items:flex-end;justify-content:center;gap:4px;width:min(100%,400px)}'+
 '#sr canvas{width:min(40%,140px);aspect-ratio:160/220;display:block}'+
 '#sr .pn{font-weight:700;font-size:12px;margin-top:2px}'+
 '#sr .vs{align-self:center}'+
 '#sb{width:min(100%,400px);box-sizing:border-box;min-height:130px;text-align:left;background:rgba(0,0,0,.55);border:3px solid #ffcf4a;border-radius:10px;padding:10px 14px;cursor:pointer}'+
 '#sl{font-size:11px;font-weight:700;color:#ffcf4a;margin-bottom:4px}'+
 '#sx{font-size:14px;line-height:1.6}';
 document.head.appendChild(s);
 const o=document.createElement('div');o.id='sty';o.className='ov off';
 o.innerHTML='<h1 id="stt"></h1><div id="sr"><div><canvas id="sc1" width="160" height="220"></canvas><div class="pn" id="sn1"></div></div><div class="vs">VS</div><div><canvas id="sc2" width="160" height="220"></canvas><div class="pn" id="sn2"></div></div></div><div id="sb"><div id="sl"></div><div id="sx"></div></div><div class="row" id="sbt"></div>';
 document.body.appendChild(o);
 $('sb').onclick=()=>{clearInterval(styTm);$('sx').textContent=styTxt};
 const h=window.hideAll;window.hideAll=()=>{h();$('sty').classList.add('off')};
}
function storyScreen(tj,label,txt,btns){
 ensureSty();hideAll();
 $('stt').textContent=tj;$('sl').textContent=label;
 drawPort($('sc1').getContext('2d'),CH[pick],160,220,false,3);
 drawPort($('sc2').getContext('2d'),CH[oppIdx],160,220,false,3);
 $('sc1').style.transform=VS_FLIP.l?'scaleX(-1)':'';$('sc2').style.transform=VS_FLIP.r?'scaleX(-1)':'';
 $('sn1').textContent=CH[pick].n;$('sn2').textContent=CH[oppIdx].n;
 const b=$('sbt');b.innerHTML='';
 btns.forEach(([t,fn,alt])=>{const x=document.createElement('button');x.className='btn'+(alt?' alt':'');x.textContent=t;x.onclick=fn;b.appendChild(x)});
 clearInterval(styTm);styTxt=txt;let i=0;const e=$('sx');e.textContent='';
 styTm=setInterval(()=>{e.textContent=txt.slice(0,++i);if(i>=txt.length)clearInterval(styTm)},22);
 $('sty').classList.remove('off');
}

function startStory(){mode='story';storyIdx=0;storyIntro()}
function storyIntro(){
 const b=bab();pick=chIdx(STORY.hero);oppIdx=chIdx(b.lawan);
 P1=P2=null;scene='story';
 storyScreen(T(b.tajuk),'KISAH',T(b.pra),[['Lawan!',begin],['Menu utama',goMenu,true]]);
}
/* dipanggil dalam startRound selepas P1/P2 dibuat */
function storyRoundSetup(){
 const b=bab();need=b.menang;P1.en=b.tenaga||0;hintDone=false;
 if(P2.ai)P2.ai.lv=b.lv||1;
}
const storyRig=()=>bab().rig==='lose';
/* pemain kena lebih kuat; lawan tak boleh jatuh bawah 60% HP */
function storyHitMod(a,t,dmg){return storyRig()&&t===P1?Math.round(dmg*1.4):dmg}
function storyClamp(t){if(storyRig()&&t===P2)t.hp=Math.max(t.hp,Math.round(t.mhp*.6))}
/* tapis input: kunci Spesial dimatikan jika belum belajar */
function storyInput(k){
 if(!bab().special)return{...k,s:0};
 if(k.s&&P1.en>=50)hintDone=true;
 return k;
}
function storyDraw(g){
 if(bab().hint&&!hintDone&&P1&&P1.en>=50&&!fin&&bannerT<=0&&(P1.t>>4)%2){
  g.font='bold 9px monospace';g.textAlign='center';g.fillStyle='#ffcf4a';
  g.fillText('TOK BAHAR: Tekan SPESIAL! (L / butang)',160,50);
 }
}
function storyEnd(w,sk,on){
 const b=bab(),last=storyIdx>=STORY.bab.length-1;
 if(w>0||(w<0&&b.rig==='lose')){
  const nxt=last?[['Menu utama',goMenu]]:[['Bab seterusnya',()=>{storyIdx++;storyIntro()}],['Menu utama',goMenu,true]];
  storyScreen(w>0&&last?'TAMAT':T(b.tajuk),w>0?'MENANG':'KALAH',T(b.selepas)+(w>0&&last?' '+T(STORY.tamat):''),nxt);
 }else{
  showPanel(w<0?'KALAH':'SERI',w<0?on+' terlalu kuat'+sk+'. Cuba lagi!':'Kedua-duanya sama kuat'+sk+'.',
   [['Cuba lagi',begin],['Menu utama',goMenu,true]]);
 }
}
