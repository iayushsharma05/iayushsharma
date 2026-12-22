# Contact form email notifications

The portfolio contact form posts `name`, `email`, and `message` to a Google Apps Script web app. `Code.gs` appends each submission to a Google Sheet and emails it to the configured notification address, then returns the JSON response expected by the form.

## Setup

1. Open the Google Sheet where you want to store messages, then create or open its Apps Script project from **Extensions → Apps Script**. The script must be bound to this spreadsheet.
2. Create a sheet tab named `Messages`. Add headers in row 1 such as `Submitted At`, `Name`, `Email`, and `Message`.
3. Copy `Code.gs` into the Apps Script editor and save it.
4. In the Apps Script editor, select `authorizeEmail` and click **Run**. Approve the requested mail permission when Google prompts you. Then select `testNotificationEmail` and click **Run** to verify delivery to `NOTIFICATION_EMAIL`.
5. In **Project Settings**, add a script property named `NOTIFICATION_EMAIL` with the address that should receive contact messages.
6. Deploy a new web app version. Set **Execute as** to your account and access to **Anyone**.
7. Set `VITE_GOOGLE_SCRIPT_URL` in the portfolio environment to the deployed web app URL. Restart or rebuild the Vite app after changing the variable.

Every contact form submission adds a row to `Messages` and sends an email notification with the visitor's submitted name, email, and message. A page visit by itself does not provide a visitor's identity or email address.
