import * as T from 'three';

/* ============================================================
   郑文佳 · 作品集 3D 藏品工厂（差异化实体形态）
   约定：+Y 向上，+Z 为正面，单位与文件夹一致（夹宽 3.4）
   ============================================================ */

const mat = (color, metalness = 0, roughness = 0.55) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });

function mesh(p, geo, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, m); o.position.set(x, y, z); p.add(o); return o;
}
function rr(w, h, r) {
  const s = new T.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return s;
}
function slab(p, w, h, d, r, m, x = 0, y = 0, z = 0) {
  const g = new T.ExtrudeGeometry(rr(w, h, r), { depth: d, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 3, curveSegments: 16 });
  g.translate(0, 0, -d / 2); return mesh(p, g, m, x, y, z);
}
function tex(draw, w = 720, h = 980) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  draw(c.getContext('2d'), w, h, () => { t.needsUpdate = true; });
  return t;
}
function loadImg(url, done) { const im = new Image(); im.onload = () => done(im); im.onerror = () => done(null); im.src = url; }
function cover(c, im, x, y, w, h, r = 0) {
  if (!im) { c.fillStyle = '#ECEAE3'; c.fillRect(x, y, w, h); return; }
  c.save(); if (r) { c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); }
  const ir = im.width / im.height, br = w / h;
  let sw = im.width, sh = im.height, sx = 0, sy = 0;
  if (ir > br) { sw = im.height * br; sx = (im.width - sw) / 2; }
  else { sh = im.width / br; sy = (im.height - sh) / 2; }
  c.drawImage(im, sx, sy, sw, sh, x, y, w, h); c.restore();
}
function wrap(c, text, maxW) {
  const out = []; let line = '';
  for (const ch of text) { if (c.measureText(line + ch).width > maxW && line) { out.push(line); line = ch; } else line += ch; }
  if (line) out.push(line); return out;
}
function para(c, text, x, y, maxW, lh, max = 99) {
  const ls = wrap(c, text, maxW).slice(0, max); ls.forEach((l, i) => c.fillText(l, x, y + i * lh)); return y + ls.length * lh;
}
const IMG = (n) => './refs/' + n;

/* ==================== 1. 实习经历：金属装订档案夹（三段合一） ==================== */
export function makeInternFolder() {
  const g = new T.Group();
  const board = mat(0xf3efe4, 0, 0.86), metal = mat(0xc2c3c2, 0.8, 0.26), clip = mat(0x5d7b9c, 0.55, 0.35);
  slab(g, 1.5, 2.02, 0.05, 0.05, board, 0, 0, -0.01);
  // 顶部金属装订夹
  slab(g, 0.34, 0.13, 0.04, 0.02, clip, 0, 1.02, 0.03);
  for (const s of [-1, 1]) mesh(g, new T.CylinderGeometry(0.02, 0.02, 0.02, 14), metal, s * 0.11, 1.02, 0.06).rotation.x = Math.PI / 2;
  const t = tex((c, w, h, upd) => {
    const paint = () => {
      c.fillStyle = '#FCFAF4'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#B9EBC8'; c.fillRect(0, 0, w, 16);
      c.fillStyle = '#8A8A96'; c.font = '600 18px "Inter",sans-serif'; c.textAlign = 'left';
      c.fillText('INTERNSHIP · 2026', 44, 60);
      c.fillStyle = '#18191C'; c.font = '800 44px "Noto Sans SC",sans-serif'; c.fillText('实习经历', 44, 122);
      const rows = [
        ['01', '北京清智创游科技', '策略运营实习生 · AI产品', '10-12', '#B8DCFF'],
        ['02', '北京触点魔方文化传媒', '达人营销实习生 · AI产品', '08-09', '#FFC9A3'],
        ['03', '创未来·乡见顺德', '文旅宣传视频编导', '07-08', '#B9EBC8']
      ];
      let y = 168;
      rows.forEach((r, i) => {
        c.fillStyle = r[4]; c.beginPath(); c.roundRect(40, y, w - 80, 224, 14); c.fill();
        c.fillStyle = '#5A5A64'; c.font = '700 20px "Inter",sans-serif'; c.fillText(r[0], 62, y + 44);
        c.textAlign = 'right'; c.fillText(r[3], w - 62, y + 44); c.textAlign = 'left';
        c.fillStyle = '#18191C'; c.font = '800 28px "Noto Sans SC",sans-serif'; para(c, r[1], 62, y + 92, w - 124, 34, 2);
        c.fillStyle = '#3A3A42'; c.font = '600 21px "Noto Sans SC",sans-serif'; c.fillText(r[2], 62, y + 196);
        y += 246;
      });
      c.fillStyle = '#8A8A96'; c.font = '600 18px "Noto Sans SC",sans-serif';
      c.fillText('三段实习 · 点开查看', 44, h - 40);
      upd();
    };
    paint();
  }, 720, 980);
  mesh(g, new T.PlaneGeometry(1.46, 1.98), new T.MeshStandardMaterial({ map: t, roughness: 0.84 }), 0, 0, 0.018);
  return g;
}

