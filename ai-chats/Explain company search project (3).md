---
title: "Explain company search project (3)"
source: "https://chatgpt.com/c/6b31293f-c44c-83ec-90e6-220b67938bdd"
model: "gpt-6-mini"
model_slug: "gpt-6-mini"
create_time: "2026-12-27T15:05:36.669Z"
update_time: "2026-12-27T15:51:50.821Z"
exported_at: "2026-12-29T07:52:18.607Z"
author: "ChatGPT"
word_count: 4479
line_count: 2192
message_count: 20
---
# Explain company search project (3)

---

## ChatGPT

Received `src/routes/__root.tsx` as well. This confirms the original font setup:

- **Playfair Display** — headings and display text.
- **Manrope** — main interface text.
- **JetBrains Mono** — company identification numbers and technical labels.

It also confirms the page title, dark theme, and application shell.

### What we have so far

| Source | Status |
|---|---|
| `src/routes/index.tsx` | <badge color="success">Received</badge> |
| `src/styles.css` | <badge color="success">Received</badge> |
| `HeroScene.tsx` | <badge color="success">Received</badge> |
| `Magnetic.tsx` | <badge color="success">Received</badge> |
| `MarketBackdrop.tsx` | <badge color="success">Received</badge> |
| `companies.ts` | <badge color="success">Received</badge> |
| `package.json` | <badge color="success">Received</badge> |
| `src/routes/__root.tsx` | <badge color="success">Received</badge> |

**One important distinction:** the current company records are generated demo data, not the actual official company dataset. The original page itself says this.

We now have enough to understand the main page and its visual system. Before creating the standalone HTML, I need to check one thing: do you have the actual 600-company CSV dataset supplied for the FileSure assignment? If yes, please upload it so the finished page can use the correct records rather than illustrative data.

---

## ChatGPT

I received `companies.csv`, but there is a problem: **the uploaded file is empty**. It contains only a UTF-8 byte-order mark (3 bytes), with no column headers or company records.

Could you re-export the actual company dataset as a CSV and upload it again?

Once you upload the populated file, I can check its columns and records and integrate it into the FileSure website so the search, filters, and CSV export work with the actual dataset rather than demo records.

---

## User

continue the website all code i gave in previous chat

---

## ChatGPT

Yes—we can continue the FileSure website using the code you shared earlier. I’ve located the saved homepage source in your Library, so you don’t need to paste the `index.tsx` again.

I’ll preserve the original dark green, gold and burgundy styling, the three-dimensional money sculpture, animated market background, and the company search/import/export features. I’ll also use your uploaded CSV if it contains actual records; otherwise, the page will retain a clear demo-data label. 

<badge color="success">Website file created</badge>

I’ve created the standalone FileSure `index.html` using the code and design details from your previous chat.

<box border radius="lg" padding={3} gap={3}>
  <row align="center" gap={2}>
    <icon name="file-code" size="2xl" color="success"/>
    **FileSure — index.html**
    <spacer/>
    <badge color="success">Ready</badge>
  </row>
  <title size="xl" color="default" tabularNums>600</title>
  <text color="secondary" size="xs">Company records embedded from your uploaded Excel dataset</text>
  [Download the FileSure website](sandbox:/mnt/data/index.html)
</box>

### Included
- Original dark green, gold and burgundy visual direction.
- Playfair Display, Manrope and JetBrains Mono fonts.
- Animated market-chart background.
- 3D floating coin and banknote hero animation.
- Glass panels, animated borders and pointer effects.
- Fuzzy company-name and CIN search.
- State, status and entity-type filters.
- Pagination, CSV import and CSV export.
- All 600 records from `companies.xlsx`.

**To open:** Download the file and double-click `index.html` to launch it in Chrome.

Note: Google Fonts and the Three.js 3D animation load from online CDNs, so an internet connection is needed for those effects. The company data and search functionality are embedded in the file. The standalone version is a conversion of your React project, not a pixel-for-pixel production build of Lovable.

---

## User

Two features got removed, that is the no results the speech given by as to the users that is the mode of speech. The user wants to search and come again if they not get disappointed by the search. This is not found. Get the more search as much funny. And while typing ARR the remaining the name of the company should be visible below search bar. And the rotation also is just plain. The dollar note should rotate at the side. Only plain green color box is rotating, not note. The syntax it is going in the background that is fine. I just want it to be much more visible and transparent boxes of the companies name which are given in the boxes, the rectangle ones should be transparent and the behind senses, the symbols should be visible

---

## ChatGPT

I understand the changes. I’ll keep the existing FileSure design and company data, but restore a more engaging search experience and make the visual effects much more noticeable.

The updates will include:
1. **Friendly no-results messages:** Instead of a plain empty result, users will see a playful message, suggestions to try another spelling or search, and a quick way to explore more companies.
2. **Live company suggestions:** As users type `ARR`, matching company names will appear directly below the search bar. Selecting one will run that search.
3. **More expressive 3D animation:** The actual dollar banknotes will rotate and tilt visibly around the coin, rather than looking like plain green rectangles.
4. **Transparent company panels:** The result rows and rectangular company boxes will become more translucent, allowing the animated market background, symbols and decorative details to show through.

It seems like I can’t do more advanced data analysis right now. Please try again later.

I was unable to invoke the file-editing tool, so I haven't applied these changes to your existing `index.html`.

I have identified the four changes needed:
- Live company-name suggestions while typing.
- Funny, friendly no-results messages with alternative searches.
- Properly textured, visibly rotating dollar banknotes.
- More transparent company result panels so the animated background and symbols remain visible.

Your existing website file remains unchanged. I don't want to give you another download link and claim it contains changes that haven't been applied.

---

## User

give me full html code

---

## ChatGPT

Below is the updated standalone **FileSure HTML**. It includes live company suggestions while typing, playful no-results messages, transparent company panels, a visible animated market background, and rotating textured dollar banknotes.

It also includes company search, filters, pagination, CSV import and export. The company data section starts with sample records; you can import your actual CSV to replace them.

<text color="secondary" size="xs">Save the code as `index.html` and open it in Chrome. Google Fonts and Three.js require an internet connection.</text>

<CodeBlock language="html" editable>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>FileSure | Company Intelligence</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800;900&display=swap" rel="stylesheet">

<style>
:root {
  --background:#07140d;
  --foreground:#edf2e5;
  --surface:#102017;
  --bill:#5fe08a;
  --gold:#e2bd55;
  --bear:#f0625a;
  --muted:#9aa99c;
  --line:rgba(198,220,198,.15);
  --gradient:linear-gradient(115deg,#5fe08a,#e2bd55,#f2d58a);
}

* { box-sizing:border-box; }

body {
  margin:0;
  background:var(--background);
  color:var(--foreground);
  font-family:Manrope,sans-serif;
  min-height:100vh;
  overflow-x:hidden;
}

button,input,select { font:inherit; }
button { cursor:pointer; }

#market-bg {
  position:fixed;
  inset:0;
  width:100%;
  height:100%;
  z-index:-2;
  pointer-events:none;
}

body::before {
  content:"";
  position:fixed;
  inset:0;
  z-index:-1;
  pointer-events:none;
  background:
    radial-gradient(ellipse at 75% 15%,rgba(42,112,69,.17),transparent 50%),
    linear-gradient(180deg,rgba(4,14,8,.12),rgba(4,14,8,.25));
}

