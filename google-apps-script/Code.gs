/**
 * Google Apps Script endpoint for the portfolio contact form.
 *
 * Configure NOTIFICATION_EMAIL under Project Settings > Script Properties,
 * then deploy this project as a web app that can be accessed by anyone.
 */
function doPost(e) {
  try {
    const params = (e && e.parameter) || {};
    const name = String(params.name || "").trim();
    const email = String(params.email || "").trim();
    const message = String(params.message || "").trim();
    const recipient = PropertiesService.getScriptProperties()
      .getProperty("NOTIFICATION_EMAIL");

    if (!recipient) {
      throw new Error("Contact form notifications are not configured.");
    }
    if (!name || !email || !message) {
      throw new Error("Please provide your name, email, and message.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Please provide a valid email address.");
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      throw new Error("No active spreadsheet found. Bind this script to your message spreadsheet.");
    }

    const sheet = spreadsheet.getSheetByName("Messages");
    if (!sheet) {
      throw new Error('Sheet tab "Messages" was not found.');
    }

    sheet.appendRow([new Date(), name, email, message]);

    MailApp.sendEmail({
      to: recipient,
      replyTo: email,
      subject: "New portfolio message from " + name,
      body: "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message:\n" + message
    });

    return jsonResponse({ success: true });
  } catch (error) {
    return jsonResponse({
      success: false,
      error: error && error.message ? error.message : "Message could not be sent."
    });
  }
}

function jsonResponse(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the Apps Script editor to trigger Google's email permission prompt.
function authorizeEmail() {
  MailApp.getRemainingDailyQuota();
}

// Run this from the Apps Script editor to verify delivery to NOTIFICATION_EMAIL.
function testNotificationEmail() {
  const recipient = PropertiesService.getScriptProperties()
    .getProperty("NOTIFICATION_EMAIL");
  if (!recipient) {
    throw new Error("Set NOTIFICATION_EMAIL in Project Settings first.");
  }

  MailApp.sendEmail({
    to: recipient,
    subject: "Portfolio contact form test",
    body: "This is a test email from your portfolio contact form Apps Script."
  });
}
