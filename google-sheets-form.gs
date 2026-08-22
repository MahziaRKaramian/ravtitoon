/**
 * Dustin — Publisher Form -> Google Sheet endpoint
 *
 * HOW TO USE:
 * 1) Create a new Google Sheet (this becomes your database).
 * 2) Extensions > Apps Script, delete the placeholder, paste ALL of this code.
 * 3) Save. Deploy > New deployment > type "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4) Copy the Web app URL it gives you.
 * 5) Put it in the project .env file as:  VITE_GSHEET_WEBAPP_URL=...that url...
 * 6) Redeploy (new version) if you change this script later.
 */

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Add a header row automatically the first time
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Name",
        "Company",
        "Phone",
        "Platform",
        "PlatformUsername",
      ]);
      sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date().toISOString(),
      data.name || "",
      data.company || "",
      data.phone || "",
      data.platform || "",
      data.platform_username || "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    "Dustin publisher form endpoint is active."
  ).setMimeType(ContentService.MimeType.TEXT);
}