/* ==================== 2. 视觉设计：精装画册（打开的书） ==================== */
export function makeDesignBook() {
  const g = new T.Group();
  const coverMat = mat(0x3f6f9e, 0.05, 0.62), page = mat(0xfbf8f0, 0, 0.9), spine = mat(0x2d5278, 0.05, 0.68);
  // 左右摊开的两页 + 书脊
  slab(g, 0.82, 1.62, 0.04, 0.03, page, -0.42, 0, 0);
  slab(g, 0.82, 1.62, 0.04, 0.03, page, 0.42, 0, 0);
  slab(g, 0.06, 1.64, 0.09, 0.02, spine, 0, 0, -0.01);
  // 封面硬壳边（露出少许蓝色）
  slab(g, 0.88, 1.68, 0.02, 0.03, coverMat, -0.43, 0, -0.045);
  slab(g, 0.88, 1.68, 0.02, 0.03, coverMat, 0.43, 0, -0.045);
  const t = tex((c, w, h, upd) => {
    const ims = [null, null, null, null];
    const paint = () => {
      c.fillStyle = '#FBF8F0'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#1D1D1D'; c.font = '700 22px "Inter",sans-serif'; c.textAlign = 'left';
      c.fillText('DESIGN PORTFOLIO', 40, 62);
      // 左页大图（初雪）
      cover(c, ims[0], 40, 100, 300, 540, 10);
      c.fillStyle = '#18191C'; c.font = '800 28px "Noto Sans SC",sans-serif'; c.fillText('初雪来信', 40, 690);
      c.fillStyle = '#8A8A96'; c.font = '400 18px "Noto Sans SC",sans-serif'; c.fillText('海报 / 图文排版', 40, 726);
      // 右页两图
      cover(c, ims[1], 380, 100, 300, 255, 10);
      cover(c, ims[2], 380, 385, 300, 255, 10);
      c.fillStyle = '#18191C'; c.font = '800 26px "Noto Sans SC",sans-serif'; c.fillText('中传法大 · 广院之春', 380, 690);
      c.fillStyle = '#8A8A96'; c.font = '400 18px "Noto Sans SC",sans-serif'; c.fillText('校园品牌活动视觉', 380, 726);
      c.strokeStyle = '#E4DED2'; c.lineWidth = 2; c.beginPath(); c.moveTo(360, 80); c.lineTo(360, h - 40); c.stroke();
      c.fillStyle = '#5D7B9C'; c.font = '600 18px "Inter",sans-serif'; c.fillText('ZHENG WENJIA · VOL.01', 40, h - 40);
      upd();
    };
    paint();
    ['work_snow.jpg', 'work_cucstu.jpg', 'work_guangchun.jpg'].forEach((f, i) => loadImg(IMG(f), (im) => { ims[i] = im; paint(); }));
  }, 720, 980);
  // 用同一张纹理映射整本摊开的书（正面整体）
  mesh(g, new T.PlaneGeometry(1.64, 1.58), new T.MeshStandardMaterial({ map: t, roughness: 0.88 }), 0, 0, 0.028);
  return g;
}

