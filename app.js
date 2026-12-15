/* =====================================================================
   Lógica compartida de las 3 propuestas. Todo lo editable está en CONFIG.
   ===================================================================== */
{
const CONFIG = {
  nombre: 'Wen',
  fechaISO: '2027-01-02T12:00:00-06:00',
  finISO: '2027-01-02T20:00:00-06:00',            // hora estimada de fin, solo para el calendario
  lugar: 'Balneario Agua Azul',
  direccion: 'Copándaro de Galeana 15, 58872 San Agustín del Maíz, Mich.',
  mapsUrl: 'https://maps.app.goo.gl/4RErCca4poktkPVJ7',
  wazeUrl: 'https://waze.com/ul?q=' + encodeURIComponent('Balneario Agua Azul, San Agustín del Maíz, Michoacán') + '&navigate=yes',
  restauranteUrl: 'https://maps.app.goo.gl/HXxQTi4LpJdNtAz6A',
  spotifyUrl: 'https://open.spotify.com/playlist/3qYgsZdPOzM5g93Qz8uiuT?si=0NqKSjj0ScGfcdiFI6nqkg&utm_source=copy-link&pt=0e7b1a883ecf65eb8151e136553ca5bd&pi=6GxJGe5NSjK-X&sci=spotify%3Acard-config%3A0fmt8db0NgTUjEkk8JehXs',   // link de "Invitar colaboradores" (15 dic 2026; vence en 7 días)
  limiteISO: '2026-12-26T23:59:59-06:00',
  whatsapp: '5214451220461', telTexto: '445 122 0461',
  sheetsUrl: 'https://script.google.com/macros/s/AKfycbxtaPM2zrth-2oSeHQ2aKlQV-GEGmQi2Hd8YtgbvTbUXr0ZCZ0o9Owe2jZYALmuQN5uaQ/exec',
  musica: window.MUSICA || ''                     // canción de fondo (la define cada página)
};
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const set = (sel, fn) => { const e = $(sel); if (e) fn(e); };

// Saludo personalizado: ...?para=Ana%20y%20Luis
let invitado = '';
try { invitado = (new URLSearchParams(location.search).get('para') || '').trim().slice(0, 60); } catch (e) {}
// Plural automático: "Familia ...", "Los ...", "Ana y Luis"
const plural = /^(familia|fam\.?|los|las)\s/i.test(invitado) || /\s(y|e)\s/i.test(invitado);
if (invitado && plural) {
  const cambios = [
    ['queremos que estés ahí', 'queremos que estén ahí'],
    ['Trae lo tuyo', 'Traigan lo suyo'],
    ['Lo que te haga brindar', 'Lo que les haga brindar'],
    ['si puedes, trae algo', 'si pueden, traigan algo'],
    ['¿Nos acompañas?', '¿Nos acompañan?'],
    ['¿Alguien te acompaña?', '¿Cuántos vienen?'],
    ['¿Quién te acompaña?', '¿Quiénes vienen? (opcional)'],
    ['Tu nombre', 'Nombre de quien confirma'],
    ['Sí, ahí estaré', 'Sí, ahí estaremos'],
    ['No podré ir', 'No podremos ir'],
    ['Voy sola/o', 'Solo yo'],
    ['Voy en pareja', 'Somos 2'],
    ['Voy con alguien más', 'Somos más de 2']
  ];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let t;
  while ((t = w.nextNode())) {
    let v = t.nodeValue;
    cambios.forEach(([de, a]) => { if (v.includes(de)) v = v.split(de).join(a); });
    if (v !== t.nodeValue) t.nodeValue = v;
  }
  // "tienes" -> "tienen" en las letras recortadas de la portada
  set('#portada .top .recorte', (r) => {
    const letras = r.querySelector('.pal');
    const ult = letras && letras.lastElementChild;
    if (ult && ult.textContent === 's') ult.textContent = 'n';
    r.setAttribute('aria-label', 'tienen una invitación');
  });
}
if (invitado) {
  set('#saludo', (e) => { e.textContent = invitado + (plural ? ', los esperamos.' : ', te esperamos.'); });
  if (!plural) set('#nombre', (e) => { e.value = invitado; });
  set('#paraPortada', (e) => {
    // Nombre en letras recortadas, como el resto del collage
    const estilos = [
      ["'Abril Fatface',serif", '#f7c9d6', '#1e1b18', -4], ['Bungee,sans-serif', '#1e1b18', '#fff', 3],
      ["'Playfair Display',serif", '#fff', '#c2386f', -2], ["'Courier Prime',monospace", '#f2e0a8', '#1e1b18', 4],
      ['Anton,sans-serif', '#e0457b', '#fff', -3], ["'Abril Fatface',serif", '#cfe3e0', '#1e1b18', 2],
      ['Bungee,sans-serif', '#fff', '#e0457b', -5], ["'Playfair Display',serif", '#f5b7a3', '#1e1b18', 3]
    ];
    const palabras = (invitado + ',').split(/\s+/).filter(Boolean);
    const larga = Math.max(...palabras.map((p) => p.length));
    const fs = Math.max(18, Math.min(34, Math.floor((Math.min(window.innerWidth, 520) * 0.86 / larga - 12) / 0.72)));
    const caja = document.createElement('span');
    caja.className = 'recorte'; caja.setAttribute('role', 'text'); caja.setAttribute('aria-label', invitado + ',');
    let k = 0;
    palabras.forEach((p) => {
      const pal = document.createElement('span'); pal.className = 'pal';
      [...p].forEach((ch) => {
        const [f, bg, c, r] = estilos[(k * 5 + 3) % estilos.length];
        const l = document.createElement('span'); l.className = 'rl';
        l.textContent = (k % 4 === 1 && /[a-záéíóúñ]/.test(ch)) ? ch.toUpperCase() : ch;
        l.style.cssText = `font-family:${f};background:${bg};color:${c};--r:${r}deg;font-size:${fs}px`;
        pal.appendChild(l); k++;
      });
      caja.appendChild(pal);
    });
    e.textContent = ''; e.appendChild(caja); e.hidden = false;
  });
}

// Enlaces del evento
const zulu = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');
set('#btnCal', (a) => { a.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Cumpleaños 30 de ' + CONFIG.nombre) + '&dates=' + zulu(CONFIG.fechaISO) + '/' + zulu(CONFIG.finISO) + '&location=' + encodeURIComponent(CONFIG.lugar + ', ' + CONFIG.direccion) + '&details=' + encodeURIComponent('Lleva traje de baño, toalla y tus bebidas.'); });
set('#btnMaps', (a) => { a.href = CONFIG.mapsUrl; });
set('#btnWaze', (a) => { a.href = CONFIG.wazeUrl; });
set('#btnRest', (a) => { a.href = CONFIG.restauranteUrl; });
if (CONFIG.spotifyUrl) { set('#btnSpotify', (a) => { a.href = CONFIG.spotifyUrl; }); set('#cPlaylist', (e) => { e.hidden = false; }); }
set('#btnWa', (a) => { a.href = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent('¡Hola! Tengo una duda sobre el cumpleaños de ' + CONFIG.nombre + '.'); });
$$('.js-tel').forEach((e) => { e.textContent = CONFIG.telTexto; });

// Cuenta regresiva
const cuenta = $('#cuenta');
const tic = () => {
  let s = Math.max(0, Math.floor((new Date(CONFIG.fechaISO) - new Date()) / 1000));
  const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
  if (cuenta) cuenta.innerHTML = [[d, 'días'], [h, 'horas'], [m, 'min'], [s, 'seg']].map(([v, l]) => '<div><b>' + String(v).padStart(2, '0') + '</b><span>' + l + '</span></div>').join('');
};
tic(); setInterval(tic, 1000);

// Portada: mapa con X
const audio = new Audio();
if (CONFIG.musica) { audio.src = CONFIG.musica; audio.loop = true; }
const btnM = $('#musica');
const suave = () => { audio.volume = 0; const t = setInterval(() => { audio.volume = Math.min(1, audio.volume + .05); if (audio.volume >= 1) clearInterval(t); }, 90); };
set('#cavar', (b) => b.addEventListener('click', () => {
  $('#portada').classList.add('fuera');
  window.scrollTo(0, 0);
  document.documentElement.classList.remove('bloq');
  document.body.classList.add('abierta');
  if (CONFIG.musica) {
    audio.play().then(suave).catch(() => { if (btnM) { btnM.classList.add('pausa'); btnM.setAttribute('aria-label', 'Reproducir música'); } });
    if (btnM) btnM.hidden = false;
  }
}));
if (btnM) btnM.addEventListener('click', () => {
  if (audio.paused) { audio.play().catch(() => {}); btnM.classList.remove('pausa'); btnM.setAttribute('aria-label', 'Pausar música'); }
  else { audio.pause(); btnM.classList.add('pausa'); btnM.setAttribute('aria-label', 'Reproducir música'); }
});

// Visor de fotos
const visor = $('#visor');
if (visor) {
  document.addEventListener('click', (ev) => {
    const f = ev.target.closest('[data-zoom]'); if (!f) return;
    $('#visorImg').src = f.dataset.zoom; $('#visorImg').alt = f.dataset.alt || ''; $('#visorTxt').textContent = f.dataset.alt || '';
    visor.classList.add('abierto');
  });
  visor.addEventListener('click', () => visor.classList.remove('abierto'));
}

// Aparición al hacer scroll
const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('si'); obs.unobserve(e.target); } }), { threshold: .12 });
$$('.rev').forEach((el) => obs.observe(el));

