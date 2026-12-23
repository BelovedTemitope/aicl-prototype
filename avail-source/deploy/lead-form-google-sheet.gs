/* Saves every website enquiry to a Google Sheet and emails the team.
   1. Create a Google Sheet called "Website enquiries" in Avail's own Google account.
   2. Extensions > Apps Script. Delete what is there and paste this file.
   3. Change EMAIL below if needed. Save.
   4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Allow the permissions.
   5. Copy the address ending in /exec. Give it to the web developer as NEXT_PUBLIC_FORM_ENDPOINT (see DEPLOY.md). */
const EMAIL = 'apps@availinternationalconsult.com';
const COLS = ['form', 'name', 'phone', 'email', 'country', 'level', 'where', 'topic', 'test', 'when', 'page', 'from'];
const clean = (v) => String(v || '').slice(0, 500).replace(/^[=+\-@]/, "'$&"); // stops a typed formula from running in the sheet
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(8000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d.name || !d.phone) return reply({ ok: false });
    const s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (!s.getLastRow()) s.appendRow(['date', ...COLS, 'status']);
    s.appendRow([new Date(), ...COLS.map((c) => clean(d[c])), 'New']);
    try { MailApp.sendEmail(EMAIL, 'New website enquiry: ' + clean(d.name), COLS.filter((c) => d[c]).map((c) => c + ': ' + clean(d[c])).join('\n')); } catch (x) {}
    return reply({ ok: true });
  } catch (err) { return reply({ ok: false }); } finally { lock.releaseLock(); }
}
const reply = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
