# CareerNest — Job Portal + Resume Builder

A clean, responsive job portal and resume builder built with **HTML**, **CSS**, and **Vanilla JavaScript**.

No frameworks. No build step. Works offline in any modern browser.

---

## Features

- Demo login / signup (stored in browser LocalStorage)
- Job search with location and job-type filters
- Save interesting jobs
- Submit demo job applications
- View your applications list
- Resume builder with live preview
- Print or Save as PDF (browser print dialog)
- Fully responsive (works on mobile)

---

## Project Structure

```
Job_Portal_Resume_Builder/
│
├── index.html          # Main HTML page
├── css/
│   └── style.css       # All styles
├── js/
│   └── app.js          # Application logic
└── README.md           # This file
```

---

## How to Run

### Option 1 — Open directly in browser
1. Double-click `index.html`, **or**
2. Right-click → Open with → Chrome / Edge / Firefox

### Option 2 — VS Code Live Server (recommended)
1. Open the folder in VS Code
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**

### Option 3 — Simple Python server
```bash
# From inside the project folder
python -m http.server 5500
```
Then open: http://localhost:5500

---

## How to use the Resume Builder

1. Click **Resume builder** in the sidebar (or the button in the hero).
2. Fill in your details on the left.
3. Watch the live preview update on the right.
4. Click **Save resume details** (optional — data is auto-saved as you type).
5. Click **Print / Save PDF**.
6. In the print dialog, choose **Save as PDF**.

---

## Data Storage

All data (saved jobs, applications, resume, login name) is stored in the browser’s **LocalStorage**.

- Key used: `careernest_demo`
- Data stays only on your device.
- Clearing browser data will reset the demo.

---

## Limitations (Demo only)

- No real user accounts or authentication
- No backend server
- No real job applications or employer side
- No payment or live job listings
- All jobs are sample data

---

## Technologies

- HTML5
- CSS3 (CSS variables, Grid, Flexbox, media queries)
- Vanilla JavaScript (ES6+)
- LocalStorage API

---

## Browser Support

Works on all modern browsers:
Chrome, Edge, Firefox, Safari, Opera (desktop & mobile).

---

Made for learning and portfolio use.