/* ==================== 3. 内容推送：智能手机 ==================== */
export function makePhone() {
  const g = new T.Group();
  const frame = mat(0x2b2d33, 0.72, 0.28), glass = mat(0x0e0f12, 0.1, 0.18), silver = mat(0xb9bbbf, 0.85, 0.25);
  // 机身 + 金属中框 + 屏幕
  slab(g, 1.06, 1.94, 0.075, 0.13, frame, 0, 0, 0);
  slab(g, 1.09, 1.97, 0.02, 0.14, silver, 0, 0, -0.005);
  slab(g, 0.98, 1.84, 0.012, 0.11, glass, 0, 0, 0.04);
  // 侧键
  slab(g, 0.02, 0.22, 0.03, 0.01, silver, 0.545, 0.42, 0);
  slab(g, 0.02, 0.16, 0.03, 0.01, silver, -0.545, 0.3, 0);
  const t = tex((c, w, h, upd) => {
    const ims = [null, null, null];
    const paint = () => {
      c.fillStyle = '#F7F7F7'; c.fillRect(0, 0, w, h);
      // 状态栏 + 灵动岛
      c.fillStyle = '#18191C'; c.fillRect(w / 2 - 80, 22, 160, 34);
      c.font = '600 20px "Inter",sans-serif'; c.fillStyle = '#18191C'; c.fillText('9:41', 40, 48);
      c.fillStyle = '#F7F7F7'; c.fillRect(0, 0, w, 78);
      c.fillStyle = '#18191C'; c.font = '800 36px "Noto Sans SC",sans-serif'; c.fillText('中国传媒大学学生会', 36, 132);
      c.fillStyle = '#07C160'; c.font = '700 20px "Noto Sans SC",sans-serif'; c.fillText('公众号 · 内容推送', 36, 168);
      const rows = [
        ['cover_houniao.jpg', '全人类进入大候鸟时代'],
        ['cover_qixi.jpg', '七夕的我正在思考 "what is love?"'],
        ['cover_guangchun.jpg', '广院之春丨Of Course，广春！']
      ];
      let y = 200;
      rows.forEach((r, i) => {
        c.fillStyle = '#fff'; c.beginPath(); c.roundRect(28, y, w - 56, 224, 14); c.fill();
        cover(c, ims[i], 42, y + 14, w - 84, 128, 8);
        c.fillStyle = '#18191C'; c.font = '700 22px "Noto Sans SC",sans-serif'; para(c, r[1], 42, y + 174, w - 84, 28, 2);
        y += 240;
      });
      // 底部 home 条
      c.fillStyle = '#18191C'; c.beginPath(); c.roundRect(w / 2 - 90, h - 26, 180, 8, 4); c.fill();
      upd();
    };
    paint();
    ['cover_houniao.jpg', 'cover_qixi.jpg', 'cover_guangchun.jpg'].forEach((f, i) => loadImg(IMG(f), (im) => { ims[i] = im; paint(); }));
  }, 560, 1000);
  mesh(g, new T.PlaneGeometry(0.96, 1.81), new T.MeshStandardMaterial({ map: t, roughness: 0.28, metalness: 0.02 }), 0, 0, 0.048);
  // 镜头
  mesh(g, new T.CylinderGeometry(0.05, 0.05, 0.012, 20), glass, 0.34, 0.86, 0.048).rotation.x = Math.PI / 2;
  return g;
}

/* ==================== 4. AI 游戏：掌上游戏机 ==================== */
export function makeConsole() {
  const g = new T.Group();
  const shell = mat(0xd8c4ff, 0.05, 0.5), dark = mat(0x2b2638, 0.15, 0.55),
        metal = mat(0xc4c5c3, 0.8, 0.28), btn = mat(0x4a3c66, 0.2, 0.4), accent = mat(0x8b6fd1, 0.2, 0.42);
  // 主机身 + 左右手柄
  slab(g, 1.78, 1.12, 0.14, 0.14, shell, 0, 0, 0);
  slab(g, 0.36, 1.12, 0.18, 0.16, dark, -0.78, 0, 0.01);
  slab(g, 0.36, 1.12, 0.18, 0.16, dark, 0.78, 0, 0.01);
  // 屏幕外框 + 屏幕
  slab(g, 1.02, 0.92, 0.03, 0.05, dark, 0, 0.02, 0.08);
  // 左十字键
  slab(g, 0.22, 0.075, 0.025, 0.015, btn, -0.78, 0.14, 0.11);
  slab(g, 0.075, 0.22, 0.025, 0.015, btn, -0.78, 0.14, 0.11);
  // 右 AB 按键
  mesh(g, new T.CylinderGeometry(0.048, 0.048, 0.025, 20), accent, 0.72, 0.22, 0.11).rotation.x = Math.PI / 2;
  mesh(g, new T.CylinderGeometry(0.048, 0.048, 0.025, 20), btn, 0.84, 0.08, 0.11).rotation.x = Math.PI / 2;
  // 摇杆与肩键
  mesh(g, new T.CylinderGeometry(0.06, 0.07, 0.05, 20), btn, -0.78, -0.22, 0.11).rotation.x = Math.PI / 2;
  slab(g, 0.26, 0.06, 0.12, 0.02, metal, -0.78, 0.59, 0);
  slab(g, 0.26, 0.06, 0.12, 0.02, metal, 0.78, 0.59, 0);
  // 屏幕贴图：游戏封面 + AI 工具标注
  const t = tex((c, w, h, upd) => {
    let im = null;
    const paint = () => {
      c.fillStyle = '#14121C'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#8B6FD1'; c.fillRect(0, 0, w, 10);
      cover(c, im, 24, 24, w - 48, Math.round((w - 48) * 0.62), 10);
      c.fillStyle = '#FFFFFF'; c.font = '800 30px "Noto Sans SC",sans-serif'; c.fillText('奶家人传记', 24, 400);
      c.fillStyle = '#C4B0FF'; c.font = '700 20px "Inter",sans-serif'; c.fillText('CLAUDE OPUS5.5', 24, 440);
      c.fillStyle = '#B9B3C8'; c.font = '500 18px "Noto Sans SC",sans-serif'; c.fillText('核心创意 / 玩法 · 10+ 轮迭代', 24, 476);
      upd();
    };
    paint(); loadImg(IMG('game_cover.png'), (x) => { im = x; paint(); });
  }, 560, 500);
  mesh(g, new T.PlaneGeometry(0.96, 0.86), new T.MeshStandardMaterial({ map: t, roughness: 0.28, metalness: 0.02 }), 0, 0.02, 0.096);
  return g;
}

