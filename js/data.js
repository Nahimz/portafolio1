const LINKS = {
  email: 'nahimchavez7@gmail.com',
  tel: '51972046996',
  linkedin: 'https://www.linkedin.com/in/nahimchavez',
  github: 'https://github.com/Nahimz',
  cv: 'assets/cv/Nahim_Chavez_CV.pdf'
};

const THEMES = {
  'Negro':      ['#2c2c30','#18181b','#0d0d0f','#141416','#2c2c30','#1c1c1f','#7d7d84','#050506','#1e1e21','#121214'],
  'Plata':      ['#fafbfc','#dfe1e5','#bfc2c8','#c4c7cc','#ffffff','#e4e6ea','#8a8d93','#a9acb2','#eef0f3','#d9dbdf'],
  'Rojo':       ['#e04848','#b01e25','#701015','#86141a','#c42a30','#951a1f','#ffd9d9','#4a0709','#a8191f','#7a1015'],
  'Azul noche': ['#3a5788','#1f3257','#0f1a33','#18284a','#2b426c','#1d2f52','#bcd0f5','#08101f','#22375e','#152443'],
  'Menta':      ['#c4f3df','#8fdcbc','#5bb894','#6cc4a0','#effff7','#c3efdd','#2f7a5d','#4d9c7e','#ade8cf','#8ad5b6'],
  'Dorado':     ['#f6e3b4','#d9b874','#a8853f','#b8934c','#fbf0d2','#e6cf96','#7a5b1c','#8f6d2d','#eedcaa','#d8bd7c']
};
const VARS = ['b1','b2','b3','edge','k1','k2','kt','ks','p1','p2'];
let theme = 'Negro';
function setTheme(t) {
  theme = t; THEMES[t].forEach((v, i) => document.body.style.setProperty('--' + VARS[i], v));
  if (stack) render();
}

const cover = (it) => `<div class="art" style="--c:${it.c}"><span>${it.t}</span><img src="${it.img}" alt="" onerror="this.remove()"></div>`;
const tags = (a) => `<div class="tags">${a.map(x => `<span>${x}</span>`).join('')}</div>`;
const proj = (t, y, stack, d, file, c) => {
  const it = { t, y, sub: stack.slice(0, 2).join(' · '), img: 'assets/covers/projects/' + file, c };
  it.html = `<div class="cv big">${cover(it)}</div><h3>${t}</h3><p class="meta">${y}</p>${tags(stack)}<p>${d}</p>`;
  return it;
};
const song = (t, artist, slug, c) => ({ t, sub: artist, img: 'assets/covers/music/' + slug + '.jpg', file: 'assets/music/' + slug + '.mp3', c });
const page = (t, html) => ({ t, html });
const link = (t, fn) => ({ t, act: fn });

