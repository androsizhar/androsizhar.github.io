/* Portafolio — página pública. El contenido vive en la base de datos del artefacto
   (o en snapshot.js cuando el sitio se exporta); nada de lo editable está escrito aquí.
   Seguridad: todo el contenido se inserta como texto (nunca como HTML), los enlaces se
   limitan a http(s)/mailto/tel y no se carga ningún script de terceros. */
(() => {
'use strict';
const SNAP = window.__SNAPSHOT__ || null;
const $ = (s, r = document) => r.querySelector(s);
const clone = o => JSON.parse(JSON.stringify(o));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BOOL = new Set(['value', 'checked', 'disabled', 'selected', 'hidden', 'controls', 'multiple']);
const wide = matchMedia('(min-width:861px)'), reduce = matchMedia('(prefers-reduced-motion: reduce)');

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs || {}) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'style') for (const p in v) p.startsWith('--') ? e.style.setProperty(p, v[p]) : (e.style[p] = v[p]);
    else if (k === 'html') e.innerHTML = v;               // solo iconos propios, nunca contenido
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (BOOL.has(k)) e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat(9).filter(x => x != null && x !== false && x !== ''));
  return e;
}

const line = d => `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const DOC = line('<path d="M6 2.5h8.5L19 7v14.5H6z"/><path d="M14 2.5v5h5M12 11v6m-2.5-2.5L12 17l2.5-2.5"/>');
const IC = {
  github: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0a66c2"/><path fill="#fff" d="M5.3 9.4h2.9V19H5.3zM6.75 4.8a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10 9.4h2.8v1.3h.04c.39-.74 1.34-1.52 2.76-1.52 2.95 0 3.5 1.94 3.5 4.47V19h-2.9v-4.75c0-1.13-.02-2.59-1.58-2.59-1.58 0-1.82 1.23-1.82 2.5V19H10z"/></svg>',
  email: line('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>'),
  web: line('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9z"/>'),
  youtube: line('<rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor"/>'),
  instagram: line('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>'),
  file: DOC, gallery: DOC,
  download: line('<circle cx="12" cy="12" r="9.5"/><path d="M12 7v9m-3.5-3.5L12 16l3.5-3.5"/>'),
  edit: line('<path d="M4 20h4L19.5 8.500a2.100 2.100 0 0 0-3-3L5 17z"/><path d="m14.5 7.5 3 3"/>'),
};
IC.star = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 1.5 14.6 9.400 22.500 12l-7.900 2.600L12 22.500l-2.600-7.900L1.500 12l7.900-2.600z"/></svg>';
IC.seal = line('<circle cx="12" cy="9" r="5.5"/><path d="m9.3 8.9 1.9 1.9 3.5-3.5"/><path d="M8.6 13.6 7 21.5l5-2.7 5 2.7-1.6-7.9"/>');
IC.sober = '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>';
IC.sound = line('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>');
IC.mute = line('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="m16 9.500 5 5m0-5-5 5"/>');
const icon = n => h('span', { class: 'ico', html: IC[n] || IC.web });

const LINK_TYPES = {
  github: { es: 'Ver repositorio', en: 'View repository', n: 'GitHub' },
  linkedin: { es: 'LinkedIn', en: 'LinkedIn', n: 'LinkedIn' },
  email: { es: 'Correo', en: 'Email', n: 'Correo' },
  web: { es: 'Sitio web', en: 'Website', n: 'Sitio web / otro' },
  youtube: { es: 'Ver video', en: 'Watch video', n: 'YouTube / video' },
  instagram: { es: 'Instagram', en: 'Instagram', n: 'Instagram' },
  gallery: { es: 'Descargar galería del proyecto', en: 'Download project gallery', n: 'Galería del proyecto (PDF)' },
  file: { es: 'Descargar archivo', en: 'Download file', n: 'Otro archivo (PDF)' },
};

const STR = {
  es: { portfolio: 'Portafolio', city: 'Ciudad', sections: 'Secciones', contact: 'Contacto', close: 'Cerrar', collabs: 'Colaboradores', cv: 'Descargar CV', empty: 'Aún no hay contenido en esta sección.', loading: 'Cargando…', hidden: 'Oculto', nolink: 'sin enlace', nofile: 'sin archivo', edit: 'Editar página', copied: 'Correo copiado al portapapeles', dlfail: 'No se pudo descargar el archivo.', pdf: 'Descargar PDF', offline: 'No se pudo cargar el contenido guardado; se muestra la versión base.', cvtodo: 'Aún no hay CV: súbelo desde el panel', video: 'Tu navegador no puede reproducir este video.', sci: 'Space', formal: 'Sobrio', toSpace: 'Cambiar al modo Space', toSober: 'Cambiar al modo sobrio', drag: 'Arrastra las carpetas para acomodarlas; un clic las abre.', featured: 'Destacado', cert: 'Ver certificado', certOf: 'Certificado', titleOf: n => 'Portafolio de ' + n, soundOn: 'Activar sonido', soundOff: 'Silenciar' },
  en: { portfolio: 'Portfolio', city: 'City', sections: 'Sections', contact: 'Contact', close: 'Close', collabs: 'Collaborators', cv: 'Download CV', empty: 'Nothing here yet.', loading: 'Loading…', hidden: 'Hidden', nolink: 'no link', nofile: 'no file', edit: 'Edit page', copied: 'Email copied to clipboard', dlfail: 'The file could not be downloaded.', pdf: 'Download PDF', offline: 'Saved content could not be loaded; showing the base version.', cvtodo: 'No CV yet: upload it from the panel', video: 'Your browser cannot play this video.', sci: 'Space', formal: 'Sober', toSpace: 'Switch to Space mode', toSober: 'Switch to sober mode', drag: 'Drag the folders around; one click opens them.', featured: 'Featured', cert: 'View certificate', certOf: 'Certificate', titleOf: n => 'Portfolio of ' + n, soundOn: 'Turn sound on', soundOff: 'Mute' },
};

/* Contenido base: se usa la primera vez (base de datos vacía) y como vista previa sin conexión. */
const DEFAULT = {
  config: {
    v: 1, defaultMode: 'sci',
    profile: {
      name: 'Andros Izhar Alvarado Sánchez', photo: null, photoHidden: false, banner: null, logo: null, showLogo: true,
      city: { es: 'Monterrey, N.L., México', en: 'Monterrey, N.L., Mexico' },
      headline: { es: 'Estudiante de Ingeniería Física Industrial', en: 'Industrial Physics Engineering student' },
      school: { es: 'Instituto Tecnológico y de Estudios Superiores de Monterrey', en: 'Tecnológico de Monterrey (ITESM)' },
      bio: {
        es: '¡Hola! Bienvenido a mi página de proyectos. Soy estudiante de Ingeniería Física Industrial en el Tec de Monterrey.\n\nEste texto es provisional: cámbialo desde el panel de edición y cuenta quién eres, qué te interesa y en qué has trabajado.',
        en: 'Hi! Welcome to my project page. I am an Industrial Physics Engineering student at Tecnológico de Monterrey.\n\nThis text is a placeholder: change it from the editing panel and tell people who you are, what you care about and what you have worked on.',
      },
      signature: { es: 'Andros Izhar A.S. a 16 de noviembre de 2026', en: 'Andros Izhar A.S., November 16, 2026' },
    },
    links: [
      { id: 'l1', type: 'github', label: 'Nombre de usuario', url: '' },
      { id: 'l2', type: 'linkedin', label: 'Nombre de usuario', url: '' },
      { id: 'l3', type: 'email', label: '', url: 'androsizhar@icloud.com' },
    ],
    cv: { es: { asset: null, url: '' }, en: { asset: null, url: '' } },
    sections: [
      { id: 'intereses', kind: 'collection', layout: 'constellation', title: { es: 'Intereses', en: 'Interests' }, hidden: false },
      { id: 'proyectos', kind: 'collection', layout: 'cards', title: { es: 'Galería de proyectos', en: 'Project gallery' }, hidden: false },
      { id: 'voluntariados', kind: 'collection', layout: 'cards', title: { es: 'Voluntariados y proyectos sociales', en: 'Volunteering and social projects' }, hidden: false },
      { id: 'educacion', kind: 'collection', layout: 'timeline', title: { es: 'Educación', en: 'Education' }, hidden: true },
      { id: 'habilidades', kind: 'collection', layout: 'chips', title: { es: 'Habilidades', en: 'Skills' }, hidden: true },
      { id: 'reconocimientos', kind: 'collection', layout: 'cards', title: { es: 'Reconocimientos', en: 'Awards & honors' }, hidden: true },
    ],
  },
  items: [
    ['maseres-metanol', 'proyectos', true, 'Detección de máseres de metanol', 'Methanol maser detection', 'Detección de máseres de metanol en el espacio utilizando espectroscopía basada en transformada de Fourier', 'Detecting methanol masers in space with Fourier-transform spectroscopy', ''],
    ['fenomenos-opticos', 'proyectos', true, 'Análisis de fenómenos ópticos', 'Analysis of optical phenomena', 'Resumen corto del proyecto', 'Short project summary', 'Este proyecto fue elaborado en colaboración con [socio formador].'],
    ['proyecto-2', 'proyectos', true, 'Proyecto 2', 'Project 2', 'Resumen corto del proyecto', 'Short project summary', ''],
    ['proyecto-4', 'proyectos', false, 'Título', 'Title', 'Descripción breve del proyecto.', 'Short project description.', ''],
    ['proyecto-5', 'proyectos', false, 'Título', 'Title', 'Descripción breve del proyecto.', 'Short project description.', ''],
    ['proyecto-6', 'proyectos', false, 'Título', 'Title', 'Descripción breve del proyecto.', 'Short project description.', ''],
    ['vamos-alto', 'voluntariados', false, 'Vamos alto', 'Vamos alto', 'Descripción del voluntariado.', 'Volunteering description.', ''],
  ].map(([id, section, featured, tes, ten, ses, sen, partner], i) => ({
    id, section, order: (i + 1) * 10, featured, hidden: false,
    title: { es: tes, en: ten }, date: { es: featured ? 'Fecha' : '', en: featured ? 'Date' : '' }, summary: { es: ses, en: sen },
    cover: null, partner: { es: partner, en: partner ? 'This project was developed together with [partner organization].' : '' },
    blocks: [{ id: 'b1', type: 'text', text: { es: 'Describe aquí el objetivo, el método y los resultados. Puedes alternar texto, imágenes y videos.', en: 'Describe the goal, the method and the results here. You can alternate text, images and videos.' } }],
    links: featured ? [{ id: 'k1', type: 'github', label: { es: '', en: '' }, url: '', asset: { es: null, en: null } }, { id: 'k2', type: 'gallery', label: { es: '', en: '' }, url: '', asset: { es: null, en: null } }] : [],
    collabs: [],
  })).concat(
    [['astrofisica', 'Astrofísica', 'Astrophysics', 'Me fascina entender la estructura del universo — desde la formación estelar hasta la dinámica galáctica.', 'I\'m fascinated by the structure of the universe — from star formation to galactic dynamics.'],
     ['optica', 'Óptica', 'Optics', 'La luz como herramienta: interferometría, difracción y fenómenos que conectan la física con lo visual.', 'Light as a tool: interferometry, diffraction and phenomena that connect physics to the visual.'],
     ['espectroscopia', 'Espectroscopía', 'Spectroscopy', 'Descomponer la luz para leer la composición química de estrellas y moléculas interestelares.', 'Decomposing light to read the chemical composition of stars and interstellar molecules.'],
     ['mecanica-cuantica', 'Mecánica cuántica', 'Quantum mechanics', 'El marco teórico que redefine lo posible — superposición, entrelazamiento y la frontera de la computación.', 'The theoretical framework that redefines the possible — superposition, entanglement and the frontier of computing.']
    ].map(([id, es, en, ses, sen], i) => ({
      id: 'int-' + id, section: 'intereses', order: (i + 1) * 10, featured: i === 0, hidden: false, title: { es, en }, date: { es: '', en: '' },
      summary: { es: ses, en: sen },
      cover: null, partner: { es: '', en: '' }, blocks: [], links: [], collabs: [],
    })),
    /* Educación (timeline) */
    [{ id: 'edu-tec', section: 'educacion', order: 10, featured: false, hidden: false,
       title: { es: 'Ingeniería Física Industrial — Tec de Monterrey', en: 'Industrial Physics Engineering — Tec de Monterrey' },
       date: { es: 'Ago 2023 – presente', en: 'Aug 2023 – present' },
       summary: { es: 'Materias relevantes: mecánica cuántica, electromagnetismo, métodos computacionales, óptica.', en: 'Relevant coursework: quantum mechanics, electromagnetism, computational methods, optics.' },
       cover: null, partner: { es: '', en: '' }, blocks: [], links: [], collabs: [] }],
    /* Habilidades (chips) */
    [['hab-python', 'Python', 10], ['hab-matlab', 'MATLAB', 20], ['hab-latex', 'LaTeX', 30], ['hab-solidworks', 'SolidWorks', 40],
     ['hab-analisis', { es: 'Análisis de datos', en: 'Data analysis' }, 50], ['hab-espectroscopia', { es: 'Espectroscopía', en: 'Spectroscopy' }, 60]
    ].map(([id, title, order]) => ({
      id, section: 'habilidades', order, featured: false, hidden: false,
      title: typeof title === 'string' ? { es: title, en: title } : title,
      date: { es: '', en: '' }, summary: { es: '', en: '' }, cover: null, partner: { es: '', en: '' }, blocks: [], links: [], collabs: [],
    })),
    /* Reconocimientos (cards) */
    [{ id: 'rec-placeholder', section: 'reconocimientos', order: 10, featured: false, hidden: false,
       title: { es: 'Beca o reconocimiento', en: 'Scholarship or award' },
       date: { es: '', en: '' },
       summary: { es: 'Describe aquí tu beca, premio o certificación.', en: 'Describe your scholarship, award or certification here.' },
       cover: null, partner: { es: '', en: '' }, blocks: [], links: [], collabs: [] }],
  ).flat(),
};

const S = {
  lang: 'es', mode: 'sci', modeChosen: null, config: clone(DEFAULT.config), items: clone(DEFAULT.items), open: {}, pos: {}, z: 10,
  db: null, user: null, assets: null, downloads: null, sample: null, home: {}, lp: null,
  canEdit: false, unseeded: false, ready: false, first: true, note: '', files: { names: {}, types: {} },
};
try {
  const l = localStorage.getItem('pf-lang');
  S.lang = l === 'en' || l === 'es' ? l : (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
} catch { S.lang = 'es'; }
(() => {
  const hs = (location.hash || '').slice(1);
  if (/^(sobrio|sober|formal)$/.test(hs) || hs.startsWith('fp-') || /[?&](sobrio|sober|formal)\b/.test(location.search)) S.modeChosen = 'formal';
  else if (hs === 'space') S.modeChosen = 'sci';
  else try { const m = localStorage.getItem('pf-mode'); if (m === 'sci' || m === 'formal') S.modeChosen = m; } catch {}
})();

const T = k => (STR[S.lang] || STR.es)[k] || k;
const SOBER = /^(sobrio|sober|formal)$/;
const L = o => typeof o === 'string' ? o : o && typeof o === 'object' ? String(o[S.lang] || o[S.lang === 'es' ? 'en' : 'es'] || '') : '';
const okId = id => typeof id === 'string' && /^[A-Za-z0-9_-]{6,80}$/.test(id);
function assetUrl(id) {
  if (!okId(id)) return '';
  if (!SNAP) return '/_blob/' + id;
  const p = (SNAP.assets || {})[id];
  return typeof p === 'string' && /^assets\/[A-Za-z0-9_.-]+$/.test(p) ? p : '';
}
const imgSrc = (id, def) => (id && assetUrl(id)) || def;
/* archivo del idioma actual; si falta, el del otro idioma */
function langAsset(a) {
  if (typeof a === 'string') return a;
  if (!a || typeof a !== 'object') return null;
  return a[S.lang] || a[S.lang === 'es' ? 'en' : 'es'] || null;
}
const uid = (base = '') => {
  const s = String(base).normalize('NFD').replace(/[^\x00-\x7f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32);
  return (s || 'x') + '-' + Math.random().toString(36).slice(2, 6);
};
function normalize(c) {
  const d = DEFAULT.config; c = c && typeof c === 'object' ? c : {};
  return {
    ...c, v: 1, defaultMode: c.defaultMode === 'formal' ? 'formal' : 'sci',
    profile: { ...d.profile, ...(c.profile || {}) },
    links: Array.isArray(c.links) ? c.links.filter(l => l && typeof l === 'object') : [],
    cv: { es: { asset: null, url: '', ...((c.cv || {}).es || {}) }, en: { asset: null, url: '', ...((c.cv || {}).en || {}) } },
    sections: Array.isArray(c.sections) ? c.sections.filter(s => s && typeof s === 'object' && typeof s.id === 'string') : [],
  };
}
function safeUrl(u, type) {
  u = String(u || '').trim();
  if (!u) return '';
  if (type === 'email' || (/^[^\s/:]+@[^\s/]+\.[^\s/]+$/.test(u))) return 'mailto:' + u.replace(/^mailto:/i, '');
  if (/^(https?:\/\/|mailto:|tel:)/i.test(u)) return u;
  if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';        // javascript:, data:, etc. nunca
  return 'https://' + u;
}
function toast(msg, err) {
  if (!msg) return;
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = h('div', { class: 'toast' + (err ? ' err' : ''), role: 'status' }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), err ? 6000 : 3000);
}
async function saveFile(name, blob) {
  if (S.downloads && !SNAP) { await S.downloads.save({ filename: name, data: blob }); return; }
  const a = h('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a); a.click(); a.remove();
}
const fileName = s => String(s || 'archivo').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').trim().slice(0, 80) || 'archivo';
async function downloadAsset(id, name) {
  const url = assetUrl(id); if (!url) return toast(T('dlfail'), true);
  if (SNAP || !S.downloads) {
    const a = h('a', { href: url, target: '_blank', rel: 'noopener noreferrer', download: name });
    document.body.append(a); a.click(); a.remove(); return;
  }
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error('http');
    await S.downloads.save({ filename: name, data: await r.blob() });
  } catch (e) { if (!e || e.code !== 'declined') toast(T('dlfail'), true); }
}
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg', 'video/mp4': 'mp4', 'video/webm': 'webm', 'application/pdf': 'pdf' };

/* ---------- cielo: galaxia espiral, estrellas y ecuaciones (solo vista creativa) ---------- */
const Sky = (() => {
  let cv = null, ctx, eq, W = 0, H, dpr, stars, parts, R, raf = 0, last = 0, prev = 0, met = null, nextMet = 3500, mx = 0, my = 0;
  const EQ = ['∇·E = ρ/ε₀', '∇×B = μ₀J + μ₀ε₀ ∂E/∂t', 'E = hν', 'iħ ∂ψ/∂t = Ĥψ', 'λ = h/p', 'F = G m₁m₂/r²', 'Δx·Δp ≥ ħ/2', 'S = k ln Ω', 'E² = (pc)² + (mc²)²'];
  const POS = [[2, 24], [55, 10], [1.5, 61], [87, 47], [4, 88], [81, 80], [45, 95], [23, 6], [88, 93]];
  const rnd = (a = 1) => Math.random() * a;
  const gauss = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * Math.random()); };
  function build() {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    stars = Array.from({ length: Math.min(520, Math.round(W * H / 3600)) }, () => ({ x: rnd(W), y: rnd(H), r: Math.pow(Math.random(), 4) * 1.6 + .6, p: rnd(6.28), s: rnd(.9) + .3 }));
    R = Math.min(W, H) * (W < 861 ? .46 : .56);
    const N = W < 861 ? 2200 : 5200, arms = 2, cols = ['#9db4ff', '#c9b8ff', '#ffc7ec', '#8fd3ff', '#ffffff'];
    parts = [];
    for (let i = 0; i < N; i++) {
      const core = Math.random() < .16, dust = !core && Math.random() < .14;
      const r = core ? Math.abs(gauss()) * R * .1 : Math.pow(Math.random(), .58) * R, f = r / R;
      parts.push({
        r, a: core ? rnd(6.2832) : (i % arms) / arms * 6.2832 + f * 4.6 + gauss() * (.2 + .42 * (1 - f)),
        z: gauss() * R * (core ? .022 : .009), s: dust ? 4 + rnd(5) : 1 + Math.pow(Math.random(), 3) * 1.9,
        o: dust ? .035 + rnd(.05) : core ? .45 + rnd(.45) : (.22 + rnd(.62)) * (1 - f * .5), c: core ? '#ffe7c2' : cols[Math.floor(rnd(cols.length))],
      });
    }
    parts.sort((a, b) => a.c < b.c ? -1 : 1);
  }
  function draw(now) {
    const dt = Math.min(64, now - prev); prev = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    for (const s of stars) { ctx.globalAlpha = .22 + .62 * (.5 + .5 * Math.sin(s.p + now * .0012 * s.s)); ctx.fillRect(s.x, s.y, s.r, s.r); }
    const sc = Math.min(scrollY * .06, H * .28), small = W < 861;
    const cx = (small ? W * .5 : W * .76) + mx * 12, cy = (small ? H * .2 : H * .42) - sc + my * 8;
    const cr = Math.cos(-.5), sr = Math.sin(-.5), tilt = .44, rot = now * .000028;
    ctx.globalAlpha = 1;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * .55);
    g.addColorStop(0, 'rgba(255,236,200,.34)'); g.addColorStop(.22, 'rgba(190,170,255,.13)'); g.addColorStop(1, 'rgba(120,140,255,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - R * .55, cy - R * .55, R * 1.1, R * 1.1);
    let col = '';
    ctx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      const a = p.a + rot, x = Math.cos(a) * p.r, y = Math.sin(a) * p.r * tilt + p.z;
      if (p.c !== col) ctx.fillStyle = col = p.c;
      ctx.globalAlpha = p.o; ctx.fillRect(cx + x * cr - y * sr, cy + x * sr + y * cr, p.s, p.s);
    }
    ctx.globalCompositeOperation = 'source-over';
    if (!met && now > nextMet && !reduce.matches) met = { x: rnd(W * .7), y: rnd(H * .35), vx: .55 + rnd(.35), vy: .2 + rnd(.16), l: 0 };
    if (met) {
      met.l += dt; met.x += met.vx * dt; met.y += met.vy * dt;
      const k = Math.sin(Math.min(1, met.l / 650) * Math.PI), tx = met.x - met.vx * 130, ty = met.y - met.vy * 130;
      const lg = ctx.createLinearGradient(met.x, met.y, tx, ty); lg.addColorStop(0, 'rgba(255,255,255,' + (.85 * k) + ')'); lg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = 1; ctx.strokeStyle = lg; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(met.x, met.y); ctx.lineTo(tx, ty); ctx.stroke();
      if (met.l > 650) { met = null; nextMet = now + 5000 + rnd(9000); }
    }
  }
  const loop = now => { raf = requestAnimationFrame(loop); if (now - last < 32) return; last = now; draw(now); };
  const onResize = () => { if (innerWidth !== W || Math.abs(innerHeight - H) > 120) { build(); if (reduce.matches) draw(0); } };
  const onMove = e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; };
  const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && cv && !reduce.matches) raf = requestAnimationFrame(loop); };
  const onScroll = () => { if (reduce.matches && cv) draw(0); };
  return {
    start() {
      if (cv) return;
      cv = h('canvas', { id: 'sky', 'aria-hidden': 'true' }); ctx = cv.getContext('2d');
      eq = h('div', { class: 'eqs', 'aria-hidden': 'true' }, EQ.map((t, i) => h('span', { style: { left: POS[i][0] + '%', top: POS[i][1] + '%', animationDelay: (-i * 2.3) + 's' } }, t)));
      document.body.prepend(cv, eq); build();
      addEventListener('resize', onResize); addEventListener('pointermove', onMove, { passive: true }); addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVis);
      if (reduce.matches) draw(0); else raf = requestAnimationFrame(loop);
    },
    stop() {
      if (!cv) return;
      cancelAnimationFrame(raf); cv.remove(); eq.remove(); cv = null;
      removeEventListener('resize', onResize); removeEventListener('pointermove', onMove); removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    },
  };
})();

/* ---------- sonido: sintetizado en el navegador, sin archivos; solo modo Space y se puede silenciar ---------- */
const Snd = (() => {
  let ac = null, on = true;
  try { on = localStorage.getItem('pf-sound') !== '0'; } catch {}
  const ctx = () => {
    if (!on || S.mode === 'formal' || document.body.classList.contains('adm-open')) return null;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      return ac;
    } catch { return null; }
  };
  function tone(f0, f1, dur, type, vol, delay = 0) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .05);
  }
  function noise(dur, f0, f1, vol) {
    const a = ctx(); if (!a) return;
    const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime;
    s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .3); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(a.destination); s.start(t);
  }
  const NOTES = [783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];   // pentatónica: cualquier combinación suena bien
  return {
    get on() { return on; },
    toggle() { on = !on; try { localStorage.setItem('pf-sound', on ? '1' : '0'); } catch {} if (on) this.chime(); return on; },
    chime() { const f = NOTES[Math.floor(Math.random() * NOTES.length)]; tone(f, 0, .3, 'sine', .03); tone(f * 2, 0, .18, 'sine', .01, .01); },
    open() { noise(.26, 500, 2400, .045); tone(392, 587, .22, 'triangle', .03); },
    suck() { tone(440, 28, .78, 'sine', .08); tone(220, 18, .9, 'sine', .05, .1); noise(.7, 2200, 80, .035); tone(110, 55, .4, 'triangle', .04, .6); },
    pick() { tone(520, 0, .07, 'triangle', .03); },
  };
})();

/* ---------- cursor de estrella fugaz y destellos al hacer clic (solo modo Space) ---------- */
const FX = (() => {
  let cv = null, cv2 = null, ctx, ctx2 = null, W, H, dpr, raf = 0, last = 0, pts = [], parts = [], rings = [], flares = [], holes = [];
  const off = () => reduce.matches || document.body.classList.contains('adm-open');
  const size = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; for (const c of [cv, cv2]) if (c) { c.width = W * dpr; c.height = H * dpr; } };
  const TAU = 6.2832, mix = (a, b, t) => a + (b - a) * t;
  /* color del gas según su radio: blanco caliente adentro, ámbar, rojo profundo afuera */
  function gasCol(tt, al) {
    tt = Math.max(0, Math.min(1, tt));
    const g = tt < .5 ? mix(244, 170, tt * 2) : mix(170, 82, tt * 2 - 1), b = tt < .5 ? mix(226, 86, tt * 2) : mix(86, 34, tt * 2 - 1);
    return 'rgba(255,' + (g | 0) + ',' + (b | 0) + ',' + Math.max(0, Math.min(1, al)).toFixed(3) + ')';
  }
  function newHole(x, y, L) {
    const sc = Math.max(.72, Math.min(1.12, Math.min(innerWidth, innerHeight) / 820)), disk = [], halo = [];
    for (let i = 0; i < 520; i++) {
      const r = 1.24 + Math.pow(Math.random(), 1.7) * 3.6;      // en radios del horizonte; más gas cerca del borde interior
      disk.push({ r, a: Math.random() * TAU, w: .17 * Math.pow(r, -1.5), len: .25 + Math.random() * .8, lw: 1.2 + Math.random() * 2.6, h: Math.random() });
    }
    for (let i = 0; i < 150; i++)
      halo.push({ r: 1.05 + Math.pow(Math.random(), 2.3) * .6, a: Math.random() * TAU, w: .022 + Math.random() * .03, len: .2 + Math.random() * .7, lw: .5 + Math.random() * 1.2, h: Math.random() });
    return { x, y, t0: performance.now(), L, R: 50 * sc, cur: 0, disk, halo };
  }
  /* una mitad del disco de acreción (la de atrás o la de enfrente), vista casi de canto */
  function diskHalf(c, o, R, al, front, now) {
    const ty = .2;
    c.save(); c.scale(1, ty);
    c.beginPath(); c.rect(-R * 6, front ? 0 : -R * 6, R * 12, R * 6); c.clip();
    let g = c.createRadialGradient(0, 0, R * 1.16, 0, 0, R * 5);
    g.addColorStop(0, 'rgba(255,246,228,0)'); g.addColorStop(.035, 'rgba(255,242,218,' + .98 * al + ')'); g.addColorStop(.2, 'rgba(255,186,104,' + .72 * al + ')');
    g.addColorStop(.5, 'rgba(226,98,42,' + .3 * al + ')'); g.addColorStop(1, 'rgba(140,44,28,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 5, 0, TAU); c.arc(0, 0, R * 1.16, 0, TAU, true); c.fill();
    g = c.createRadialGradient(-R * 2.3, 0, 0, -R * 2.3, 0, R * 2.6);                 // lado que se acerca: más brillante (efecto Doppler)
    g.addColorStop(0, 'rgba(255,238,206,' + .5 * al + ')'); g.addColorStop(1, 'rgba(255,200,140,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 5, 0, TAU); c.arc(0, 0, R * 1.16, 0, TAU, true); c.fill();
    c.lineCap = 'round';
    for (const q of o.disk) {
      const sn = Math.sin(q.a); if (front ? sn < 0 : sn >= 0) continue;
      const tt = (q.r - 1.24) / 3.6, dop = .4 + .9 * (.5 - .5 * Math.cos(q.a)), fl = .72 + .28 * Math.sin(now * .005 + q.h * 50);
      c.strokeStyle = gasCol(tt, al * dop * fl * (.95 - tt * .5));
      c.lineWidth = q.lw * R / 50;
      c.beginPath(); c.arc(0, 0, q.r * R, q.a - q.len * (.5 / q.r + .1), q.a); c.stroke();
    }
    c.restore();
  }
  /* dibuja un agujero: c1 = capa de atrás (resplandor, disco trasero, sombra, luz curvada), c2 = capa de enfrente (la franja del disco que cruza por delante) */
  function drawHole(c1, c2, o, now, dt) {
    const age = now - o.t0, out = o.L - age;
    const gq = Math.min(1, age / 340), grow = 1 - Math.pow(1 - gq, 3);
    const cq = out < 380 ? Math.max(0, out / 380) : 1, col = cq * cq * (3 - 2 * cq);
    const s = grow * col, R = o.R * s, al = Math.min(1, s * 1.5), rot = -.2;
    o.cur = R;
    for (const q of o.disk) q.a += q.w * dt;
    for (const q of o.halo) q.a += q.w * dt;
    c1.save(); c1.translate(o.x, o.y);
    if (cq < 1) {                                   // al cerrarse: un pulso fino de luz que se expande
      const k = 1 - cq; c1.globalAlpha = .4 * Math.sin(Math.PI * k); c1.strokeStyle = '#ffeed6'; c1.lineWidth = 1;
      c1.beginPath(); c1.arc(0, 0, o.R * (.5 + k * 4.2), 0, TAU); c1.stroke(); c1.globalAlpha = 1;
    }
    if (R < .6) { c1.restore(); return; }
    let g = c1.createRadialGradient(0, 0, R * .8, 0, 0, R * 9);        // el cielo se oscurece alrededor
    g.addColorStop(0, 'rgba(1,2,8,' + .66 * al + ')'); g.addColorStop(1, 'rgba(1,2,8,0)');
    c1.fillStyle = g; c1.beginPath(); c1.arc(0, 0, R * 9, 0, TAU); c1.fill();
    c1.globalCompositeOperation = 'lighter';
    g = c1.createRadialGradient(0, 0, R, 0, 0, R * 6);
    g.addColorStop(0, 'rgba(255,150,70,' + .2 * al + ')'); g.addColorStop(1, 'rgba(255,120,60,0)');
    c1.fillStyle = g; c1.beginPath(); c1.arc(0, 0, R * 6, 0, TAU); c1.fill();
    c1.rotate(rot);
    diskHalf(c1, o, R, al, false, now);
    c1.globalCompositeOperation = 'source-over';
    c1.fillStyle = 'rgba(0,0,0,' + al + ')'; c1.beginPath(); c1.arc(0, 0, R, 0, TAU); c1.fill();   // la sombra
    c1.globalCompositeOperation = 'lighter';
    /* luz del disco trasero curvada por la gravedad: un arco sobre la sombra (más tenue por debajo) */
    g = c1.createRadialGradient(0, 0, R * .99, 0, 0, R * 1.8);
    g.addColorStop(0, 'rgba(255,240,215,' + .95 * al + ')'); g.addColorStop(.07, 'rgba(255,212,148,' + .55 * al + ')');
    g.addColorStop(.38, 'rgba(255,136,58,' + .17 * al + ')'); g.addColorStop(1, 'rgba(200,70,30,0)');
    c1.fillStyle = g;
    c1.globalAlpha = .42; c1.beginPath(); c1.arc(0, 0, R * 1.8, 0, TAU); c1.arc(0, 0, R * .995, 0, TAU, true); c1.fill();
    c1.save(); c1.beginPath(); c1.rect(-R * 2, -R * 2, R * 4, R * 2); c1.clip();
    c1.globalAlpha = .7; c1.beginPath(); c1.arc(0, 0, R * 1.8, 0, TAU); c1.arc(0, 0, R * .995, 0, TAU, true); c1.fill();
    c1.restore(); c1.globalAlpha = 1;
    c1.lineCap = 'round';
    for (const q of o.halo) {
      const top = Math.sin(q.a) < 0 ? 1 : .38, dop = .5 + .7 * (.5 - .5 * Math.cos(q.a)), fl = .7 + .3 * Math.sin(now * .004 + q.h * 40);
      c1.strokeStyle = gasCol((q.r - 1.05) * .9, al * top * dop * fl * .8);
      c1.lineWidth = q.lw * R / 50;
      c1.beginPath(); c1.arc(0, 0, q.r * R, q.a - q.len * .5, q.a); c1.stroke();
    }
    c1.strokeStyle = 'rgba(255,238,212,' + .28 * al + ')'; c1.lineWidth = 3.4 * R / 50; c1.beginPath(); c1.arc(0, 0, R * 1.03, 0, TAU); c1.stroke();
    c1.strokeStyle = 'rgba(255,244,226,' + .9 * al + ')'; c1.lineWidth = 1.1; c1.beginPath(); c1.arc(0, 0, R * 1.015, 0, TAU); c1.stroke();   // anillo de fotones
    c1.restore();
    if (c2) {
      c2.save(); c2.translate(o.x, o.y);
      c2.fillStyle = 'rgba(0,0,0,' + al + ')'; c2.beginPath(); c2.arc(0, 0, R * .995, 0, TAU); c2.fill();      // la sombra tapa lo que cruza el horizonte
      c2.strokeStyle = 'rgba(255,244,226,' + .9 * al + ')'; c2.lineWidth = 1.1; c2.beginPath(); c2.arc(0, 0, R * 1.015, 0, TAU); c2.stroke();
      c2.rotate(rot); c2.globalCompositeOperation = 'lighter'; diskHalf(c2, o, R, al, true, now); c2.restore();
    }
  }
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  function frame(now) {
    const dt = Math.min(40, now - last) / 16.7; last = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    if (ctx2) { ctx2.setTransform(dpr, 0, 0, dpr, 0, 0); ctx2.clearRect(0, 0, W, H); }
    holes = holes.filter(o => now - o.t0 < o.L);
    for (const o of holes) drawHole(ctx, ctx2, o, now, dt);
    if (!holes.length && cv2) { cv2.remove(); cv2 = ctx2 = null; }
    pts = pts.filter(p => now - p.t < 280);
    ctx.lineCap = 'round';
    for (let i = 1; i < pts.length; i++) {          // cola del cursor: más fina y tenue cuanto más vieja
      const a = pts[i - 1], b = pts[i], k = 1 - (now - b.t) / 280;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = 'rgba(16,18,48,' + (.12 * k) + ')'; ctx.lineWidth = 4.5 * k + 1; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,232,190,' + (.9 * k * k) + ')'; ctx.lineWidth = 2.4 * k + .3; ctx.stroke();
    }
    ctx.globalCompositeOperation = 'lighter';
    parts = parts.filter(p => (p.l -= 16.7 * dt) > 0);
    for (const p of parts) {                         // motas de luz: puntos finos con una estela corta
      const f = Math.pow(.9, dt); p.vx *= f; p.vy *= f; p.x += p.vx * dt; p.y += p.vy * dt;
      const k = p.l / p.L; ctx.globalAlpha = k * k; ctx.strokeStyle = p.c; ctx.lineWidth = p.r * (.45 + .55 * k);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 2.8, p.y - p.vy * 2.8); ctx.stroke();
    }
    rings = rings.filter(r => (r.l -= 16.7 * dt) > 0);
    for (const r of rings) { const k = 1 - r.l / 380, e = 1 - Math.pow(1 - k, 3); ctx.globalAlpha = (1 - k) * (1 - k) * .55; ctx.strokeStyle = '#fff1d6'; ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(r.x, r.y, 3 + e * 24, 0, TAU); ctx.stroke(); }
    flares = flares.filter(f => (f.l -= 16.7 * dt) > 0);
    for (const f of flares) {                        // destello de lente: una cruz de luz muy fina que se apaga rápido
      const k = 1 - f.l / 320, a = (1 - k) * (1 - k), len = 13 + k * 13;
      ctx.globalAlpha = a;
      let g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 9); g.addColorStop(0, 'rgba(255,246,228,.75)'); g.addColorStop(1, 'rgba(255,226,166,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, 9, 0, TAU); ctx.fill();
      g = ctx.createLinearGradient(f.x - len, 0, f.x + len, 0); g.addColorStop(0, 'rgba(255,240,214,0)'); g.addColorStop(.5, 'rgba(255,250,240,.95)'); g.addColorStop(1, 'rgba(255,240,214,0)');
      ctx.fillStyle = g; ctx.fillRect(f.x - len, f.y - .5, len * 2, 1);
      g = ctx.createLinearGradient(0, f.y - len * .7, 0, f.y + len * .7); g.addColorStop(0, 'rgba(255,240,214,0)'); g.addColorStop(.5, 'rgba(255,250,240,.9)'); g.addColorStop(1, 'rgba(255,240,214,0)');
      ctx.fillStyle = g; ctx.fillRect(f.x - .5, f.y - len * .7, 1, len * 1.4);
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (pts.length > 1 || parts.length || rings.length || flares.length || holes.length) raf = requestAnimationFrame(frame); else { raf = 0; ctx.clearRect(0, 0, W, H); }
  }
  function move(e) {
    if (e.pointerType === 'touch' || off()) return;
    const p = pts[pts.length - 1];
    pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 9 && Math.random() < .4)
      parts.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - .5) * .9, vy: (Math.random() - .5) * .9, r: .7 + Math.random() * .8, l: 420, L: 420, c: Math.random() < .5 ? '#ffffff' : '#ffe2a6' });
    kick();
  }
  function down(e) {
    S.lp = { x: e.clientX, y: e.clientY, t: performance.now() };
    if (e.button || off()) return;
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * TAU, v = 1.4 + Math.random() * 3.6, L = 280 + Math.random() * 340;
      parts.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: .7 + Math.random() * 1.1, l: L, L, c: i % 3 ? '#ffffff' : '#ffe2a6' });
    }
    flares.push({ x: e.clientX, y: e.clientY, l: 320 }); rings.push({ x: e.clientX, y: e.clientY, l: 380 }); kick();
  }
  const click = () => { if (!document.body.classList.contains('adm-open')) Snd.chime(); };
  return {
    /* abre un agujero negro en (x,y) que vive L ms; devuelve el objeto (su radio actual está en .cur) */
    hole(x, y, L) {
      if (!cv || off()) return null;
      if (!cv2) { cv2 = h('canvas', { id: 'fx2', 'aria-hidden': 'true' }); ctx2 = cv2.getContext('2d'); document.body.append(cv2); size(); }
      const o = newHole(x, y, L || 1700); holes.push(o); kick(); return o;
    },
    start() {
      if (cv) return;
      cv = h('canvas', { id: 'fx', 'aria-hidden': 'true' }); ctx = cv.getContext('2d'); document.body.append(cv); size();
      addEventListener('resize', size); addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', down, { passive: true });
      document.addEventListener('click', click, true);
    },
    stop() {
      if (!cv) return;
      cancelAnimationFrame(raf); raf = 0; pts = []; parts = []; rings = []; flares = []; holes = []; cv.remove(); cv = null;
      if (cv2) { cv2.remove(); cv2 = ctx2 = null; }
      document.removeEventListener('click', click, true);
      removeEventListener('resize', size); removeEventListener('pointermove', move); removeEventListener('pointerdown', down);
    },
  };
})();

/* ---------- vista pública ---------- */
const paras = t => String(t || '').split(/\n\s*\n/).filter(x => x.trim()).map(p => {
  const el = h('p'); p.split('\n').forEach((l, i) => { if (i) el.append(h('br')); el.append(l); }); return el;
});
const visibleSections = () => S.config.sections.filter(s => !s.hidden || S.canEdit);
const itemsOf = sid => S.items.filter(i => i.section === sid && (!i.hidden || S.canEdit)).sort((a, b) => (a.order || 0) - (b.order || 0));
const vt = fn => { if (document.startViewTransition && !reduce.matches) { try { document.startViewTransition(fn); return; } catch {} } fn(); };
const setHash = hs => { try { history.replaceState(null, '', hs ? '#' + hs : location.pathname + location.search); } catch {} };

function setLang(l) {
  S.lang = l; try { localStorage.setItem('pf-lang', l); } catch {}
  vt(render);
}
function setMode(m) {
  if (m === S.mode) return;
  S.mode = S.modeChosen = m; try { localStorage.setItem('pf-mode', m); } catch {}
  setHash(m === 'formal' ? 'sobrio' : '');
  vt(render);
}
function linkList(links, cls) {
  return h('ul', { class: cls }, links.filter(l => l.url || S.canEdit).map(l => {
    const href = safeUrl(l.url, l.type), mail = href.startsWith('mailto:');
    const label = L(l.label) || (mail ? href.slice(7) : L(LINK_TYPES[l.type] || LINK_TYPES.web));
    return h('li', {}, h('a', {
      href: href || null, target: href && !mail ? '_blank' : null, rel: 'noopener noreferrer', class: href ? null : 'todo', 'data-todo': T('nolink'),
      onclick: mail ? () => { try { navigator.clipboard.writeText(href.slice(7)).then(() => toast(T('copied')), () => {}); } catch {} } : null,
    }, icon(l.type), h('span', {}, label)));
  }));
}
function cover(it, cls = 'cv') {
  const src = it.cover && assetUrl(it.cover);
  return src ? h('img', { class: cls, src, alt: '', loading: 'lazy', draggable: 'false' }) : h('div', { class: cls + ' ph', 'aria-hidden': 'true' });
}
/* ---------- cerrar una hoja en modo Space: todo cae en espiral a un agujero negro ---------- */
const SW_SEL = '.photo, aside h1, .city, .links li, .toc a, .note-wrap, .folder, .card, .cardopen, .detail, .sec>h2, .draghint, .contact, .cs li, .chips li, .tl>li, .empty, .top, .textsec, footer';
/* piezas visibles de la página: solo las más externas, para que ninguna se mueva dos veces */
function swPieces(app) {
  const all = [...app.querySelectorAll(SW_SEL)], set = new Set(all);
  return all.filter(el => { for (let p = el.parentElement; p && p !== app; p = p.parentElement) if (set.has(p)) return false; return true; })
    .map(el => ({ el, r: el.getBoundingClientRect() }))
    .filter(o => o.r.width > 0 && o.r.height > 0 && o.r.bottom > -60 && o.r.top < innerHeight + 60);
}
const swNear = (r, x, y) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
/* cada carácter visible de un elemento con su posición exacta en pantalla (solo se lee, no se toca la página) */
function swLetters(el) {
  const out = [], walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const text = node.nodeValue, parent = node.parentElement;
    if (!parent || !text.trim() || text.length > 320) continue;
    const cs = getComputedStyle(parent);
    if (cs.opacity === '0' || cs.visibility === 'hidden') continue;
    for (let i = 0; i < text.length; i++) {
      if (/\s/.test(text[i])) continue;
      const rg = document.createRange(); rg.setStart(node, i); rg.setEnd(node, i + 1);
      const rc = rg.getClientRects()[0];
      if (!rc || rc.width <= 0 || rc.height <= 0 || rc.bottom < -20 || rc.top > innerHeight + 20) continue;
      out.push({ ch: text[i], rect: rc, cs, parent });
    }
  }
  return out;
}
/* matriz que lleva un rectángulo w×h a un cuadrilátero cualquiera (esquinas: arriba-izq, arriba-der, abajo-der, abajo-izq); '' si no se puede */
function swQuad(w, h, x0, y0, x1, y1, x2, y2, x3, y3) {
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1; if (Math.abs(den) < 1e-6) return '';
  const g = (sx * dy2 - dx2 * sy) / den, k = (dx1 * sy - sx * dy1) / den;
  if (!(1 + g > .06 && 1 + k > .06 && 1 + g + k > .06)) return '';
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  if (!(a * e - b * d > 1e-4)) return '';
  return 'matrix3d(' + a / w + ',' + d / w + ',0,' + g / w + ',' + b / h + ',' + e / h + ',0,' + k / h + ',0,0,1,0,' + x0 + ',' + y0 + ',0,1)';
}
/* parte una pieza grande en una malla de celdas (copias recortadas) para poder deformarla por zonas, como un fluido */
function swMesh(o, m, layer) {
  const el = o.el, W = el.offsetWidth, H = el.offsetHeight; if (!W || !H) return null;
  const n = Math.max(3, Math.min(8, Math.round(W / 95))), q = Math.max(3, Math.min(6, Math.round(H / 95))), cw = W / n, ch = H / q;
  const cx = o.r.left + o.r.width / 2, cy = o.r.top + o.r.height / 2, A = m ? m.a : 1, B = m ? m.b : 0, C = m ? m.c : 0, D = m ? m.d : 1;
  const pts = [];
  for (let j = 0; j <= q; j++) for (let i = 0; i <= n; i++) { const lx = i * cw - W / 2, ly = j * ch - H / 2; pts.push({ x: cx + A * lx + C * ly, y: cy + B * lx + D * ly }); }
  const proto = el.cloneNode(true);
  proto.removeAttribute('id'); proto.setAttribute('inert', '');
  Object.assign(proto.style, { position: 'absolute', margin: '0', boxSizing: 'border-box', width: W + 'px', height: H + 'px', maxWidth: 'none', transform: 'none', translate: 'none', rotate: 'none', scale: 'none', animation: 'none', transition: 'none', pointerEvents: 'none' });
  const cells = [];
  for (let j = 0; j < q; j++) for (let i = 0; i < n; i++) {
    const c = proto.cloneNode(true); c.style.left = -i * cw + 'px'; c.style.top = -j * ch + 'px';
    const wrap = h('div', { class: 'sw-cell', style: { width: cw + .8 + 'px', height: ch + .8 + 'px' } }, c);
    layer.append(wrap);
    cells.push({ node: wrap, a: j * (n + 1) + i, b: j * (n + 1) + i + 1, c: (j + 1) * (n + 1) + i + 1, d: (j + 1) * (n + 1) + i, dead: false });
  }
  return { el, pts, cells, cw, ch };
}
/* si algo falla a media animación, la página vuelve a su estado normal en vez de quedarse a medias */
function swReset(app) {
  const l = $('#swallow-fx'); if (l) l.remove();
  app.querySelectorAll('.sw-notext').forEach(e => e.classList.remove('sw-notext'));
  app.querySelectorAll(SW_SEL).forEach(e => ['visibility', 'transform', 'opacity', 'transition', 'will-change'].forEach(p => e.style.removeProperty(p)));
  app.classList.remove('suck');
}
function swallow(done) {
  try { return swallowRun(done); } catch { swReset($('#app')); return false; }
}
function swallowRun(done) {
  const app = $('#app');
  if (reduce.matches || S.mode === 'formal' || app.classList.contains('suck')) return false;
  const lp = S.lp && performance.now() - S.lp.t < 900 ? S.lp : null;
  const hx = lp ? lp.x : innerWidth / 2, hy = lp ? lp.y : innerHeight / 2;
  const cand = swPieces(app);
  if (!cand.length) return false;
  const diag = Math.hypot(innerWidth, innerHeight) * .7, TT = 1500, P = 1.5, SW = .5, all = [];
  const pt = (x, y, o) => { o = o || {}; o.x0 = x; o.y0 = y; o.d = Math.hypot(x - hx, y - hy) || 1; o.ph = Math.atan2(y - hy, x - hx); all.push(o); return o; };

  /* 1) las letras: se sueltan del texto y se adelantan a su hoja */
  const layer = h('div', { id: 'swallow-fx', 'aria-hidden': 'true' }), letterBox = h('div'), letters = [], muted = [];
  const groups = new Map();
  cand.forEach(o => swLetters(o.el).forEach(l => {
    let g = groups.get(l.parent); if (!g) groups.set(l.parent, g = { parent: l.parent, list: [], d: Infinity });
    g.list.push(l); g.d = Math.min(g.d, Math.hypot(l.rect.left - hx, l.rect.top - hy));
  }));
  let budget = 320;
  [...groups.values()].sort((a, b) => a.d - b.d).forEach(g => {
    if (g.list.length > budget) return;
    budget -= g.list.length; muted.push(g.parent);
    g.list.forEach(l => {
      const span = h('span', { class: 'sw-letter' }, l.ch), rc = l.rect;
      Object.assign(span.style, { left: rc.left + 'px', top: rc.top + 'px', width: rc.width + 'px', height: rc.height + 'px', lineHeight: rc.height + 'px',
        color: l.cs.color, fontFamily: l.cs.fontFamily, fontSize: l.cs.fontSize, fontWeight: l.cs.fontWeight, fontStyle: l.cs.fontStyle });
      letterBox.append(span);
      letters.push(pt(rc.left + rc.width / 2, rc.top + rc.height / 2, { node: span, lead: 1.3 + Math.random() * .45, hot: false }));
    });
  });
  muted.forEach(el => el.classList.add('sw-notext'));

  /* 2) las piezas: las grandes (hojas, carpetas, fotos) se deforman con malla; las chicas se mueven enteras siguiendo la misma corriente */
  const meshes = [], blocks = [];
  let cellBudget = 150;
  cand.slice().sort((a, b) => swNear(a.r, hx, hy) - swNear(b.r, hx, hy)).forEach(o => {
    const el = o.el, cs = getComputedStyle(el), m = cs.transform && cs.transform !== 'none' ? new DOMMatrixReadOnly(cs.transform) : null;
    if (o.r.width * o.r.height > 15000 && cellBudget > 0 && el.matches('.photo, .folder, .card, .cardopen, .detail, .note-wrap')) {   // solo piezas cuyo aspecto no depende de dónde están en la página
      const ms = swMesh(o, m, layer);
      if (ms) { cellBudget -= ms.cells.length; ms.pts.forEach(p => pt(p.x, p.y, p)); el.style.visibility = 'hidden'; meshes.push(ms); return; }
    }
    const b = pt(o.r.left + o.r.width / 2, o.r.top + o.r.height / 2, { el, bx: m ? m.e : 0, by: m ? m.f : 0, base: m ? ' matrix(' + [m.a, m.b, m.c, m.d, 0, 0].join(',') + ')' : '' });
    if (cs.animationName !== 'none') el.style.animation = 'none';
    el.style.transition = 'none'; el.style.willChange = 'transform, opacity';
    blocks.push(b);
  });
  layer.append(letterBox); document.body.append(layer);
  const DP = Math.pow(Math.max(...all.map(p => p.d)) + 2, P);

  app.classList.add('suck');
  const hole = FX.hole(hx, hy, TT + 420); Snd.suck();
  const start = performance.now();

  /* la corriente: cada punto cae cada vez más rápido (lo cercano se adelanta y se estira) y gira en espiral logarítmica, como agua hacia un desagüe */
  function flow(p, u) {
    const q = Math.pow(p.d, P) - DP * u, r = q > 0 ? Math.pow(q, 1 / P) : 0, th = p.ph + SW * Math.min(3.2, Math.log(p.d / Math.max(r, .5)));
    p.r = r; p.th = th; p.x = hx + Math.cos(th) * r; p.y = hy + Math.sin(th) * r;
  }
  let ended = false;
  function finish() {
    if (ended) return; ended = true;
    layer.remove();
    muted.forEach(el => el.classList.remove('sw-notext'));
    meshes.forEach(ms => ms.el.style.removeProperty('visibility'));
    blocks.forEach(b => ['transform', 'opacity', 'transition', 'will-change'].forEach(p => b.el.style.removeProperty(p)));
    app.classList.remove('suck');
    done();
    /* la vista nueva se materializa desde el punto del agujero hacia afuera, mientras este se cierra */
    swPieces(app).forEach(o => {
      if (!o.el.animate) return;
      o.el.animate([{ opacity: 0, scale: '.93', filter: 'blur(5px)' }, { opacity: 1, scale: '1', filter: 'blur(0px)' }],
        { duration: 520, delay: 60 + Math.min(1, swNear(o.r, hx, hy) / diag) * 300, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  }
  function tick(now) {
    if (ended) return;
    const e = now - start, u = Math.pow(Math.min(1, e / TT), 1.6), R = (hole && hole.cur) || 1;
    try {
    for (const p of letters) {
      if (p.gone) continue;
      flow(p, u * p.lead);
      if (p.r < R * .6) { p.gone = true; p.node.style.opacity = '0'; continue; }
      if (!p.hot && p.r < p.d - 6) { p.hot = true; p.node.classList.add('hot'); }
      const k = p.d / p.r;
      p.node.style.transform = 'translate(' + (p.x - p.x0) + 'px,' + (p.y - p.y0) + 'px) rotate(' + p.th * 57.2958 + 'deg) scale(' + Math.min(3.6, Math.sqrt(k)) + ',' + Math.max(.1, 1 / k) + ') rotate(' + -p.ph * 57.2958 + 'deg)';
    }
    for (const ms of meshes) {
      for (const p of ms.pts) flow(p, u);
      for (const c of ms.cells) {
        if (c.dead) continue;
        const a = ms.pts[c.a], b = ms.pts[c.b], cc = ms.pts[c.c], d = ms.pts[c.d];
        if (Math.max(a.r, b.r, cc.r, d.r) < R * .75) { c.dead = true; c.node.style.display = 'none'; continue; }
        const tf = swQuad(ms.cw, ms.ch, a.x, a.y, b.x, b.y, cc.x, cc.y, d.x, d.y);
        if (tf) { c.node.style.transform = tf; if (c.hid) { c.hid = false; c.node.style.opacity = '1'; } } else if (!c.hid) { c.hid = true; c.node.style.opacity = '0'; }
      }
    }
    for (const b of blocks) {
      if (b.gone) continue;
      flow(b, u);
      const st = b.el.style;
      if (b.r < R * .6) { b.gone = true; st.opacity = '0'; continue; }
      const k = b.d / b.r;
      st.transform = 'translate(' + (b.bx + b.x - b.x0) + 'px,' + (b.by + b.y - b.y0) + 'px) rotate(' + b.th * 57.2958 + 'deg) scale(' + Math.min(5, Math.sqrt(k)) + ',' + Math.max(.03, 1 / k) + ') rotate(' + -b.ph * 57.2958 + 'deg)' + b.base;
    }
    } catch { ended = true; swReset(app); done(); return; }
    if (e < TT + 30) requestAnimationFrame(tick); else finish();
  }
  setTimeout(finish, TT + 2500);        // por si el navegador pausa la animación (pestaña en segundo plano)
  tick(start);
  return true;
}
function lightbox(src, alt) {
  const d = h('dialog', { class: 'lb', onclick: () => d.close(), onclose: () => d.remove() }, h('img', { src, alt: alt || '' }));
  document.body.append(d); d.showModal();
}
/* una habilidad está certificada si tiene imagen del diploma (portada) o un archivo/enlace adjunto */
const hasCert = it => !!(it.cover && assetUrl(it.cover)) || (it.links || []).some(l => { const f = langAsset(l.asset); return (f && assetUrl(f)) || safeUrl(l.url, l.type); });
function certDialog(it) {
  const src = it.cover && assetUrl(it.cover), meta = [L(it.partner), L(it.date)].filter(Boolean).join(' · ');
  const d = h('dialog', { class: 'certd', 'aria-label': T('certOf') + ': ' + L(it.title), onclose: () => d.remove(), onclick: e => { if (e.target === d) d.close(); } },
    h('div', { class: 'paper certp' },
      h('button', { class: 'close', 'aria-label': T('close'), onclick: () => d.close() }, '×'),
      h('p', { class: 'certk' }, h('span', { class: 'ico', html: IC.seal }), T('certOf')),
      h('h3', {}, L(it.title)), meta && h('p', { class: 'date' }, meta),
      src && h('img', { class: 'certi', src, alt: T('certOf') + ': ' + L(it.title), onclick: () => lightbox(src, L(it.title)) }),
      L(it.summary) && h('p', {}, L(it.summary)), itemLinks(it)));
  document.body.append(d); d.showModal(); Snd.open();
}
function mediaEl(b) {
  const src = assetUrl(b.asset), cap = L(b.caption);
  if (!src) return null;
  if (b.kind === 'pdf') return h('div', { class: 'acts mid' }, h('button', { onclick: () => downloadAsset(b.asset, fileName(cap || 'documento') + '.pdf') }, icon('file'), h('span', {}, cap || T('pdf'))));
  return h('figure', {},
    b.kind === 'video' ? h('video', { src, controls: true, preload: 'metadata', playsinline: true }, T('video'))
      : h('img', { src, alt: cap, loading: 'lazy', onclick: () => lightbox(src, cap) }),
    cap && h('figcaption', {}, cap));
}
function itemLinks(it) {
  const rows = (it.links || []).map(l => {
    const label = L(l.label) || L(LINK_TYPES[l.type] || LINK_TYPES.web), inner = [icon(l.type), h('span', {}, label)];
    const file = langAsset(l.asset);
    if (file && assetUrl(file)) return h('button', { onclick: () => downloadAsset(file, fileName(label) + '.pdf') }, inner);
    const href = safeUrl(l.url, l.type);
    if (href) return h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, inner);
    return S.canEdit ? h('a', { class: 'todo' }, inner, h('small', {}, ' (' + T(l.type === 'gallery' || l.type === 'file' ? 'nofile' : 'nolink') + ')')) : null;
  }).filter(Boolean);
  return rows.length ? h('div', { class: 'acts' }, rows) : null;
}
function collabs(it) {
  const cs = (it.collabs || []).filter(c => c && c.name);
  if (!cs.length) return null;
  return h('div', { class: 'collab' }, h('b', {}, T('collabs') + ':'), cs.map(c => {
    const href = safeUrl(c.url);
    const ic = icon(/linkedin\./i.test(href) ? 'linkedin' : /github\./i.test(href) ? 'github' : 'web');
    return href ? h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, ic, h('span', {}, String(c.name))) : h('span', { class: 'c' }, h('span', {}, String(c.name)));
  }));
}
function detail(it, curl) {
  return h('article', { class: 'paper detail' + (curl ? ' curl' : ''), id: 'p-' + it.id, tabindex: '-1' },
    h('button', { class: 'close', 'aria-label': T('close'), onclick: () => toggle(it, false) }, '×'),
    h('h3', {}, L(it.title), it.hidden && [' ', h('span', { class: 'badge' }, T('hidden'))]),
    L(it.date) && h('p', { class: 'date' }, L(it.date)),
    it.cover && mediaEl({ asset: it.cover, kind: 'image', caption: '' }),
    L(it.partner) && h('p', { class: 'partner' }, L(it.partner)),
    (it.blocks || []).map(b => b.type === 'media' ? mediaEl(b) : paras(L(b.text))),
    itemLinks(it), collabs(it));
}
/* carpetas: se arrastran libremente y la que tomas queda encima */
function draggable(el, it) {
  const P = S.pos[it.id] || (S.pos[it.id] = { x: 0, y: 0, z: 0 });
  const apply = () => { el.style.setProperty('--x', P.x + 'px'); el.style.setProperty('--y', P.y + 'px'); if (P.z) el.style.zIndex = P.z; };
  apply();
  let id = null, sx, sy, ox, oy, lx, drag = false, lim;
  el.addEventListener('pointerdown', e => {
    if (e.button || !wide.matches) return;
    id = e.pointerId; sx = lx = e.clientX; sy = e.clientY; ox = P.x; oy = P.y; drag = false;
    const st = el.parentNode.getBoundingClientRect(), r = el.getBoundingClientRect(), m = 70;
    lim = [st.left - m - r.left, st.right + m - r.right, st.top - m - r.top, st.bottom + m - r.bottom];
  });
  el.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    const dx = Math.max(lim[0], Math.min(lim[1], e.clientX - sx)), dy = Math.max(lim[2], Math.min(lim[3], e.clientY - sy));
    if (!drag) {
      if (Math.hypot(e.clientX - sx, e.clientY - sy) < 6) return;
      drag = true; try { el.setPointerCapture(id); } catch {}
      el.classList.add('drag'); P.z = ++S.z; Snd.pick();
    }
    el.style.setProperty('--r', Math.max(-7, Math.min(7, (e.clientX - lx) * .5)) + 'deg'); lx = e.clientX;
    P.x = ox + dx; P.y = oy + dy; apply();
  });
  const end = e => {
    if (e.pointerId !== id) return; id = null;
    if (drag) { el.classList.remove('drag'); el.style.removeProperty('--r'); el._drag = Date.now(); }
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
function folder(it, open, i) {
  const el = h('button', { class: 'folder' + (open ? ' open' : ''), style: { '--i': String(i || 0) }, 'aria-expanded': String(open), onclick: () => {
    if (Date.now() - (el._drag || 0) < 400) return;
    (S.pos[it.id] || (S.pos[it.id] = { x: 0, y: 0, z: 0 })).z = ++S.z;
    toggle(it, !open, el);
  } },
    h('span', { class: 'tab' }, L(it.date) || ' '), h('span', { class: 'back' }), h('span', { class: 'sheet' }),
    h('span', { class: 'front' }, cover(it), h('b', {}, L(it.title)), h('small', {}, L(it.summary)), it.hidden && h('span', { class: 'badge' }, T('hidden'))));
  draggable(el, it);
  return el;
}
function card(it, star) {
  const el = h('button', { class: 'card', 'aria-expanded': 'false', onclick: () => toggle(it, true, el) },
    star && h('span', { class: 'badge feat' }, '★ ' + T('featured')),
    h('h3', {}, L(it.title), it.hidden && [' ', h('span', { class: 'badge' }, T('hidden'))]), cover(it), h('p', {}, L(it.summary)));
  return el;
}
/* intereses como constelación: cada interés es una estrella clickeable con tooltip */
function constellation(its) {
  const rows = []; for (let i = 0; i < its.length; i += 5) rows.push(its.slice(i, i + 5));
  return rows.map(row => {
    const n = row.length, pts = row.map((it, i) => {
      const hs = [...String(it.id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
      return { x: n === 1 ? 50 : 10 + 80 * i / (n - 1), y: Math.max(20, Math.min(76, 32 + (hs % 1000) / 1000 * 28 + (i % 2 ? 14 : -10))) };
    });
    return h('div', { class: 'cs' },
      h('span', { class: 'cs-lines', html: `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')}" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke" stroke-dasharray="2 6"/></svg>` }),
      h('ul', {}, row.map((it, i) => {
        const summary = L(it.summary);
        const li = h('li', { class: (it.featured ? 'big' : '') + (summary ? ' has-tip' : ''), style: { left: pts[i].x + '%', top: pts[i].y + '%' } },
          h('button', { class: 'cs-btn', 'aria-expanded': 'false', onclick: e => {
            e.stopPropagation();
            const open = li.classList.toggle('cs-open');
            li.querySelector('.cs-btn').setAttribute('aria-expanded', String(open));
            Snd.pick && Snd.pick();
            /* cerrar las demás */
            li.parentNode.querySelectorAll('.cs-open').forEach(o => { if (o !== li) { o.classList.remove('cs-open'); o.querySelector('.cs-btn').setAttribute('aria-expanded', 'false'); } });
          }},
            h('span', { class: 'st', html: IC.star }), h('b', {}, L(it.title))),
          summary && h('span', { class: 'cs-tip' }, summary));
        return li;
      })));
  });
}
function sectionNode(sec) {
  const el = h('section', { class: 'sec', id: 'sec-' + sec.id }, h('h2', {}, h('span', {}, L(sec.title)), sec.hidden && h('span', { class: 'badge' }, T('hidden'))));
  if (sec.kind === 'text') { el.append(h('div', { class: 'paper textsec' }, paras(L(sec.body)))); return el; }
  const its = itemsOf(sec.id), openId = S.open[sec.id];
  if (!its.length) { el.append(h('p', { class: 'empty' }, T('empty'))); return el; }
  if (sec.layout === 'constellation') { el.append(...constellation(its)); return el; }
  if (sec.layout === 'chips') {                  // habilidades: las que tienen diploma o archivo se pueden presionar para ver el certificado
    el.append(h('ul', { class: 'chips' }, its.map(i => hasCert(i)
      ? h('li', { class: 'cert' }, h('button', { title: T('cert'), 'aria-haspopup': 'dialog', onclick: () => certDialog(i) }, h('span', { class: 'ico', html: IC.seal }), h('span', {}, L(i.title))))
      : h('li', {}, L(i.title)))));
    return el;
  }
  if (sec.layout === 'timeline') {
    el.append(h('ol', { class: 'tl' }, its.map(i => {
      const rich = i.cover || (i.blocks || []).length || (i.links || []).length || (i.collabs || []).length, open = i.id === openId;
      const btn = rich && h('button', { class: 'tl-t', 'aria-expanded': String(open), onclick: () => toggle(i, !open, btn) }, L(i.title), h('i', { 'aria-hidden': 'true' }, open ? ' −' : ' +'));
      return h('li', {}, h('span', { class: 'tl-d' }, L(i.date)), h('div', { class: 'tl-b' }, btn || h('b', { class: 'tl-t' }, L(i.title)), L(i.summary) && h('p', {}, L(i.summary)), open && detail(i)));
    })));
    return el;
  }
  const formal = S.mode === 'formal', feat = formal ? [] : its.filter(i => i.featured);
  const rest = formal ? its.slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)) : its.filter(i => !i.featured);
  if (feat.length) {
    el.append(h('div', { class: 'stack' }, feat.map((i, n) => folder(i, i.id === openId, n))));
    const o = feat.find(i => i.id === openId); if (o) el.append(detail(o, true));
  }
  if (rest.length) {
    const o = rest.find(i => i.id === openId);
    el.append(h('div', { class: 'cards' }, o && h('div', { class: 'cardopen' }, detail(o)), rest.filter(i => i !== o).map(i => card(i, formal && i.featured))));
  }
  return el;
}
function refreshSection(id) {
  const sec = S.config.sections.find(s => s.id === id), old = document.getElementById('sec-' + id);
  if (sec && old) { const n = sectionNode(sec); old.replaceWith(n); return n; }
}
function toggle(it, open, from) {
  const pre = S.mode === 'formal' ? 'fp-' : 'p-';
  if (!open) {
    const el = document.getElementById('p-' + it.id);
    const fin = (back) => {
      if (S.open[it.section] !== it.id) return;
      S.open[it.section] = null; const sec = refreshSection(it.section);
      if (back === true && sec) { const r = sec.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .55) window.scrollTo({ top: scrollY + r.top - 24, behavior: 'instant' }); }   // de vuelta donde estaba la carpeta
    };
    setHash(S.mode === 'formal' ? 'sobrio' : '');
    if (swallow(() => fin(true))) return;
    if (el && !reduce.matches) { el.classList.add('out'); setTimeout(fin, 190); } else fin();
    return;
  }
  const fr = from && from.getBoundingClientRect();
  Snd.open();
  S.open[it.section] = it.id; refreshSection(it.section);
  const el = document.getElementById('p-' + it.id);
  if (el) {
    if (fr) { const r = el.getBoundingClientRect(); el.style.transformOrigin = Math.max(0, Math.min(100, (fr.left + fr.width / 2 - r.left) / r.width * 100)) + '% 0'; }
    el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'nearest' }); el.focus({ preventScroll: true });
  }
  setHash(pre + it.id);
}
function route() {
  const hs = (location.hash || '').slice(1), m = /^(f?)p-(.+)$/.exec(hs);
  const want = SOBER.test(hs) || (m && m[1]) ? 'formal' : hs === 'space' ? 'sci' : null;
  if (want && want !== S.mode) { S.mode = S.modeChosen = want; render(); }
  if (!m) return;
  const it = S.items.find(i => i.id === m[2] && (!i.hidden || S.canEdit)); if (!it) return;
  if (S.open[it.section] !== it.id) { S.open[it.section] = it.id; refreshSection(it.section); }
  const el = document.getElementById('p-' + it.id); if (el) el.scrollIntoView({ block: 'start' });
}
function cvButton() {
  const cv = S.config.cv, c = (cv[S.lang].asset || cv[S.lang].url) ? cv[S.lang] : cv[S.lang === 'es' ? 'en' : 'es'];
  const inner = [icon('download'), T('cv')];
  if (c.asset && assetUrl(c.asset)) return h('button', { class: 'cta', onclick: () => downloadAsset(c.asset, 'CV-' + fileName(S.config.profile.name).replace(/\s+/g, '-') + '-' + (c === cv.en ? 'EN' : 'ES') + '.pdf') }, inner);
  if (safeUrl(c.url)) return h('a', { class: 'cta', href: safeUrl(c.url), target: '_blank', rel: 'noopener noreferrer' }, inner);
  return S.canEdit ? h('div', { class: 'cta todo' }, T('cvtodo')) : null;
}
function logoEl(p) {
  if (p.showLogo === false) return null;
  let src, chip = false;
  if (S.mode === 'formal') src = imgSrc(p.logo, 'img/logo.png');
  else if (p.logoDark && assetUrl(p.logoDark)) src = assetUrl(p.logoDark);
  else if (p.logo && assetUrl(p.logo)) { src = assetUrl(p.logo); chip = true; }   // logo propio sin versión clara
  else src = 'img/logo-light.png';
  return h('img', { class: 'logo' + (chip ? ' chip' : ''), src, alt: L(p.school) });
}
function render() {
  const c = S.config, p = c.profile, app = $('#app'), formal = S.mode === 'formal';
  document.documentElement.lang = S.lang;
  document.title = T('titleOf')(String(p.name));
  document.body.classList.toggle('formal', formal); document.body.classList.toggle('sci', !formal);
  if (formal) { Sky.stop(); FX.stop(); } else { Sky.start(); FX.start(); }
  const banner = h('div', { class: 'banner', style: { backgroundImage: `url("${imgSrc(p.banner, 'img/banner.jpg')}")` } });
  const top = h('header', { class: 'top' }, logoEl(p));
  const dock = h('div', { class: 'dock' },
    h('div', { class: 'lang', role: 'group', 'aria-label': 'Idioma / Language' }, ['es', 'en'].map(l => h('button', { 'aria-pressed': String(S.lang === l), onclick: () => setLang(l) }, l.toUpperCase()))),
    !formal && h('button', { class: 'snd', 'aria-label': T(Snd.on ? 'soundOff' : 'soundOn'), title: T(Snd.on ? 'soundOff' : 'soundOn'), 'aria-pressed': String(Snd.on), onclick: () => { Snd.toggle(); render(); } }, icon(Snd.on ? 'sound' : 'mute')),
    h('button', { class: 'mode', 'aria-label': T(formal ? 'toSpace' : 'toSober'), title: T(formal ? 'toSpace' : 'toSober'), onclick: () => setMode(formal ? 'sci' : 'formal') }, icon(formal ? 'star' : 'sober'), h('span', {}, T(formal ? 'sci' : 'formal'))));
  const ui = $('#ui') || document.body.appendChild(h('div', { id: 'ui' }));
  if (!S.ready) { app.replaceChildren(banner, top, h('p', { class: 'loading' }, T('loading'))); ui.replaceChildren(dock); return; }
  if (S.first && !formal && !reduce.matches) { document.body.classList.add('intro'); setTimeout(() => document.body.classList.remove('intro'), 1800); }
  const secs = visibleSections();
  const note = h('div', { class: 'note-wrap' }, h('span', { class: 's3' }), h('span', { class: 's2' }),
    h('article', { class: 'note' },
      h('header', {}, L(p.headline) && h('p', { class: 'hl' }, L(p.headline)), L(p.school) && h('p', { class: 'sch' }, L(p.school))),
      h('div', { class: 'bio' }, paras(L(p.bio))), L(p.signature) && h('p', { class: 'sig' }, L(p.signature)), h('span', { class: 'ring' })),
    h('span', { class: 'tape' }));
  const contact = h('section', { class: 'contact', id: 'contacto' }, h('h2', {}, h('span', {}, T('contact'))), linkList(c.links, 'links'), h('div', {}, cvButton()));
  app.replaceChildren(...[banner, top,
    S.note && h('p', { class: 'notice' }, h('span', {}, S.note)),
    h('div', { class: 'layout' },
      h('aside', {},
        !p.photoHidden && h('div', { class: 'photo' }, h('img', { src: imgSrc(p.photo, 'img/photo.jpg'), alt: String(p.name) })),
        h('h1', {}, String(p.name)),
        L(p.city) && h('p', { class: 'city' }, T('city') + ': ' + L(p.city)),
        linkList(c.links, 'links'),
        h('nav', { class: 'toc', 'aria-label': T('sections') }, secs.map(s => h('a', { href: '#sec-' + s.id }, L(s.title))), h('a', { href: '#contacto' }, T('contact')))),
      h('main', {}, note, secs.map(sectionNode), contact, h('footer', {}, '© ' + new Date().getFullYear() + ' ' + String(p.name)))),
  ].filter(Boolean));
  ui.replaceChildren(...[dock, S.canEdit && h('button', { class: 'fab', onclick: () => window.PFAdmin && window.PFAdmin.open() }, icon('edit'), T('edit'))].filter(Boolean));
  S.first = false;
}

