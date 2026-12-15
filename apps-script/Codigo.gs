/**
 * Recibe las confirmaciones de la invitación y las guarda en la hoja "Confirmaciones".
 * Funciona aunque el proyecto de Apps Script no esté vinculado a la hoja: la abre por su ID.
 */
const ID_HOJA = '1rUNrSr8xNNsopSJRAj6kELFrsTKq42sB-9WbwJrQBPw';
const HOJA = 'Confirmaciones';
const COLUMNAS = ['Fecha', 'Nombre', 'Asistencia', '¿Va con alguien?', 'Acompañante', 'Canción', 'Mensaje para Wen', 'Link usado'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let d;
    try { d = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return resp_(false); }
    // Filtros contra envíos falsos o automáticos
    const ASIST = ['Sí, ahí estaré', 'No podré ir'];
    if (d.web) return resp_(true);                       // campo trampa: solo lo llenan los bots
    if (!String(d.nombre || '').trim()) return resp_(false);
    if (ASIST.indexOf(d.asistencia) === -1) return resp_(false);
    const hoja = obtenerHoja_();
    if (hoja.getLastRow() > 1000) return resp_(false);   // tope de seguridad
    hoja.appendRow([
      new Date(), limpiar_(d.nombre), limpiar_(d.asistencia), limpiar_(d.acompana),
      limpiar_(d.acompanante), limpiar_(d.cancion), limpiar_(d.mensaje), limpiar_(d.link)
    ]);
    return resp_(true);
  } finally {
    lock.releaseLock();
  }
}

function resp_(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('Invitación Wen 30: servicio activo.');
}

function obtenerHoja_() {
  const libro = SpreadsheetApp.openById(ID_HOJA);
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) hoja = libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(COLUMNAS);
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold').setBackground('#f7c9d6');
  }
  return hoja;
}

// Evita que un texto que empieza con =, + o - se interprete como fórmula
function limpiar_(v) {
  const s = String(v == null ? '' : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