.glass {
  background:rgba(16,32,23,.55);
  backdrop-filter:blur(22px) saturate(150%);
  -webkit-backdrop-filter:blur(22px) saturate(150%);
  border:1px solid var(--line);
}

.text-brand {
  background:var(--gradient);
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}

@keyframes rise {
  from {opacity:0;transform:translateY(18px)}
  to {opacity:1;transform:translateY(0)}
}

@keyframes spin {
  to {transform:rotate(360deg)}
}

@keyframes pulse {
  50% {opacity:.4;transform:scale(.8)}
}

.rise { animation:rise .7s ease both; }

header {
  height:72px;
  position:sticky;
  top:0;
  z-index:30;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 clamp(18px,5vw,75px);
  border-bottom:1px solid var(--line);
  background:rgba(7,20,13,.65);
  backdrop-filter:blur(18px);
}

.brand {
  display:flex;
  align-items:center;
  gap:13px;
  color:inherit;
  text-decoration:none;
}

.brand-mark {
  width:42px;
  height:42px;
  border-radius:13px;
  display:grid;
  place-items:center;
  background:linear-gradient(135deg,#5fe08a,#e2bd55);
  box-shadow:0 0 25px rgba(95,224,138,.2);
}

.brand-mark span {
  display:grid;
  place-items:center;
  width:37px;
  height:37px;
  border-radius:11px;
  background:#07140d;
  font:800 21px "Playfair Display";
  color:var(--bill);
}

.brand-name {
  font:800 21px "Playfair Display";
}

.brand-sub {
  display:block;
  margin-top:3px;
  font:800 9px Manrope;
  letter-spacing:.2em;
  color:var(--muted);
}

.secure {
  padding:8px 13px;
  border:1px solid rgba(95,224,138,.3);
  border-radius:99px;
  background:rgba(95,224,138,.08);
  color:var(--bill);
  font-size:11px;
  font-weight:800;
}

main {
  width:min(1220px,calc(100% - 32px));
  margin:auto;
  padding:45px 0 70px;
}

.hero {
  position:relative;
  isolation:isolate;
  overflow:hidden;
  min-height:520px;
  padding:65px 45px 110px;
  border-radius:32px;
  border:1px solid rgba(226,189,85,.15);
  background:rgba(7,20,13,.30);
  box-shadow:inset 0 0 0 1px rgba(204,224,193,.07);
}

.hero::before {
  content:"";
  position:absolute;
  right:-150px;
  top:-210px;
  width:560px;
  height:560px;
  border-radius:50%;
  background:conic-gradient(from 20deg,rgba(95,224,138,.2),rgba(226,189,85,.08),transparent,rgba(95,224,138,.2));
  filter:blur(45px);
  z-index:-1;
}

.hero-code {
  position:absolute;
  right:30px;
  top:28px;
  color:rgba(226,189,85,.8);
  font:600 11px "JetBrains Mono";
  letter-spacing:.3em;
}

.hero-copy {
  position:relative;
  z-index:2;
  max-width:690px;
}

.eyebrow {
  display:inline-flex;
  align-items:center;
  gap:10px;
  color:var(--bill);
  font-size:11px;
  font-weight:800;
  letter-spacing:.25em;
  text-transform:uppercase;
}

.eyebrow i {
  width:7px;
  height:7px;
  border-radius:50%;
  background:var(--bill);
  box-shadow:0 0 15px var(--bill);
  animation:pulse 1.8s infinite;
}

h1 {
  margin:22px 0 0;
  font:800 clamp(2.5rem,5.5vw,4.4rem)/1 "Playfair Display";
  letter-spacing:-.03em;
}

.hero-copy p {
  max-width:570px;
  margin-top:25px;
  color:#aab8aa;
  font-size:15px;
  line-height:1.8;
}

.hero-chips {
  display:inline-flex;
  flex-wrap:wrap;
  gap:9px;
  margin-top:25px;
  padding:11px 16px;
  border:1px solid var(--line);
  border-radius:99px;
  background:rgba(23,42,29,.35);
  font-size:11px;
  font-weight:700;
}

.hero-chips b { color:var(--bill); }

#hero3d {
  position:absolute;
  inset:0 0 0 auto;
  width:55%;
  height:100%;
  z-index:1;
  pointer-events:none;
}

.search-wrap {
  position:relative;
  z-index:10;
  margin:-58px 32px 0;
  padding:1px;
  border-radius:26px;
  background:conic-gradient(from 0deg,#5fe08a,#e2bd55,#398c60,#f0625a,#5fe08a);
  animation:spin 12s linear infinite;
}

.search-panel {
  position:relative;
  border-radius:25px;
  padding:24px;
  background:rgba(9,25,15,.88);
  backdrop-filter:blur(22px);
  animation:spin 12s linear infinite reverse;
}

.section-label {
  margin:0 0 14px 4px;
  color:var(--muted);
  font-size:10px;
  font-weight:800;
  letter-spacing:.15em;
}

.search-row {
  display:flex;
  gap:12px;
}

.search-input-wrap {
  position:relative;
  flex:1;
  z-index:24;
}

.search-icon {
  position:absolute;
  left:17px;
  top:50%;
  transform:translateY(-50%);
  font-size:22px;
  color:var(--muted);
}

#searchInput {
  width:100%;
  height:56px;
  border:1px solid rgba(198,220,198,.2);
  border-radius:15px;
  background:rgba(7,20,13,.55);
  padding:0 45px;
  color:var(--foreground);
  outline:none;
  font-size:13px;
}

#searchInput:focus {
  border-color:var(--bill);
  box-shadow:0 0 22px rgba(95,224,138,.12);
}

#searchInput::placeholder { color:#7e8d81; }

.clear-search {
  position:absolute;
  right:10px;
  top:50%;
  transform:translateY(-50%);
  border:0;
  background:none;
  color:var(--muted);
  font-size:20px;
}

.suggestions {
  position:absolute;
  top:calc(100% + 9px);
  left:0;
  right:0;
  z-index:60;
  max-height:330px;
  overflow:auto;
  border:1px solid rgba(95,224,138,.35);
  border-radius:16px;
  background:rgba(7,20,13,.83);
  backdrop-filter:blur(25px) saturate(160%);
  box-shadow:0 22px 60px rgba(0,0,0,.5);
}

.suggestions[hidden] { display:none; }

.suggestion-heading {
  padding:13px 15px 8px;
  color:var(--gold);
  font:700 9px "JetBrains Mono";
  letter-spacing:.15em;
  text-transform:uppercase;
}

.suggestion-item {
  display:flex;
  width:100%;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:13px 15px;
  border:0;
  border-top:1px solid rgba(198,220,198,.08);
  background:transparent;
  color:var(--foreground);
  text-align:left;
}

.suggestion-item:hover {
  background:rgba(95,224,138,.12);
}

.suggestion-name {
  display:block;
  font-size:12px;
  font-weight:800;
}

.suggestion-meta {
  display:block;
  margin-top:4px;
  color:var(--muted);
  font:10px "JetBrains Mono";
}

.suggestion-arrow {
  color:var(--bill);
  font-size:18px;
}