/* ==================== 5. 影像作品：复古胶片相机 ==================== */
export function makeCamera() {
  const g = new T.Group();
  const body = mat(0x2a2c31, 0.35, 0.45), leather = mat(0x1c1d21, 0.02, 0.92), metal = mat(0xc7c8c6, 0.85, 0.25), red = mat(0xd8534a, 0.2, 0.45);
  // 机身 + 顶部军舰部 + 蒙皮
  slab(g, 1.62, 1.06, 0.34, 0.1, body, 0, -0.08, 0);
  slab(g, 1.6, 1.0, 0.02, 0.08, leather, 0, -0.08, 0.18);
  slab(g, 0.68, 0.22, 0.3, 0.04, body, -0.2, 0.55, 0);
  // 镜头组
  mesh(g, new T.CylinderGeometry(0.36, 0.36, 0.26, 48), metal, 0.06, -0.08, 0.28).rotation.x = Math.PI / 2;
  mesh(g, new T.CylinderGeometry(0.3, 0.3, 0.05, 48), body, 0.06, -0.08, 0.42).rotation.x = Math.PI / 2;
  const lens = mesh(g, new T.CylinderGeometry(0.24, 0.24, 0.02, 48), new T.MeshPhysicalMaterial({ color: 0x162a3a, metalness: 0.3, roughness: 0.08, clearcoat: 1 }), 0.06, -0.08, 0.45);
  lens.rotation.x = Math.PI / 2;
  // 快门、转盘、取景器、REC 红点、挂绳环
  mesh(g, new T.CylinderGeometry(0.11, 0.11, 0.06, 28), metal, -0.56, 0.6, 0).rotation.x = Math.PI / 2;
  mesh(g, new T.CylinderGeometry(0.09, 0.09, 0.06, 28), metal, 0.52, 0.6, 0);
  slab(g, 0.24, 0.16, 0.02, 0.02, metal, 0.56, 0.22, 0.19);
  mesh(g, new T.SphereGeometry(0.045, 16, 12), red, 0.62, -0.46, 0.19);
  mesh(g, new T.TorusGeometry(0.07, 0.018, 10, 28), metal, -0.74, 0.42, 0);
  // 顶部铭牌纹理
  const t = tex((c, w, h, upd) => {
    c.fillStyle = '#EDEBE4'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#18191C'; c.font = '800 44px "Inter Tight",sans-serif'; c.fillText('FILM · 07', 30, 70);
    c.fillStyle = '#12574F'; c.font = '700 30px "Noto Sans SC",sans-serif'; c.fillText('影像作品集', 30, 124);
    c.fillStyle = '#8A8A96'; c.font = '600 22px "Inter",sans-serif'; c.fillText('5 FILMS · 2026', 30, 166);
    upd();
  }, 480, 200);
  mesh(g, new T.PlaneGeometry(0.62, 0.26), new T.MeshStandardMaterial({ map: t, roughness: 0.7 }), 0.44, -0.44, 0.195);
  return g;
}
