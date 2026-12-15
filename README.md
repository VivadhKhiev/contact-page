# contact-page

Single-file HTML contact page. Submissions are appended to a Google Sheet
through a small Apps Script web app (`apps-script.gs`).

## Setup
1. Open the "Contact Form Submissions" sheet > Extensions > Apps Script.
2. Paste `apps-script.gs`, save.
3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
4. Copy the web app URL into `ENDPOINT` in `index.html`.