const TABS = [
  page('Inicio', `<h3>Nahim Chavez</h3><p class="meta">Estudiante de Ingeniería de Sistemas e Informática · 8.º ciclo, UCH</p>
    <p>Construyo sistemas web completos: desde el modelo de datos y las reglas de negocio en SQL Server hasta interfaces responsivas.</p>
    ${tags(['C#', 'JavaScript', 'ASP.NET', 'SQL Server', 'Bootstrap 5', 'Git'])}
    <p>Sube a las pestañas con ▲ y mira mis proyectos. Y en Música, las canciones que suenan mientras programo.</p>`),
  { t: 'Proyectos', flow: true, items: [
    proj('MasterGame', 2026, ['C#', 'ASP.NET Web Forms', 'ADO.NET', 'SQL Server', 'Bootstrap 5'], 'Sistema web de reservas de equipos y eventos gamer con tres roles y permisos por página. Disponibilidad automática por fecha y horario, entrega en local o a domicilio, pagos, boleta con IGV y reportes. Modelo de 12 tablas con procedimientos almacenados y transacciones. Seguridad: SHA-256 con sal, consultas parametrizadas y protección XSS.', 'mastergame.jpg', '#6d3cf0'),
    proj('Spinosaurus', 2026, ['HTML5', 'CSS3', 'JavaScript'], 'Sitio educativo responsivo con línea de tiempo de descubrimientos, galería con lightbox, mapa animado y reproductor de música propio.', 'spinosaurus.jpg', '#1f8a5b'),
    proj('Tolbrín Web', 2026, ['HTML', 'CSS', 'JavaScript'], 'Sitio corporativo responsivo para un distribuidor oficial, con catálogo, cobertura e integración con WhatsApp.', 'tolbrin.jpg', '#e0762a'),
    proj('Viddown', 2025, ['Python'], 'Programa de escritorio para descargar videos de YouTube en 1080p con audio.', 'viddown.jpg', '#c4302b'),
    proj('CRUD de reservas', 2024, ['HTML', 'JavaScript', 'Bootstrap'], 'Aplicación para gestionar reservas de actividades culturales universitarias.', 'crud-reservas.jpg', '#2b6cc4')
  ]},
  { t: 'CV', items: [
    page('Perfil', `<h3>Perfil</h3><p>Conocimientos en desarrollo web, bases de datos relacionales y programación en C# y JavaScript. He desarrollado una plataforma de reservas con roles de usuario, reglas de negocio en SQL Server y medidas de seguridad. Experiencia en atención al cliente y soporte técnico básico.</p>`),
    page('Formación', `<h3>Universidad de Ciencias y Humanidades</h3><p class="meta">2023 – 2028 · 8.º ciclo</p><p>Ingeniería de Sistemas e Informática</p><h3>ICPNA</h3><p class="meta">2024 – 2025</p><p>Inglés, nivel intermedio</p>`),
    page('Experiencia', `<h3>Samusa Group</h3><p class="meta">Sep. 2025 – Oct. 2026 · Atención al cliente y soporte técnico</p><p>Soporte de primer nivel en equipos y conexión; ayudé a resolver fallos del software de gestión.</p>
      <h3>Madame Crepe</h3><p class="meta">Ene. 2025 – Mar. 2025 · Atención al cliente y soporte técnico</p><p>Resolví incidencias de conexión y red en los equipos del local.</p>
      <h3>A&amp;G Chavez Asesores</h3><p class="meta">2022 – 2023 · Asistente contable</p><p>Apoyo con el sistema de SUNAT y la organización de documentación contable.</p>`),
    page('Habilidades', `<h3>Lenguajes</h3>${tags(['C#', 'JavaScript', 'Java', 'Python', 'PHP'])}<h3>Web y backend</h3>${tags(['HTML5', 'CSS3', 'Bootstrap 5', 'ASP.NET Web Forms', 'ADO.NET'])}<h3>Bases de datos</h3>${tags(['SQL Server', 'MySQL', 'PostgreSQL', 'MariaDB', 'MongoDB'])}<h3>Herramientas</h3>${tags(['Git', 'GitHub', 'Visual Studio', 'VS Code'])}`),
    link('Descargar CV (PDF)', () => window.open(LINKS.cv, '_blank'))
  ]},
  { t: 'Contacto', items: [
    link('Email', () => location.href = 'mailto:' + LINKS.email),
    link('WhatsApp', () => window.open('https://wa.me/' + LINKS.tel, '_blank')),
    link('LinkedIn', () => window.open(LINKS.linkedin, '_blank')),
    link('GitHub', () => window.open(LINKS.github, '_blank'))
  ]},
  { t: 'Música', flow: true, music: true, items: [
    song('Entombed', 'Deftones', 'entombed', '#3b4656'),
    song("DON'T BE DUMB / TRIP BABY", 'A$AP Rocky', 'dont-be-dumb-trip-baby', '#5c1f22'),
    song('Trife Life', 'Mobb Deep', 'trife-life', '#4d4236')
  ]},
  { t: 'Temas', items: Object.keys(THEMES).map(t => ({ t, theme: true, act: () => setTheme(t) })) }
];
