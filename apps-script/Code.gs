const SPREADSHEET_ID = '19lCDGLODH8njZl5EBGNl68ft8uOixAg1wtW4dSfRyek';
const SHEET_NAME = 'Página1';

function doPost(event) {
  try {
    const payload = JSON.parse(event.postData.contents || '{}');
    const nome = cleanText(payload.nome, 120);
    const whatsapp = String(payload.whatsapp || '').replace(/\D/g, '');
    const cidade = cleanText(payload.cidade, 100);
    const especie = String(payload.especie || '');
    const quantidade = cleanText(payload.quantidade, 3);
    const nomesPets = cleanText(payload.nomesPets, 250);

    if (!nome || !cidade || !quantidade || !nomesPets) throw new Error('Preencha todos os campos.');
    if (!/^\d{10,13}$/.test(whatsapp)) throw new Error('WhatsApp inválido.');
    if (especie !== 'Cão' && especie !== 'Gato') throw new Error('Espécie inválida.');

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
      if (!sheet) throw new Error('Aba da planilha não encontrada.');
      sheet.appendRow([nome, whatsapp, cidade, especie, quantidade, nomesPets].map(safeCell));
    } finally {
      lock.releaseLock();
    }
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error.message || error) });
  }
}

function cleanText(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

function safeCell(value) {
  // Keep visitor-provided strings as text rather than allowing spreadsheet formulas.
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
