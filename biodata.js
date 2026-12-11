/* ===== BIODATA.JS — data watak, watak rahsia, skrin Biodata & reka bentuk menu =====
   Dimuat SEBELUM skrip utama:  <script src="biodata.js"></script>
   Isi BIO untuk tambah umur / tinggi / kisah. Medan kosong tidak dipaparkan. */

const SD = {
  HARIMAU: 'PUAK TARING KELAM',
  ADLI: 'PUAK SILAT WAJA',
  ZAMBRI: 'REBELLION',
  RANDY: 'REBELLION',
  'TOK BAHAR': 'PUAK SILAT WAJA',
  ASKAR: 'REBELLION SPECIAL UNIT',
  YUSUF: 'TAEKWONDO SENTOSA CLUB',
  SAM: 'UNIVERSITI AZULIA CENTRE',
  BELANG: 'PUAK TARING KELAM',
  SOMCHAI: 'THAILAND TOMOI FIGHTER',
  NORHAKIMI: 'MALAYSIAN SILAT FIGHTER',
  RYUUSEI: 'LAST NINJA IN JAPAN',
  ISMAIL: 'REBELLION',
  'JALAK HITAM': 'REBELLION'
};

const ENDS={HARIMAU:'Harimau mempertahankan gelaran juara. Tiada siapa lagi yang berani mencabar cakar apinya.',
 ADLI:'Adli membuktikan ilmu silat Tok Bahar tidak sia-sia. Namanya tersebar sehingga ke seberang Akalem.',
 ZAMBRI:'Zambri berdiri sebagai juara. Naga di dadanya akhirnya tenang.',
 RANDY:'Randy mengalahkan semua yang menghalangnya, dia masih memburu kejuaraan.',
 'TOK BAHAR':'Tok Bahar tersenyum. Sang guru masih belum tertanding walaupun usia semakin lanjut.',
 ASKAR:'Askar Rebellion mengibarkan benderanya. Mungkin naik pangkat mungkin tidak.',
 YUSUF:'Yusuf berdiri sebagai juara.',ISMAIL:'Lagenda masih berbisa',SAM:'Sam berdiri sebagai juara.',BELANG:'Belang berdiri sebagai juara.'};

/* contoh: BIO.ADLI={umur:'17',tinggi:'170 cm',kisah:'...'} */
const BIO={
 SAM:{umur:'18',tinggi:'172 cm',kisah:'merupakan student.'},
 ISMAIL:{umur:'28 / 76',tinggi:'178',kisah:''},
 'JALAK HITAM':{umur:'139',tinggi:'180',kisah:''}
};

const arcN=()=>{try{return +localStorage.getItem('azulia_arc')||0}catch(e){return 0}};
const avail=i=>!CH[i].secret||arcN()>=CH[i].unlock;
let bioI=0;

function refreshLocks(){
 [...$('cards').children].forEach((b,i)=>{const ok=avail(i);b.classList.toggle('lk',!ok);b.querySelector('.nm').textContent=ok?CH[i].n:'???'});
}
function openBio(){
 hideAll();$('bio').classList.remove('off');scene='bio';bioShow(bioI);
}
function bioShow(i){
 bioI=i;const c=CH[i],ok=avail(i),b=BIO[c.n]||{};
 [...$('bt').children].forEach((t,j)=>{t.classList.toggle('sel',j===i);drawPort(t.firstChild.getContext('2d'),CH[j],44,44,true,.7)});
 drawPort($('bc').getContext('2d'),c,160,220,false,3);
 if(!ok){$('bd').innerHTML='<div class="bn">???</div><div class="bw">Watak rahsia. Menang Arcade '+c.unlock+' kali untuk buka ('+Math.min(arcN(),c.unlock)+'/'+c.unlock+').</div>';return}
 const bar=(l,v)=>'<div class="br"><span>'+l+'</span><i><b style="width:'+Math.round(Math.min(1,v)*100)+'%"></b></i></div>';
 const row=(l,v)=>v?'<div class="bw"><u>'+l+'</u>'+v+'</div>':'';
 $('bd').innerHTML='<div class="bn" style="color:'+c.fc+'">'+c.n+'</div><div class="bs">'+c.sn+'</div>'
  +bar('NYAWA',c.hp/120)+bar('LAJU',c.sp/2.3)+bar('KUASA',c.dm/1.3)
  +row('Latar',c.s)+row('Spesial',SD[c.n])+row('Umur',b.umur)+row('Tinggi',b.tinggi)+row('Kisah',b.kisah);
}

