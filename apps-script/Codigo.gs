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
    const d = JSON.parse(e.postData.contents || '{}');
    const hoja = obtenerHoja_();
    hoja.appendRow([
      new Date(), limpiar_(d.nombre), limpiar_(d.asistencia), limpiar_(d.acompana),
      limpiar_(d.acompanante), limpiar_(d.cancion), limpiar_(d.mensaje), limpiar_(d.link)
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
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