// Confirmación
const form = $('#form');
if (form) {
  const err = $('#err');
  const gracias = (tit, txt) => { form.hidden = true; ['#rsvpTit', '#rsvpLim'].forEach((q) => { const e = $(q); if (e) e.hidden = true; }); $('#gracias').hidden = false; $('#gTit').textContent = tit; $('#gTxt').textContent = txt; };
  if (new Date() > new Date(CONFIG.limiteISO)) gracias('Confirmaciones cerradas', 'Si aún quieres venir, escríbenos por WhatsApp.');
  const acompPorNumero_ = (v) => { const n = parseInt(v, 10) || 0; return n <= 0 ? '' : n === 1 ? 'Voy sola/o' : n === 2 ? 'Voy en pareja' : 'Voy con alguien más'; };
  form.addEventListener('input', (ev) => { if (ev.target.name === 'personas') form.dispatchEvent(new Event('change')); });
  form.addEventListener('change', () => {
    const va = form.asistencia.value === 'Sí, ahí estaré';
    if (plural) {
      // Familias: número exacto de personas en lugar de las opciones
      $('#fsCon').hidden = true;
      $('#cPersonas').hidden = !va;
      $('#cAcomp').hidden = !(va && Number(form.personas.value) > 1);
      return;
    }
    $('#fsCon').hidden = !va;
    if (!va) form.querySelectorAll('input[name=acompana]').forEach((r) => { r.checked = false; });
    $('#cAcomp').hidden = !(va && form.acompana.value && form.acompana.value !== 'Voy sola/o');
  });
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault(); err.textContent = '';
    const datos = {
      nombre: form.nombre.value.trim(), asistencia: form.asistencia.value,
      acompana: form.asistencia.value === 'No podré ir' ? '' : (plural ? acompPorNumero_(form.personas.value) : form.acompana.value),
      personas: form.asistencia.value !== 'Sí, ahí estaré' ? '' : (plural ? String(parseInt(form.personas.value, 10) || '') : ''),
      acompanante: $('#cAcomp').hidden ? '' : form.acompanante.value.trim(),
      cancion: form.cancion ? form.cancion.value.trim() : '',
      mensaje: form.mensaje.value.trim(), web: form.web ? form.web.value : '', link: invitado, fecha: new Date().toLocaleString('es-MX')
    };
    if (!datos.nombre) { err.textContent = 'Escribe tu nombre, por favor.'; return; }
    if (!datos.asistencia) { err.textContent = 'Cuéntanos si podrás acompañarnos.'; return; }
    if (plural && datos.asistencia === 'Sí, ahí estaré') {
      const np = parseInt(form.personas.value, 10);
      if (!(np >= 1 && np <= 30)) { err.textContent = 'Dinos cuántas personas vienen en total.'; return; }
    }
    if (datos.asistencia !== 'No podré ir' && !datos.acompana) { err.textContent = 'Dinos si alguien te acompaña.'; return; }
    const b = $('#enviar'); b.disabled = true; b.textContent = 'Enviando…';
    try {
      if (CONFIG.sheetsUrl) await fetch(CONFIG.sheetsUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(datos) });
      const si = datos.asistencia !== 'No podré ir';
      gracias(si ? '¡Qué alegría!' : '¡Te extrañaremos!', si ? (plural ? 'Ya quedó su confirmación.' : 'Ya quedó tu confirmación.')+' Nos vemos el 2 de enero en Agua Azul.' : (plural ? 'Gracias por avisar. Brindaremos por ustedes.' : 'Gracias por avisar. Brindaremos por ti.'));
      if (!CONFIG.sheetsUrl) $('#gTxt').insertAdjacentHTML('beforeend', '<br><small>(Modo prueba: aún no se guarda en Google Sheets)</small>');
    } catch (e) { err.textContent = 'No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.'; b.disabled = false; b.textContent = 'Enviar confirmación'; }
  });
}
}