.primary-btn {
  height:56px;
  padding:0 24px;
  border:0;
  border-radius:15px;
  background:var(--bill);
  color:#092013;
  font:800 13px "Playfair Display";
  transition:.2s;
}

.primary-btn:hover {
  transform:translateY(-2px);
  filter:brightness(1.1);
}

.filters {
  display:flex;
  gap:12px;
  flex-wrap:wrap;
  margin-top:20px;
  align-items:end;
}

.filter {
  min-width:150px;
  flex:1;
  max-width:240px;
}

.filter label {
  display:block;
  margin:0 0 8px 4px;
  color:var(--muted);
  font-size:10px;
  font-weight:800;
  letter-spacing:.12em;
  text-transform:uppercase;
}

.filter select {
  width:100%;
  height:43px;
  padding:0 12px;
  border:1px solid var(--line);
  border-radius:11px;
  background:#14251a;
  color:var(--foreground);
  font-size:12px;
}

.ghost-btn {
  min-height:39px;
  padding:0 14px;
  border:1px solid var(--line);
  border-radius:99px;
  background:rgba(24,43,30,.40);
  color:var(--foreground);
  font-size:11px;
  font-weight:800;
  transition:.2s;
}

.ghost-btn:hover {
  border-color:var(--bill);
  color:var(--bill);
  background:rgba(95,224,138,.09);
}

.reset { margin-left:auto; }

.results {
  margin-top:28px;
  border:1px solid rgba(198,220,198,.18);
  border-radius:22px;
  background:rgba(8,22,13,.36);
  backdrop-filter:blur(11px) saturate(140%);
  overflow:hidden;
  box-shadow:0 18px 55px rgba(0,0,0,.22);
}

.results-head {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:20px 22px;
  border-bottom:1px solid var(--line);
  background:rgba(15,32,20,.28);
}

.results-title {
  font:700 19px "Playfair Display";
}

.results-sub {
  margin-top:4px;
  color:var(--muted);
  font-size:11px;
}

.result-actions {
  display:flex;
  gap:8px;
  flex-wrap:wrap;
}

.table-scroll { overflow-x:auto; }

table {
  width:100%;
  border-collapse:collapse;
  min-width:760px;
}

th {
  padding:14px 18px;
  text-align:left;
  background:rgba(24,44,30,.28);
  color:#aab9ac;
  font-size:9px;
  font-weight:800;
  letter-spacing:.13em;
  text-transform:uppercase;
}

td {
  padding:16px 18px;
  border-top:1px solid rgba(198,220,198,.09);
  background:rgba(10,24,14,.06);
  font-size:12px;
}

tbody tr:hover { background:rgba(95,224,138,.11); }

.company-name {
  font-weight:800;
  color:#edf2e5;
}

.old-name {
  display:block;
  margin-top:4px;
  color:#9aab9d;
  font-size:10px;
}

.cin {
  font:11px "JetBrains Mono";
  color:#c2d0c3;
  white-space:nowrap;
}

.type-pill {
  display:inline-block;
  padding:5px 9px;
  border:1px solid rgba(226,189,85,.24);
  border-radius:7px;
  background:rgba(226,189,85,.08);
  color:#e2c975;
  font-size:9px;
  font-weight:800;
}

.status-pill {
  display:inline-block;
  padding:5px 9px;
  border-radius:7px;
  font-size:9px;
  font-weight:800;
}

