# CareLoop: clinic admin workflow demo

CareLoop is a static website prototype showing one way a small tool could help clinic staff organize prior authorization work. It includes a sample work queue, fictional plan requirement cards, a checklist lookup, and follow-up tasks.

## Run it

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript; it has no build step, server, or API key.

## Put it on GitHub Pages

1. Create a new GitHub repository and upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. GitHub will show the published URL in the Pages section after deployment finishes.

## What works in this demo

- Switch between overview, authorization queue, sample requirement cards, and follow-up tasks.
- Search and filter the fictional authorization queue.
- Choose a fictional plan and medication to reveal a sample checklist.
- Add fictional cases and tasks; task completion updates in the browser session.
- Follow the guided first visit tutorial; reopen it anytime with the `?` button in the top bar.
- Resize the page for mobile and tablet layouts.

## Scope and safety

This is a portfolio and workflow demonstration only. All plans, policies, patients, and medication labels are fictional. The checklist is not a real payer policy, coverage check, clinical recommendation, or prior authorization submission. The site does not connect to an EHR, insurer, or AI model. Do not enter real patient information.

A real clinical tool would need accurate plan-specific sources, an update process, clinic validation, privacy and security review, and approved integrations before anyone used it for patient care.
