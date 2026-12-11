/* ============================================================
   crop.js  -  SEMUA tetapan crop sprite AZULIA di sini
   ------------------------------------------------------------
   Lembaran sprite: setiap bingkai 384 x 512
     Baris 0 : stance (col 0,1)  |  walk (col 2,3)
     Baris 1 : punch (0) | kick (1) | special (2) | win/victory (3)

   Nilai crop (pecahan bingkai, 0 hingga 1):
     l,r,t,b = buang dari kiri / kanan / atas / bawah
               cth  l:.28 = buang 28% bahagian kiri bingkai
     ox,oy   = anjak lukisan dalam piksel bingkai
               (+ox = ke kanan, +oy = ke bawah)

   Setiap watak ada 6 pose sendiri dalam CROP_CH di bawah.
   Ubah nombor pada baris watak + pose yang berkenaan sahaja.
   CROP_ALL = cadangan untuk watak baharu yang belum ada dalam CROP_CH.
   ============================================================ */

const FRAME_W = 384, FRAME_H = 512;

/* Susunan bingkai. every = berapa tick sebelum tukar bingkai (animasi) */
const POSES = {
  stance : { row: 0, cols: [0, 1], every: 16 },
  walk   : { row: 0, cols: [2, 3], every: 8  },
  punch  : { row: 1, cols: [0],    every: 1  },
  kick   : { row: 1, cols: [1],    every: 1  },
  special: { row: 1, cols: [2],    every: 1  },
  win    : { row: 1, cols: [3],    every: 1  }
};

const CROP_Z = { l: 0, r: 0, t: 0, b: 0, ox: 0, oy: 0 };

/* ---- Lalai (hanya digunakan jika watak tiada dalam CROP_CH) ---- */
const CROP_ALL = {
  stance : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
  walk   : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
  punch  : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
  kick   : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
  special: { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
  win    : { l: .28, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
};

/* ---- CROP PER WATAK (nama sama dengan CH[].n dalam HTML) ---- */
const CROP_CH = {

  'HARIMAU': {
    stance : { l: .03,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.01, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .06,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .24, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'ADLI': {
      stance : { l: .03,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.01, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .06,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.20, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'ZAMBRI': {
    stance : { l: .04,   r: -.04, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .08,   r: -.04, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.06, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .10,   r: .07, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.18, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'RANDY': {
    stance : { l: .04,   r: -.04, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: -.001,   r: -.04, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.06, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .10,   r: .07, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: -.02,   r: -.18, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'TOK BAHAR': {
     stance : { l: .03,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.01, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .06,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .15, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'YUSUF': {
     stance : { l: .03,   r: -.04, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .10,   r: 0, t: 0, b: .11, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.02, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .075,   r: -.07, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: .08,   r: -.12, t: -.030, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'SAM': {
     stance : { l: .03,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.08, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .2,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.22, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'BELANG': {
  stance : { l: .03,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: 0,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.01, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .06,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .12, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'ISMAIL': {
     stance : { l: .03,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .04,   r: 0, t: 0, b: .05, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.01, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .06,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .22, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'JALAK HITAM': {
      stance : { l: .03,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .1,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.01, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .06,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'IBRAHIM': {
     stance : { l: .04,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .08,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.01, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .06,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .22, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

 'SOMCHAI': {
     stance : { l: .04,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .08,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.04, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .09,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .22, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

 'RYUUSEI': {
     stance : { l: .08,   r: -.08, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .08,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.08, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .15,   r: -.05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .22, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

 'NORHAKIMI': {
 stance : { l: .11,   r: -.06, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .12,   r: -.06, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.08, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .21,   r: -.04, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.22, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

'JALAK HITAM FINAL ': {
 stance : { l: .5,   r: -.06, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .12,   r: -.06, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.1, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .3,   r: -.08, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: .02,   r: -.22, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  },

  'ASKAR': {
     stance : { l: .03,   r: -.08, t: 0, b: 0, ox: 0, oy: 0 },
    walk   : { l: .15,   r: 0, t: 0, b: 0, ox: 0, oy: 0 },
    punch  : { l: .05,   r: -.01, t: 0, b: 0, ox: 0, oy: 0 },
    kick   : { l: .06,   r: .05, t: 0, b: 0, ox: 0, oy: 0 },
    special: { l: 0,   r: -.12, t: 0, b: 0, ox: 0, oy: 0 },
    win    : { l: .26, r: 0, t: 0, b: 0, ox: 0, oy: 0 }
  }
};

function getCrop(name, pose) {
  return Object.assign({}, CROP_Z, CROP_ALL[pose], (CROP_CH[name] || {})[pose]);
}

/* Tentukan pose semasa berdasarkan keadaan pejuang */
function poseOf(f) {
  if (f.win && f.g && !f.atk && !f.ko) return 'win';
  if (f.atk === ATK.p) return 'punch';
  if (f.atk === ATK.k) return 'kick';
  if (f.atk === ATK.s) return 'special';
  if (Math.abs(f.vxm) > 0) return 'walk';
  return 'stance';
}

/* Lukis sprite pada canvas c, kaki di (x,y) */
function drawSprite(c, S, f, x, y, face, sc = 1) {
  const pose = poseOf(f), P = POSES[pose];
  const col = P.cols[Math.floor(f.t / P.every) % P.cols.length];
  const cc = getCrop(f.c.n, pose);

  const top = S.top ?? 40, foot = S.foot ?? (FRAME_H - 20);
  const hh = (f.c.ht || 62) * sc, k = hh / (foot - top);

  const sx = Math.round(FRAME_W * cc.l), sy = Math.round(FRAME_H * cc.t);
  const sw = FRAME_W - sx - Math.round(FRAME_W * cc.r);
  const sh = FRAME_H - sy - Math.round(FRAME_H * cc.b);
  const w = FRAME_W * k;

  c.save();
  c.translate(Math.round(x), Math.round(y));
  if (face < 0) c.scale(-1, 1);
  if (f.ko) c.rotate(-Math.PI / 2 * 0.9);
  if (f.flash > 0) c.filter = 'brightness(2.5)';

  c.drawImage(
    S,
    col * FRAME_W + sx, P.row * FRAME_H + sy, sw, sh,
    -w / 2 + (sx + cc.ox) * k, 2 * sc - foot * k + (sy + cc.oy) * k,
    sw * k, sh * k
  );
  c.filter = 'none';

  if (f.blk) {
    c.fillStyle = 'rgba(90,215,255,.35)';
    c.fillRect(hh * .3, -hh * .95, 5 * sc, hh * .85);
    c.fillStyle = 'rgba(255,255,255,.6)';
    c.fillRect(hh * .3, -hh * .95, 1.5 * sc, hh * .85);
  }
  c.restore();
}
