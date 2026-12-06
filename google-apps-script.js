/**
 * Google Apps Script — Isla's 4th Birthday RSVP Receiver
 *
 * SETUP (takes ~60 seconds):
 * 1. Open your Google Sheet:
 *    https://docs.google.com/spreadsheets/d/1KEFmfLQERXWB4MBvNQb1PnkfTQUZHlA4uNlqf8metNc/edit
 * 2. Click Extensions -> Apps Script.
 * 3. Delete any starter code in Code.gs and paste this entire file.
 * 4. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Description: "Isla 4th Birthday RSVP"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 5. Click Deploy, authorize access, and copy the Web App URL (ends in /exec).
 * 6. Paste that URL into config.js as googleAppsScriptUrl.
 */

const SHEET_NAME = "RSVPs";

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    const timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || "America/Los_Angeles",
      "yyyy-MM-dd h:mm a"
    );

    const attendingLabel =
      data.attending === "yes" ? "Yes, we'll be there!" : "No, sorry we can't make it";

    const adults = data.attending === "yes" ? Number(data.adults || 0) : 0;
    const children = data.attending === "yes" ? Number(data.children || 0) : 0;

    sheet.appendRow([
      timestamp,
      attendingLabel,
      (data.parentName || "").trim(),
      (data.contact || "").trim(),
      adults,
      children,
      data.attending === "yes" ? (data.childrenNames || "").trim() : "",
      data.attending === "yes" ? (data.dietary || "").trim() : "",
      (data.notes || "").trim(),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", message: "RSVP recorded!" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: "ok",
      service: "Isla's 4th Birthday RSVP Endpoint",
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