/* ---------- carga ---------- */
const withTimeout = (p, ms) => Promise.race([p, sleep(ms).then(() => { throw new Error('timeout'); })]);
/* lo guardado puede venir incompleto o con forma rara: se corrige al leerlo para que nunca tumbe la página */
const objArr = a => Array.isArray(a) ? a.filter(x => x && typeof x === 'object') : [];
function fixItem(i) {
  i.order = Number(i.order) || 0; i.cover = okId(i.cover) ? i.cover : null;
  i.blocks = objArr(i.blocks); i.links = objArr(i.links); i.collabs = objArr(i.collabs);
  return i;
}
const docs = q => q.docs.map(d => ({ ...clone(d.data()), id: d.id })).filter(i => typeof i.section === 'string').map(fixItem);
async function load() {
  const [c, q] = await Promise.all([S.db.doc('site/config').get(), S.db.collection('items').limit(1000).get()]);
  const items = docs(q);
  if (c.exists) { S.config = normalize(clone(c.data())); S.items = items; }
  else if (items.length) S.items = items;
  else S.unseeded = true;
  if (!S.unseeded) items.forEach(i => { S.home[i.id] = false; });
  if (S.canEdit && !S.unseeded) {
    try {   // borradores y secciones ocultas: solo quien edita puede leerlos
      const [f, pv, dq] = await Promise.all([S.db.doc('admin/files').get(), S.db.doc('admin/private').get(), S.db.collection('admin/drafts/items').limit(1000).get()]);
      if (f.exists) S.files = { names: {}, types: {}, ...clone(f.data()) };
      if (pv.exists) for (const s of (clone(pv.data()).sections || []).sort((a, b) => a._i - b._i)) {
        const { _i, ...sec } = s; if (typeof sec.id !== 'string' || S.config.sections.some(x => x.id === sec.id)) continue;
        S.config.sections.splice(Math.min(_i >>> 0, S.config.sections.length), 0, { ...sec, hidden: true });
      }
      for (const d of docs(dq)) if (!S.items.some(i => i.id === d.id)) { S.items.push(d); S.home[d.id] = true; }
    } catch {}
  }
}
async function init() {
  window.addEventListener('hashchange', route);
  const go = () => { S.mode = S.modeChosen || S.config.defaultMode || 'sci'; S.ready = true; render(); route(); };
  if (SNAP) { S.config = normalize(SNAP.config); S.items = (Array.isArray(SNAP.items) ? SNAP.items : []).filter(i => i && typeof i === 'object' && typeof i.id === 'string' && typeof i.section === 'string').map(fixItem); S.files.types = SNAP.types || {}; return go(); }
  if (!window.claude || !window.claude.use) return go();
  S.mode = S.modeChosen || 'sci'; render();
  const [db, user, assets, downloads, sample] = await Promise.all(['db', 'user', 'assets', 'downloads', 'sample'].map(n => window.claude.use(n).catch(() => null)));
  Object.assign(S, { db, user, assets, downloads, sample });
  try { S.canEdit = !!(db && user && await user.canEdit()); } catch { S.canEdit = false; }
  if (db) { try { await withTimeout(load(), 10000); } catch { S.note = T('offline'); S.canEdit = false; } }
  go();
}

window.PF = { fixItem, S, h, $, clone, sleep, L, T, icon, uid, toast, render, normalize, assetUrl, imgSrc, okId, saveFile, EXT, LINK_TYPES, DEFAULT };
init();
})();