function bioInit(){
 const st=document.createElement('style');
 st.textContent=
 '#menu h1{font-size:clamp(28px,9vw,44px);letter-spacing:3px;text-shadow:3px 3px 0 #c0172b,6px 6px 0 #000}'+
 '.mg{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:min(100%,360px)}'+
 '.mg .btn.mode{width:auto;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 6px;font-size:15px;background:#2a2142;color:var(--ink);border:2px solid #5b4a8a;box-shadow:0 4px 0 #000}'+
 '.mg .btn.mode::before{content:attr(data-i);font-size:26px;line-height:1.1}'+
 '.mg .btn.mode small{font-size:10px;opacity:.75}'+
 '.mg .btn.mode:active{transform:translateY(3px);box-shadow:none}'+
 '.mg .btn.mode[data-m=story]{grid-column:span 2;background:var(--hot);color:#14101f;border-color:#fff2b8}'+
 '#bio{background:radial-gradient(#2b1a4a,#14101f);justify-content:flex-start;gap:10px}'+
 '#bio h1{font-size:26px}'+
 '#bt{display:flex;gap:6px;overflow-x:auto;width:min(100%,420px);padding:4px}'+
 '.bt{flex:none;padding:2px;background:#231a3a;border:3px solid #3d2f63;border-radius:8px;cursor:pointer}'+
 '.bt.sel{border-color:var(--hot)}.bt canvas{display:block;width:44px;height:44px;border-radius:5px}'+
 '#bw0{display:flex;gap:12px;align-items:flex-start;width:min(100%,420px);text-align:left}'+
 '#bc{width:min(38%,140px);aspect-ratio:160/220;flex:none}'+
 '#bd{flex:1;min-width:0;font-size:12px;line-height:1.5}'+
 '.bn{font-size:22px;font-weight:700}.bs{color:var(--hot);margin-bottom:6px}'+
 '.br{display:flex;align-items:center;gap:6px;margin:3px 0;font-size:10px}.br span{width:44px}'+
 '.br i{flex:1;height:7px;background:#4a2a2a}.br b{display:block;height:100%;background:var(--hot)}'+
 '.bw{margin-top:6px}.bw u{display:block;text-decoration:none;color:var(--hot);font-size:10px}'+
 '.card.lk{opacity:.5}';
 document.head.appendChild(st);

const m=$('menu'),ic={
  solo:'🥊',
  mp:'👥',
  story:'📖',
  arcade:'🕹️',
  train:'🎯',
  biodata:'📜',
  blueprint:'🧬'
},mg=document.createElement('div');
 mg.className='mg';
 m.querySelectorAll('.mode').forEach(b=>{b.dataset.i=ic[b.dataset.m]||'';mg.appendChild(b)});
 const bb=mg.querySelector('[data-m=biodata]');bb.innerHTML='BIODATA<small>Profil semua watak</small>';bb.onclick=openBio;
 m.insertBefore(mg,$('df'));
 const r=document.createElement('div');r.className='row';r.append($('df'),$('mu'));m.appendChild(r);

 const o=document.createElement('div');o.id='bio';o.className='ov off';
 o.innerHTML='<h1>BIODATA</h1><div id="bt"></div><div id="bw0"><canvas id="bc" width="160" height="220"></canvas><div id="bd"></div></div><button class="btn alt" id="bbk">Kembali</button>';
 document.body.appendChild(o);
 CH.forEach((c,i)=>{const t=document.createElement('button');t.className='bt';t.innerHTML='<canvas width="44" height="44"></canvas>';t.onclick=()=>bioShow(i);$('bt').appendChild(t)});
 $('bbk').onclick=goMenu;

 const hh=hideAll;window.hideAll=()=>{hh();$('bio').classList.add('off')};

 /* watak rahsia: kunci kad, kunci '?', arcade & random */
 const dp=drawPort;
 window.drawPort=(k,c,cw,ch,cover,sc)=>{
  if(c.secret&&!avail(CH.indexOf(c))){k.clearRect(0,0,cw,ch);k.fillStyle='#5b4a8a';k.font='bold '+(ch*.6|0)+'px monospace';k.textAlign='center';k.fillText('?',cw/2,ch*.72);return}
  dp(k,c,cw,ch,cover,sc);
 };
 [...$('cards').children].forEach((b,i)=>{const f=b.onclick;b.onclick=e=>{if(avail(i))f.call(b,e)}});
 $('rnd').onclick=()=>{let e;do e=Math.random()*CH.length|0;while(e===pick||!avail(e));pick2=e;sync();openArena()};
 window.arcadeStart=()=>{mode='arcade';arc.order=CH.map((c,i)=>i).filter(i=>i!==pick&&avail(i)).sort(()=>Math.random()-.5);arc.i=0;arcadeIntro()};
 const ae=arcadeEnd;
 window.arcadeEnd=(w,sk,on)=>{
  const fin=w>0&&arc.i>=arc.order.length-1;
  if(fin){try{localStorage.setItem('azulia_arc',arcN()+1)}catch(e){}}
  ae(w,sk,on);
  if(fin){
   const n=arcN(),u=CH.filter(c=>c.secret&&c.unlock===n).map(c=>c.n);
   refreshLocks();drawSel();
   if(u.length)$('ep').textContent+=' 🔓 Watak rahsia dibuka: '+u.join(', ')+'!';
  }
 };
 refreshLocks();drawSel();
}
document.addEventListener('DOMContentLoaded',bioInit);
