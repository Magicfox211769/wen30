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
if (invitado) {
  set('#saludo', (e) => { e.textContent = (e.dataset.pre || '¡') + invitado + (e.dataset.post || ', estás invitado.'); });
  set('#nombre', (e) => { e.value = invitado; });
}

// Enlaces del evento
const zulu = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');
set('#btnCal', (a) => { a.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Cumpleaños 30 de ' + CONFIG.nombre) + '&dates=' + zulu(CONFIG.fechaISO) + '/' + zulu(CONFIG.finISO) + '&location=' + encodeURIComponent(CONFIG.lugar + ', ' + CONFIG.direccion) + '&details=' + encodeURIComponent('Lleva traje de baño, toalla y tus bebidas.'); });
set('#btnMaps', (a) => { a.href = CONFIG.mapsUrl; });
set('#btnWaze', (a) => { a.href = CONFIG.wazeUrl; });
set('#btnRest', (a) => { a.href = CONFIG.restauranteUrl; });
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
  const gracias = (tit, txt) => { form.hidden = true; $('#gracias').hidden = false; $('#gTit').textContent = tit; $('#gTxt').textContent = txt; };
  if (new Date() > new Date(CONFIG.limiteISO)) gracias('Confirmaciones cerradas', 'Si aún quieres venir, escríbenos por WhatsApp.');
  form.addEventListener('change', () => {
    const va = form.asistencia.value !== 'No podré ir';
    $('#fsCon').hidden = !va;
    $('#cAcomp').hidden = !(va && form.acompana.value && form.acompana.value !== 'Voy sola/o');
  });
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault(); err.textContent = '';
    const datos = {
      nombre: form.nombre.value.trim(), asistencia: form.asistencia.value,
      acompana: form.asistencia.value === 'No podré ir' ? '' : form.acompana.value,
      acompanante: $('#cAcomp').hidden ? '' : form.acompanante.value.trim(),
      cancion: form.cancion ? form.cancion.value.trim() : '',
      mensaje: form.mensaje.value.trim(), link: invitado, fecha: new Date().toLocaleString('es-MX')
    };
    if (!datos.nombre) { err.textContent = 'Escribe tu nombre, marinero.'; return; }
    if (!datos.asistencia) { err.textContent = 'Cuéntanos si podrás acompañarnos.'; return; }
    if (datos.asistencia !== 'No podré ir' && !datos.acompana) { err.textContent = 'Dinos si alguien te acompaña.'; return; }
    const b = $('#enviar'); b.disabled = true; b.textContent = 'Enviando…';
    try {
      if (CONFIG.sheetsUrl) await fetch(CONFIG.sheetsUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(datos) });
      const si = datos.asistencia !== 'No podré ir';
      gracias(si ? '¡Qué alegría!' : '¡Te extrañaremos!', si ? 'Ya te contamos. Nos vemos el 2 de enero en Agua Azul.' : 'Gracias por avisar. Brindaremos por ti.');
      if (!CONFIG.sheetsUrl) $('#gTxt').insertAdjacentHTML('beforeend', '<br><small>(Modo prueba: aún no se guarda en Google Sheets)</small>');
    } catch (e) { err.textContent = 'No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.'; b.disabled = false; b.textContent = 'Enviar confirmación'; }
  });
}
}
