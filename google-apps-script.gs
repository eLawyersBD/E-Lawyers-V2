/**
 * Google Apps Script for E-Lawyers Contact Form
 *
 * Deploy Instructions:
 * 1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/13oFLD5sjhn2RyRnb8JRK33oVpMco5QHSpCckO34GWN4/edit
 * 2. Go to Extensions > Apps Script
 * 3. Paste this code and save (Ctrl+S)
 * 4. Click Deploy > New Deployment
 * 5. Choose Type: Web App
 * 6. Execute as: Me
 * 7. Who has access: Anyone
 * 8. Click Deploy and copy the Web App URL
 * 9. Update the VITE_GOOGLE_SCRIPT_URL in your .env file with the new URL
 */

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0]; // Get the first sheet
    const data = JSON.parse(e.postData.contents);

    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Name",
        "Email",
        "Subject",
        "Phone",
        "Consultant",
        "Date & Time",
        "Message"
      ]);
    }

    sheet.appendRow([
      new Date(),
      data.name,
      data.email,
      data.subject,
      data.phone,
      data.consultant || "",
      data.dateTime || "",
      data.message
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "E-Lawyers Contact Script is running" }))
    .setMimeType(ContentService.MimeType.JSON);
}