.status-active { background:rgba(95,224,138,.12);color:var(--bill); }
.status-strike { background:rgba(240,98,90,.14);color:#ff8178; }
.status-liquidation { background:rgba(226,189,85,.13);color:var(--gold); }
.status-dormant { background:rgba(160,170,160,.13);color:#bdc6bc; }

.match {
  color:var(--bill);
  font-size:10px;
  font-weight:800;
}

.empty {
  padding:55px 20px;
  text-align:center;
  background:radial-gradient(ellipse at 50% 0%,rgba(95,224,138,.10),transparent 70%);
}

.empty-icon {
  font-size:36px;
  margin-bottom:12px;
}

.fun-line {
  color:var(--gold);
  font:italic 600 16px "Playfair Display";
}

.empty h3 {
  margin:12px 0;
  font:700 23px "Playfair Display";
}

.empty p {
  max-width:550px;
  margin:auto;
  color:var(--muted);
  font-size:12px;
  line-height:1.8;
}

.nearby-list {
  display:flex;
  gap:8px;
  justify-content:center;
  flex-wrap:wrap;
  margin:18px auto 8px;
}

.empty-actions {
  display:flex;
  gap:8px;
  justify-content:center;
  flex-wrap:wrap;
  margin-top:20px;
}

.results-foot {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  padding:14px 20px;
  border-top:1px solid var(--line);
  color:var(--muted);
  font-size:11px;
  background:rgba(15,32,20,.25);
}

.pagination {
  display:flex;
  gap:5px;
}

.page-btn {
  width:31px;
  height:31px;
  border:1px solid var(--line);
  border-radius:9px;
  background:transparent;
  color:var(--muted);
}

.page-btn.current {
  border-color:var(--bill);
  background:rgba(95,224,138,.12);
  color:var(--bill);
}

.page-btn:disabled {
  opacity:.3;
  cursor:not-allowed;
}

.note {
  margin:14px 4px;
  color:#91a093;
  font-size:10px;
  line-height:1.7;
}

footer {
  display:flex;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:14px;
  margin-top:30px;
  color:#849286;
  font-size:10px;
}

.toast {
  position:fixed;
  right:22px;
  bottom:22px;
  z-index:100;
  padding:14px 18px;
  border:1px solid rgba(95,224,138,.3);
  border-radius:13px;
  background:#13271a;
  color:var(--bill);
  font-size:12px;
  opacity:0;
  transform:translateY(10px);
  transition:.25s;
  pointer-events:none;
}

.toast.show {
  opacity:1;
  transform:translateY(0);
}

.modal-backdrop {
  position:fixed;
  inset:0;
  z-index:80;
  display:none;
  align-items:center;
  justify-content:center;
  padding:20px;
  background:rgba(0,0,0,.65);
  backdrop-filter:blur(8px);
}

.modal-backdrop.open { display:flex; }

.modal {
  width:min(500px,100%);
  padding:26px;
  border:1px solid rgba(198,220,198,.2);
  border-radius:24px;
  background:rgba(14,29,19,.97);
}

.modal h2 {
  margin:0 0 8px;
  font:700 22px "Playfair Display";
}

.modal p {
  color:var(--muted);
  font-size:12px;
  line-height:1.7;
}

.file-input {
  display:block;
  width:100%;
  margin:18px 0;
  padding:13px;
  border:1px solid var(--line);
  border-radius:13px;
  background:rgba(7,20,13,.65);
  color:var(--foreground);
}

.modal-actions {
  display:flex;
  justify-content:flex-end;
  gap:8px;
}

@media(max-width:760px) {
  header {padding:0 16px}
  main {width:calc(100% - 22px);padding-top:24px}
  .hero {min-height:570px;padding:46px 23px 95px}
  #hero3d {width:100%;opacity:.5}
  h1 {font-size:clamp(2.5rem,12vw,3.7rem)}
  .search-wrap {margin:-55px 8px 0}
  .search-panel {padding:17px}
  .search-row {flex-direction:column}
  .primary-btn {width:100%}
  .filter {min-width:calc(50% - 8px)}
  .results-head,.results-foot {align-items:flex-start;flex-direction:column}
}

@media(prefers-reduced-motion:reduce) {
  *,*::before,*::after {
    animation-duration:.01ms!important;
    transition-duration:.01ms!important;
  }
}
</style>
</head>

<body>

<canvas id="market-bg"></canvas>

<header>
  <a class="brand" href="#">
    <span class="brand-mark"><span>F</span></span>
    <span class="brand-name">
      filesure
      <small class="brand-sub">COMPANY INTELLIGENCE</small>
    </span>
  </a>
  <span class="secure">♢ SECURE SEARCH</span>
</header>

<main>

<section class="hero">
  <canvas id="hero3d"></canvas>
  <span class="hero-code">FS · 2026 · INDIA</span>

  <div class="hero-copy">
    <div class="eyebrow rise">
      <i></i> Company search · India
    </div>

    <h1 class="rise">
      Find the company.<br>
      <span class="text-brand">Know the details.</span>
    </h1>

    <p class="rise">
      Search company and LLP records by name, former name or
      identification number. Find the right entity, even when
      the spelling isn't exact.
    </p>

    <div class="hero-chips rise">
      ✦ Smart name matching <b>·</b>
      Company identifiers <b>·</b>
      Helpful filters
    </div>
  </div>
</section>

<section class="search-wrap">
<div class="search-panel">

  <div class="section-label">SEARCH THE COMPANY REGISTER</div>

  <form id="searchForm" class="search-row">
    <div class="search-input-wrap">
      <span class="search-icon">⌕</span>

      <input
        id="searchInput"
        type="text"
        autocomplete="off"
        placeholder="Try a company name, former name or CIN / LLPIN..."
      >

      <button type="button" class="clear-search" id="clearSearch" hidden>×</button>

      <div class="suggestions glass" id="suggestions" hidden></div>
    </div>

    <button class="primary-btn" type="submit">
      Search companies →
    </button>
  </form>

  <div class="filters">

    <div class="filter">
      <label for="stateFilter">State / UT</label>
      <select id="stateFilter">
        <option value="">All states & UTs</option>
      </select>
    </div>

    <div class="filter">
      <label for="statusFilter">Company status</label>
      <select id="statusFilter">
        <option value="">All statuses</option>
      </select>
    </div>

    <div class="filter">
      <label for="typeFilter">Entity type</label>
      <select id="typeFilter">
        <option value="">All entity types</option>
      </select>
    </div>

    <button class="ghost-btn reset" id="resetFilters">
      ↺ Reset filters
    </button>

  </div>
</div>
</section>

<section class="results">

  <div class="results-head">
    <div>
      <div class="results-title">Company register</div>
      <div class="results-sub" id="countLabel"></div>
    </div>

    <div class="result-actions">
      <button class="ghost-btn" id="importBtn">＋ Import CSV</button>
      <button class="ghost-btn" id="downloadBtn">↓ Download CSV</button>
    </div>
  </div>

  <div class="table-scroll" id="tableArea">
    <table>
      <thead>
        <tr>
          <th>Company / LLP name</th>
          <th>Identification number</th>
          <th>State</th>
          <th>Entity type</th>
          <th>Status</th>
          <th>Match</th>
        </tr>
      </thead>
      <tbody id="companyRows"></tbody>
    </table>
  </div>

  <div class="results-foot">
    <span id="rangeLabel"></span>
    <div class="pagination" id="pagination"></div>
  </div>

</section>

<p class="note">
  Company directory prototype. Verify statutory information against
  official MCA sources before relying on it.
</p>

<footer>
  <span>© 2026 FileSure · Company intelligence made clearer</span>
  <span>Independent project prototype</span>
</footer>

</main>

<div class="modal-backdrop" id="importModal">
  <div class="modal">
    <h2>Import company dataset</h2>
    <p>
      Choose a CSV containing Company Name and CIN / LLPIN.
      Other fields such as state, status, entity type and former name
      are supported.
    </p>

    <input class="file-input" id="csvFile" type="file" accept=".csv">

    <p id="importMessage"></p>

    <div class="modal-actions">
      <button class="ghost-btn" id="cancelImport">Cancel</button>
      <button class="primary-btn" id="confirmImport">Import CSV</button>
    </div>
  </div>
</div>

<div class="toast" id="toast"></div>

<script>
// Replace this sample list by importing your actual CSV dataset.
const INITIAL_COMPANIES = [
  {name:"ARR Ventures Private Limited",cin:"U62000TN2020PTC135001",state:"Tamil Nadu",status:"Active",type:"Private Limited",oldName:""},
  {name:"ARR Technologies Private Limited",cin:"U72900TN2019PTC129002",state:"Tamil Nadu",status:"Active",type:"Private Limited",oldName:""},
  {name:"Sunrise Digital Solutions Private Limited",cin:"U72200TN2018PTC124003",state:"Tamil Nadu",status:"Active",type:"Private Limited",oldName:"Sunrise Web Solutions"},
  {name:"GreenLeaf Innovations Private Limited",cin:"U01100KA2021PTC145004",state:"Karnataka",status:"Active",type:"Private Limited",oldName:""},
  {name:"Blue Horizon Technologies Limited",cin:"L72900MH2017PLC291005",state:"Maharashtra",status:"Active",type:"Public Limited",oldName:""},
  {name:"Future Grid Energy Private Limited",cin:"U40100DL2022PTC398006",state:"Delhi",status:"Active",type:"Private Limited",oldName:""},
  {name:"Golden Oak Finance Private Limited",cin:"U65990MH2016PTC280007",state:"Maharashtra",status:"Strike Off",type:"Private Limited",oldName:""},
  {name:"Emerald Foods and Beverages LLP",cin:"AAB-1234",state:"Karnataka",status:"Active",type:"LLP",oldName:""},
  {name:"Velora Systems Private Limited",cin:"U72900TN2020PTC138009",state:"Tamil Nadu",status:"Under Liquidation",type:"Private Limited",oldName:""},
  {name:"Nova Healthcare Limited",cin:"U85100DL2015PLC286010",state:"Delhi",status:"Active",type:"Public Limited",oldName:""}
];

let companies=INITIAL_COMPANIES.slice();
let filtered=[];
let page=1;
const PAGE_SIZE=10;

const $=id=>document.getElementById(id);

function escapeHtml(value) {
  return String(value??"").replace(/[&<>"']/g,ch=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}

function norm(value) {
  return String(value??"")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .replace(/[^a-z0-9]+/g," ")
    .trim();
}

function editDistance(a,b) {
  let prev=Array.from({length:b.length+1},(_,i)=>i);

  for(let i=1;i<=a.length;i++) {
    let cur=[i];

    for(let j=1;j<=b.length;j++) {
      cur[j]=Math.min(
        cur[j-1]+1,
        prev[j]+1,
        prev[j-1]+(a[i-1]===b[j-1]?0:1)
      );
    }

    prev=cur;
  }

  return prev[b.length];
}

function similarity(a,b) {
  if(!a||!b)return 0;
  if(a===b)return 1;
  if(a.includes(b)||b.includes(a))return .95;

  return Math.max(0,1-editDistance(a,b)/Math.max(a.length,b.length));
}

function scoreCompany(c,q) {
  if(!q)return 1;

  const needle=norm(q);

  const fields=[c.name,c.oldName,c.cin]
    .filter(Boolean)
    .map(norm);

  let score=0;

  for(const field of fields) {
    score=Math.max(score,similarity(field,needle));

    const words=needle.split(" ").filter(Boolean);

    if(words.length>1) {
      const hits=words.filter(w=>field.includes(w)).length;
      score=Math.max(score,hits/words.length*.88);
    }
  }

  return score;
}

function getQuery() {
  return $("searchInput").value.trim();
}

function applySearch() {
  const q=getQuery();

  const state=$("stateFilter").value;
  const status=$("statusFilter").value;
  const type=$("typeFilter").value;

  filtered=companies
    .filter(c=>
      (!state||c.state===state)&&
      (!status||c.status===status)&&
      (!type||c.type===type)
    )
    .map(c=>({...c,score:scoreCompany(c,q)}))
    .filter(c=>!q||c.score>=.32)
    .sort((a,b)=>b.score-a.score);

  page=1;
  render();
}

function matchLabel(score) {
  if(!getQuery())return "Directory";
  if(score>=.96)return "Exact match";
  if(score>=.78)return "Strong match";
  if(score>=.55)return "Close match";
  return "Possible match";
}

function statusClass(status) {
  if(status==="Active")return "status-active";
  if(status==="Strike Off")return "status-strike";
  if(status==="Under Liquidation")return "status-liquidation";
  return "status-dormant";
}

function render() {
  const total=filtered.length;
  const pages=Math.max(1,Math.ceil(total/PAGE_SIZE));
  page=Math.min(page,pages);

  const start=(page-1)*PAGE_SIZE;
  const rows=filtered.slice(start,start+PAGE_SIZE);

  $("countLabel").textContent=
    `${companies.length.toLocaleString()} companies in directory`;

  $("rangeLabel").textContent=total
    ?`Showing ${start+1}-${Math.min(start+PAGE_SIZE,total)} of ${total}`
    :"No companies to display";

  if(!rows.length) {
    const messages=[
      "Well... that company is playing hide-and-seek!",
      "Even the best detectives need a second clue.",
      "That search went on a little adventure. Let's try another route!",
      "No match yet. Don't let one tricky search defeat you!",
      "The company is being mysterious today. Try another clue!",
      "Hmm... our company radar needs a little more information.",
      "Not found! But the next search might be the jackpot."
    ];

    const nearest=companies
      .map((c,index)=>({...c,index,score:scoreCompany(c,getQuery())}))
      .sort((a,b)=>b.score-a.score)
      .slice(0,4);

    $("tableArea").innerHTML=`
      <div class="empty">
        <div class="empty-icon">🕵️‍♀️</div>
        <div class="fun-line">${messages[Math.floor(Math.random()*messages.length)]}</div>

        <h3>We haven't found that company... yet!</h3>

        <p>
          Don't give up! Try a shorter name, check your spelling,
          search using the CIN / LLPIN, or explore these nearby matches.
        </p>

        <div class="nearby-list">
          ${nearest.map(c=>`
            <button class="ghost-btn" onclick="pickCompany(${c.index})">
              ${escapeHtml(c.name)}
            </button>
          `).join("")}
        </div>

        <div class="empty-actions">
          <button class="ghost-btn" onclick="shortenSearch()">✂ Shorten search</button>
          <button class="ghost-btn" onclick="clearFilters()">↺ Clear filters</button>
          <button class="ghost-btn" onclick="surpriseCompany()">🎲 Surprise me</button>
          <button class="ghost-btn" onclick="showAll()">Explore all companies</button>
        </div>
      </div>
    `;
  } else {
    $("tableArea").innerHTML=`
      <table>
        <thead>
          <tr>
            <th>Company / LLP name</th>
            <th>Identification number</th>
            <th>State</th>
            <th>Entity type</th>
            <th>Status</th>
            <th>Match</th>
          </tr>
        </thead>
        <tbody id="companyRows">
          ${rows.map(c=>`
            <tr>
              <td>
                <span class="company-name">${escapeHtml(c.name)}</span>
                ${c.oldName?`<span class="old-name">Formerly: ${escapeHtml(c.oldName)}</span>`:""}
              </td>
              <td class="cin">${escapeHtml(c.cin)}</td>
              <td>${escapeHtml(c.state)}</td>
              <td><span class="type-pill">${escapeHtml(c.type)}</span></td>
              <td><span class="status-pill ${statusClass(c.status)}">${escapeHtml(c.status)}</span></td>
              <td><span class="match">✦ ${matchLabel(c.score)}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }

  const nav=$("pagination");
  nav.innerHTML="";

  function addButton(label,target,disabled,current=false) {
    const b=document.createElement("button");
    b.className="page-btn"+(current?" current":"");
    b.textContent=label;
    b.disabled=disabled;
    b.onclick=()=>{page=target;render();};
    nav.appendChild(b);
  }

  addButton("‹",page-1,page===1);

  for(let p=Math.max(1,page-2);p<=Math.min(pages,page+2);p++) {
    addButton(String(p),p,false,p===page);
  }

  addButton("›",page+1,page===pages);
}

function pickCompany(index) {
  const c=companies[index];
  if(!c)return;

  $("searchInput").value=c.name;
  $("suggestions").hidden=true;
  $("clearSearch").hidden=false;
  applySearch();
}

function shortenSearch() {
  $("searchInput").value=getQuery().split(/\s+/)[0]||"";
  $("suggestions").hidden=true;
  applySearch();
}

function clearFilters() {
  $("stateFilter").value="";
  $("statusFilter").value="";
  $("typeFilter").value="";
  applySearch();
}

function showAll() {
  $("searchInput").value="";
  $("clearSearch").hidden=true;
  $("suggestions").hidden=true;
  clearFilters();
}

function surpriseCompany() {
  const index=Math.floor(Math.random()*companies.length);
  pickCompany(index);
  toast("Surprise discovery! 🎲");
}

function showSuggestions() {
  const q=getQuery();
  const box=$("suggestions");

  if(q.length<2) {
    box.hidden=true;
    box.innerHTML="";
    return;
  }

  const matches=companies
    .map((c,index)=>({c,index,score:scoreCompany(c,q)}))
    .filter(x=>x.score>=.35)
    .sort((a,b)=>b.score-a.score)
    .slice(0,7);

  if(!matches.length) {
    box.innerHTML=`
      <div class="suggestion-heading">No quick match yet</div>
      <button class="suggestion-item" onclick="surpriseCompany()">
        <span>
          <span class="suggestion-name">Surprise me with a company</span>
          <span class="suggestion-meta">Discover something unexpected</span>
        </span>
        <span class="suggestion-arrow">✦</span>
      </button>
    `;
    box.hidden=false;
    return;
  }

  box.innerHTML=`
    <div class="suggestion-heading">Quick matches · ${matches.length} suggestions</div>
    ${matches.map(x=>`
      <button class="suggestion-item" onclick="pickCompany(${x.index})">
        <span>
          <span class="suggestion-name">${escapeHtml(x.c.name)}</span>
          <span class="suggestion-meta">${escapeHtml(x.c.cin)} · ${escapeHtml(x.c.state)}</span>
        </span>
        <span class="suggestion-arrow">↗</span>
      </button>
    `).join("")}
  `;

  box.hidden=false;
}

function fillFilters() {
  const configs=[
    ["stateFilter","state"],
    ["statusFilter","status"],
    ["typeFilter","type"]
  ];

  for(const [id,key] of configs) {
    const values=[...new Set(companies.map(c=>c[key]).filter(Boolean))].sort();
    const select=$(id);
    const label=key==="state"?"All states & UTs":key==="status"?"All statuses":"All entity types";

    select.innerHTML=`<option value="">${label}</option>`+
      values.map(v=>`<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
  }
}

function toast(message) {
  const el=$("toast");
  el.textContent=message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer=setTimeout(()=>el.classList.remove("show"),2800);
}

// CSV export
function downloadCsv() {
  const headers=["Company Name","Old Name","CIN / LLPIN","State","Status","Entity Type"];

  const quote=v=>`"${String(v??"").replace(/"/g,'""')}"`;

  const lines=[
    headers.join(","),
    ...filtered.map(c=>[
      c.name,c.oldName,c.cin,c.state,c.status,c.type
    ].map(quote).join(","))
  ];

  const blob=new Blob(["\uFEFF"+lines.join("\r\n")],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;
  a.download="filesure-company-results.csv";
  a.click();
  URL.revokeObjectURL(url);
}

// CSV parser
function parseCsv(text) {
  const rows=[];
  let row=[],field="",quoted=false;

  for(let i=0;i<text.length;i++) {
    const ch=text[i];
    const next=text[i+1];

    if(quoted) {
      if(ch==='"'&&next==='"') {
        field+='"';
        i++;
      } else if(ch==='"') {
        quoted=false;
      } else {
        field+=ch;
      }
    } else if(ch==='"') {
      quoted=true;
    } else if(ch===",") {
      row.push(field);
      field="";
    } else if(ch==="\n") {
      row.push(field);
      rows.push(row);
      row=[];
      field="";
    } else if(ch!=="\r") {
      field+=ch;
    }
  }

  if(field.length||row.length) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function companiesFromCsv(text) {
  const rows=parseCsv(text.replace(/^\uFEFF/,""))
    .filter(r=>r.some(v=>String(v).trim()));

  if(rows.length<2) {
    throw new Error("The CSV must contain headers and company records.");
  }

  const headers=rows[0].map(h=>norm(h).replace(/\s/g,""));

  const find=aliases=>headers.findIndex(h=>aliases.includes(h));

  const ix={
    name:find(["companyname","name","entityname","llpname"]),
    oldName:find(["oldname","formername","previousname"]),
    cin:find(["cin","cinllpin","llpin","companynumber","identificationnumber"]),
    state:find(["state","registeredstate","stateut"]),
    status:find(["status","companystatus"]),
    type:find(["type","entitytype","companytype"])
  };

  if(ix.name<0||ix.cin<0) {
    throw new Error("Required columns: Company Name and CIN / LLPIN.");
  }

  return rows.slice(1).map(r=>{
    const get=k=>ix[k]>=0?String(r[ix[k]]??"").trim():"";
    const cin=get("cin");
    const marker=cin.match(/(PTC|PLC|LLP)/i);

    const inferred={
      PTC:"Private Limited",
      PLC:"Public Limited",
      LLP:"LLP"
    };

    return {
      name:get("name"),
      oldName:get("oldName"),
      cin,
      state:get("state"),
      status:get("status")||"Active",
      type:get("type")||inferred[(marker?.[1]||"").toUpperCase()]||"Private Limited"
    };
  }).filter(c=>c.name&&c.cin);
}

// Events
$("searchForm").addEventListener("submit",e=>{
  e.preventDefault();
  $("suggestions").hidden=true;
  applySearch();
});

$("searchInput").addEventListener("input",()=>{
  $("clearSearch").hidden=!getQuery();
  showSuggestions();
});

$("searchInput").addEventListener("focus",showSuggestions);

$("searchInput").addEventListener("keydown",e=>{
  if(e.key==="Escape")$("suggestions").hidden=true;
  if(e.key==="Enter")$("suggestions").hidden=true;
});

document.addEventListener("click",e=>{
  if(!e.target.closest(".search-input-wrap")) {
    $("suggestions").hidden=true;
  }
});

$("clearSearch").addEventListener("click",()=>{
  $("searchInput").value="";
  $("clearSearch").hidden=true;
  $("suggestions").hidden=true;
  applySearch();
});

["stateFilter","statusFilter","typeFilter"].forEach(id=>{
  $(id).addEventListener("change",applySearch);
});

$("resetFilters").addEventListener("click",showAll);
$("downloadBtn").addEventListener("click",downloadCsv);

$("importBtn").addEventListener("click",()=>{
  $("importModal").classList.add("open");
  $("importMessage").textContent="";
});

$("cancelImport").addEventListener("click",()=>{
  $("importModal").classList.remove("open");
});

$("confirmImport").addEventListener("click",async()=>{
  const file=$("csvFile").files[0];

  if(!file) {
    $("importMessage").textContent="Please choose a CSV file.";
    return;
  }

  try {
    const imported=companiesFromCsv(await file.text());

    if(!imported.length) {
      throw new Error("No valid company records found.");
    }

    companies=imported;
    fillFilters();
    $("importModal").classList.remove("open");
    showAll();
    toast(`Imported ${companies.length} companies successfully!`);
  } catch(err) {
    $("importMessage").textContent=err.message;
  }
});

// Initial setup
fillFilters();
applySearch();
</script>

<script type="module">
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

// Animated market backdrop
const canvas=document.getElementById("market-bg");
const ctx=canvas.getContext("2d");

let W=0,H=0,dpr=1,frame=0;
const pointer={x:.5,y:.5};

function resize() {
  dpr=Math.min(devicePixelRatio||1,1.8);
  W=innerWidth;
  H=innerHeight;

  canvas.width=W*dpr;
  canvas.height=H*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
}

function rosette(x,y,r,alpha) {
  ctx.save();
  ctx.translate(x,y);
  ctx.strokeStyle=`rgba(95,224,138,${alpha})`;
  ctx.lineWidth=.7;

  for(let i=0;i<48;i++) {
    ctx.rotate(Math.PI/24);
    ctx.beginPath();
    ctx.ellipse(0,r*.45,r*.15,r*.55,0,0,Math.PI*2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawBackground() {
  ctx.clearRect(0,0,W,H);

  const gradient=ctx.createLinearGradient(0,0,0,H);
  gradient.addColorStop(0,"#06120b");
  gradient.addColorStop(1,"#0c2417");

  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,W,H);

  ctx.strokeStyle="rgba(130,180,135,.055)";

  for(let x=0;x<W;x+=44) {
    ctx.beginPath();
    ctx.moveTo(x,0);
    ctx.lineTo(x,H);
    ctx.stroke();
  }

  for(let y=0;y<H;y+=44) {
    ctx.beginPath();
    ctx.moveTo(0,y);
    ctx.lineTo(W,y);
    ctx.stroke();
  }

  rosette(W*.83,H*.22,Math.min(W,H)*.23,.10);
  rosette(W*.13,H*.79,Math.min(W,H)*.17,.075);

  ctx.save();
  ctx.globalAlpha=.07;
  ctx.fillStyle="#e2bd55";
  ctx.font="bold 180px Georgia";
  ctx.fillText("$",W*.72,H*.78);
  ctx.restore();

  const base=H*.68;
  const step=16;
  const offset=(frame*.22)%step;
  const count=Math.ceil(W/step)+4;

  for(let i=0;i<count;i++) {
    const x=i*step-offset;

    const wave=Math.sin(i*.18+frame*.006)*34+
                Math.sin(i*.047)*58;

    const open=base-wave;
    const close=open+Math.sin(i*.8+frame*.009)*25;

    const high=Math.min(open,close)-18;
    const low=Math.max(open,close)+18;

    ctx.strokeStyle=i%5===0
      ?"rgba(95,224,138,.45)"
      :"rgba(240,98,90,.30)";

    ctx.fillStyle=i%5===0
      ?"rgba(95,224,138,.22)"
      :"rgba(240,98,90,.16)";

    ctx.beginPath();
    ctx.moveTo(x+5,high);
    ctx.lineTo(x+5,low);
    ctx.stroke();

    ctx.fillRect(
      x,
      Math.min(open,close),
      10,
      Math.max(3,Math.abs(close-open))
    );
  }

  ctx.beginPath();

  for(let x=0;x<=W;x+=5) {
    const y=base-50-
      Math.sin(x*.009+frame*.004)*36-
      Math.sin(x*.022+frame*.002)*13;

    if(x===0)ctx.moveTo(x,y);
    else ctx.lineTo(x,y);
  }

  ctx.strokeStyle="rgba(226,189,85,.65)";
  ctx.lineWidth=1.5;
  ctx.shadowColor="#e2bd55";
  ctx.shadowBlur=12;
  ctx.stroke();
  ctx.shadowBlur=0;

  // Pointer-following decorative crosshair
  ctx.strokeStyle="rgba(226,189,85,.22)";
  ctx.setLineDash([3,7]);
  ctx.beginPath();
  ctx.moveTo(pointer.x*W,0);
  ctx.lineTo(pointer.x*W,H);
  ctx.stroke();
  ctx.setLineDash([]);

  frame++;

  if(!reduced)requestAnimationFrame(drawBackground);
}

resize();
drawBackground();

addEventListener("resize",resize);

addEventListener("pointermove",e=>{
  pointer.x=e.clientX/W;
  pointer.y=e.clientY/H;
});

// Actual rotating 3D coin and detailed dollar banknotes
if(!reduced) {
  import("https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js")
  .then(THREE=>{

    const canvas=document.getElementById("hero3d");

    const renderer=new THREE.WebGLRenderer({
      canvas,
      alpha:true,
      antialias:true
    });

    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
    renderer.outputColorSpace=THREE.SRGBColorSpace;

    const scene=new THREE.Scene();

    const camera=new THREE.PerspectiveCamera(
      38,
      canvas.clientWidth/canvas.clientHeight,
      .1,
      100
    );

    camera.position.set(0,0,7.6);

    scene.add(new THREE.AmbientLight(0xffffff,1.6));

    const goldLight=new THREE.PointLight(0xffe6a6,75);
    goldLight.position.set(3,4,5);
    scene.add(goldLight);

    const greenLight=new THREE.PointLight(0x5fe08a,45);
    greenLight.position.set(-3,-2,3);
    scene.add(greenLight);

    // Coin
    const coin=new THREE.Group();

    const coinMaterial=new THREE.MeshStandardMaterial({
      color:0xe2bd55,
      metalness:.9,
      roughness:.22
    });

    const disk=new THREE.Mesh(
      new THREE.CylinderGeometry(1.05,1.05,.16,96),
      coinMaterial
    );

    disk.rotation.x=Math.PI/2;
    coin.add(disk);

    const ring=new THREE.Mesh(
      new THREE.TorusGeometry(.94,.045,12,96),
      new THREE.MeshStandardMaterial({
        color:0xffe19a,
        metalness:.9,
        roughness:.2
      })
    );

    ring.position.z=.09;
    coin.add(ring);

    // Dollar symbol coin face
    const faceCanvas=document.createElement("canvas");
    faceCanvas.width=512;
    faceCanvas.height=512;

    const fc=faceCanvas.getContext("2d");

    fc.fillStyle="#d9b44c";
    fc.fillRect(0,0,512,512);

    for(let r=20;r<250;r+=13) {
      fc.strokeStyle="rgba(255,238,170,.35)";
      fc.lineWidth=2;
      fc.beginPath();
      fc.arc(256,256,r,0,Math.PI*2);
      fc.stroke();
    }

    fc.strokeStyle="#8c6a24";
    fc.lineWidth=9;
    fc.beginPath();
    fc.arc(256,256,215,0,Math.PI*2);
    fc.stroke();

    fc.fillStyle="#fff0bd";
    fc.font="bold 230px Georgia";
    fc.textAlign="center";
    fc.textBaseline="middle";
    fc.fillText("$",256,268);

    const faceTexture=new THREE.CanvasTexture(faceCanvas);
    faceTexture.colorSpace=THREE.SRGBColorSpace;

    const face=new THREE.Mesh(
      new THREE.CircleGeometry(.91,96),
      new THREE.MeshStandardMaterial({
        map:faceTexture,
        metalness:.7,
        roughness:.3
      })
    );

    face.position.z=.095;
    coin.add(face);

    coin.position.set(.8,.05,0);
    scene.add(coin);

    // Orbit ring
    const orbit=new THREE.Mesh(
      new THREE.TorusGeometry(1.72,.025,8,128),
      new THREE.MeshStandardMaterial({
        color:0x5fe08a,
        metalness:.6,
        roughness:.3,
        transparent:true,
        opacity:.85
      })
    );

    orbit.rotation.set(.8,.25,.3);
    orbit.position.set(.8,.05,-.1);
    scene.add(orbit);

    // Banknote texture
    const billCanvas=document.createElement("canvas");
    billCanvas.width=640;
    billCanvas.height=340;

    const bc=billCanvas.getContext("2d");

    const billGradient=bc.createLinearGradient(0,0,640,340);
    billGradient.addColorStop(0,"#a5dca6");
    billGradient.addColorStop(.5,"#43a66a");
    billGradient.addColorStop(1,"#bce4a4");

    bc.fillStyle=billGradient;
    bc.fillRect(0,0,640,340);

    // Engraved banknote lines
    for(let i=0;i<28;i++) {
      bc.strokeStyle=`rgba(230,255,210,${.15+(i%4)*.025})`;
      bc.lineWidth=1.3;
      bc.beginPath();
      bc.ellipse(320,170,90+i*9,48+i*5,0,0,Math.PI*2);
      bc.stroke();
    }

    // Decorative border
    bc.strokeStyle="#e7ca76";
    bc.lineWidth=9;
    bc.strokeRect(15,15,610,310);

    bc.strokeStyle="rgba(255,245,190,.85)";
    bc.lineWidth=2;
    bc.strokeRect(28,28,584,284);

    bc.fillStyle="#123d28";
    bc.font="bold 42px Georgia";
    bc.fillText("FILESURE RESERVE",48,72);

    // Main dollar symbol
    bc.font="bold 116px Georgia";
    bc.textAlign="center";
    bc.textBaseline="middle";
    bc.fillStyle="#fff0bd";
    bc.fillText("$",320,174);

    // Denomination
    bc.font="bold 48px Georgia";
    bc.fillStyle="#f6e9b7";
    bc.fillText("100",535,282);

    bc.font="bold 24px Georgia";
    bc.fillStyle="#17452d";
    bc.textAlign="left";
    bc.fillText("SECURE • VERIFIED • INDIA",48,286);

    const billTexture=new THREE.CanvasTexture(billCanvas);
    billTexture.colorSpace=THREE.SRGBColorSpace;

    // Create eight individually rotating notes
    const notes=new THREE.Group();
    scene.add(notes);

    for(let i=0;i<8;i++) {
      const note=new THREE.Group();

      const material=new THREE.MeshStandardMaterial({
        map:billTexture,
        metalness:.22,
        roughness:.45,
        side:THREE.DoubleSide
      });

      const paper=new THREE.Mesh(
        new THREE.PlaneGeometry(1.42,.76),
        material
      );

      note.add(paper);

      // Gold outline
      const border=new THREE.Mesh(
        new THREE.PlaneGeometry(1.48,.82),
        new THREE.MeshStandardMaterial({
          color:0xe2bd55,
          metalness:.7,
          roughness:.3,
          side:THREE.DoubleSide
        })
      );

      border.position.z=-.012;
      note.add(border);

      const angle=i/8*Math.PI*2;
      const radius=2.05+(i%2)*.32;

      note.position.set(
        .8+Math.cos(angle)*radius,
        Math.sin(angle)*1.38,
        .1-Math.sin(angle)*.48
      );

      note.rotation.set(
        (i%2?-.42:.42),
        angle*.65,
        angle*.35
      );

      note.userData={
        angle,
        radius,
        index:i
      };

      notes.add(note);
    }

    let t=0;
    let mouseX=0;
    let mouseY=0;

    addEventListener("pointermove",e=>{
      mouseX=(e.clientX/innerWidth-.5)*.35;
      mouseY=(e.clientY/innerHeight-.5)*.25;
    });

    function resize3D() {
      const w=canvas.clientWidth;
      const h=canvas.clientHeight;

      if(!w||!h)return;

      renderer.setSize(w,h,false);
      camera.aspect=w/h;
      camera.updateProjectionMatrix();
    }

    const observer=new ResizeObserver(resize3D);
    observer.observe(canvas);

    function animate() {
      requestAnimationFrame(animate);

      t+=.008;

      // Coin rotates independently
      coin.rotation.y=Math.sin(t*.7)*.3+mouseX;
      coin.rotation.x=Math.cos(t*.5)*.16+mouseY;
      coin.rotation.z=Math.sin(t*.35)*.08;

      coin.position.y=.05+Math.sin(t)*.11;

      // Every banknote visibly spins and tilts
      notes.children.forEach((note,i)=>{

        const angle=note.userData.angle+t*(i%2?.42:.31);
        const radius=note.userData.radius;

        note.position.x=.8+Math.cos(angle)*radius;
        note.position.y=Math.sin(angle)*1.42;
        note.position.z=.12+Math.sin(angle*1.7+i)*.42;

        note.rotation.x=Math.sin(t*1.2+i)*.62+mouseY;
        note.rotation.y=Math.cos(t*.9+i*1.3)*.9+mouseX;
        note.rotation.z=Math.sin(t*.8+i)*.42+angle*.3;
      });

      orbit.rotation.z=t*.24;

      renderer.render(scene,camera);
    }

    animate();

  })
  .catch(error=>console.warn("3D animation unavailable:",error));
}
</script>

</body>
</html>
</CodeBlock>

**Important:** This version includes sample company records to demonstrate the website. It does not contain the full 600-company dataset from your earlier Excel upload. Use **Import CSV** to load the complete dataset.

---

## User

There is something rotating like a rectangle field. Please remove that. And I have given you 600 company names that only should be visible, not other things, random things. Please revise chat

---

## ChatGPT

I’ll remove the spinning rectangular border effect around the search panel. I’ll also make the company directory use only the 600 records from your Excel file—no sample, invented, or random company names. The “Surprise me” feature and random suggestions will be removed too.

It seems like I can’t do more advanced data analysis right now. Please try again later.

I was unable to invoke the file-editing tool, so I couldn't generate the revised HTML download.

I have identified the exact changes needed:
- Remove all five floating, rotating rectangular banknote decorations.
- Keep the original design and background.
- Use exactly the 600 company records from your `companies.xlsx` file.
- Ensure autocomplete and search suggestions come only from those 600 records.
- Remove sample and random company suggestions.
- Keep the company search, filters, pagination and CSV export.

I haven't changed your existing HTML file. I don't want to give you a download link that falsely claims these edits have been applied.

---

## User

give me html code fully

---

## ChatGPT

It seems like I can’t do more advanced data analysis right now. Please try again later.

I was unable to invoke the `python_user_visible.exec` tool, so I couldn't generate the revised full HTML file.

I have the original HTML and your `companies.xlsx` file containing the 600 records. The revision needs to preserve those exact 600 companies, remove the rotating rectangular decorations, and prevent sample or random company records from appearing.

I don't want to paste a replacement with invented company data or claim a file has been updated when it hasn't.

---

## User

give me full code

---

## ChatGPT

It seems like I can’t do more advanced data analysis right now. Please try again later.

I was unable to invoke the `python_user_visible.exec` tool, so I couldn't generate the revised HTML file.

I can confirm the source file contains your 600-company dataset. I don't want to give you incomplete code or invent company records. The requested changes are to remove the rotating rectangular decorations and keep the website limited to those exact 600 companies.

---

## User

Remove the rectangular thing alone in the website and give me the full . 600 company which I just pasted. That alone you remove

---

## ChatGPT

It seems like I can’t do more advanced data analysis right now. Please try again later.

I was unable to invoke the `python_user_visible.exec` tool, so I couldn't create the revised `.html` file.

I understand your exact requirement: **remove only the floating rectangular decorations**. Keep the rest of your original website exactly as it is, including the background, coin, features, and all 600 company names from your Excel file. No other changes.

---

## User

yee giv e me html code alone

---

## ChatGPT

I understand. You want the **complete HTML code**, with only the rotating rectangular decorations removed.

I can’t access the file-generation tool right now, so I can’t safely reproduce your full original HTML and its 600 company records without risking missing or changing data.

Please upload your original `index(6).html` again. I’ll use that exact file and remove only the rectangular decorations, leaving everything else unchanged.

---

## User

file:///C:/Users/HP/Downloads/preview%20(2).html

---

## ChatGPT

That is a local file path from your computer, so I can't open it directly.

Please **upload `preview (2).html` here as an attachment**.

I'll remove only the rotating rectangular decorations and preserve:
- All 600 original company names.
- The existing website design and background.
- All search features and functionality.

I'll return the complete revised HTML code.
