// Aliquot Search Tool — Usage Tracker
// Deploy this as a Web App in Google Apps Script to receive search logs.
//
// Setup (one time):
//   1. Open the tracking sheet → Extensions → Apps Script
//   2. Delete any existing code and paste this entire file
//   3. Click Deploy → New deployment → Web app
//      - Execute as: Me
//      - Who has access: Anyone within 10x Genomics  (or "Anyone" if testing)
//   4. Click Deploy, copy the Web App URL
//   5. Paste the URL into app.py as USAGE_TRACKER_URL

const SHEET_NAME = "Search Log";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    sheet.appendRow([
      new Date(data.timestamp || Date.now()),
      data.user_email  || "unknown",
      data.query       || "",
      data.bispecimen_type  || "",
      data.tissue_type      || "",
      data.disease_type     || "",
      data.filters          || "",
      data.result_count != null ? data.result_count : ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test: run this manually in the editor to verify the sheet connection
function testLog() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  sheet.appendRow([new Date(), "test@10xgenomics.com", "brain", "FFPE_BLOCK", "Brain", "", "", 5]);
  Logger.log("Test row appended.");
}
