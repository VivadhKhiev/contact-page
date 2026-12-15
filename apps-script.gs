// Paste into Extensions > Apps Script of the "Contact Form Submissions" sheet,
// then Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
const SHEET_ID = '1M1oXdgMTYe-GT4hIKJHtNXWC2G-O-xb7zAV_Vf_hLYE';

function clean(v, max) {
  v = String(v || '').trim().slice(0, max);
  // Stop spreadsheet formula injection (=, +, -, @ at the start of a cell).
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return ContentService.createTextOutput('ok'); // honeypot: bots fill this
  const name = clean(p.name, 100), email = clean(p.email, 200), message = clean(p.message, 2000);
  if (!name || !email || !message) return ContentService.createTextOutput('invalid');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.openById(SHEET_ID).getSheets()[0]
      .appendRow([new Date(), name, email, message]);
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput('ok');
}
