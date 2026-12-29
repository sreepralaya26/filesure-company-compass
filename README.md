# 🏢 FileSure – Company Compass

### 🔍 Intelligent Indian Company & LLP Search Platform

**Making Indian corporate information easier to discover, explore, and understand.**

FileSure – Company Compass is a modern, interactive company search platform designed to simplify the process of finding and exploring Indian company and Limited Liability Partnership (LLP) records.

The platform provides an intuitive search experience where users can discover companies using company names, former names, CIN, or LLPIN. It combines smart search capabilities, advanced filtering, and a clean, responsive interface to make company research faster and more convenient.

🎯 **Project Goal:** To transform complex company information into a simple, accessible, and user-friendly digital experience for banks, investors, businesses, and researchers.

---

## ✨ Key Features

### 1. 🔎 Smart Company Search
- Search companies using their registered names.
- Supports former company names and identification numbers.
- Smart name matching for more flexible searches.
- Live company-name suggestions while typing.
- Helps users find relevant records quickly.

### 2. 🏷️ CIN & LLPIN Search
- Search using Corporate Identification Number (CIN).
- Search using Limited Liability Partnership Identification Number (LLPIN).
- Makes company identification more convenient and accurate.

### 3. 🌍 Advanced Filtering
- Filter companies based on their registered state.
- Filter by company status.
- Select different entity types.
- Narrow down search results based on specific requirements.

### 4. 📊 Company Directory
- Explore a directory designed around 600 Indian company records.
- View company information in an organized format.
- Navigate through records using pagination.
- Access relevant information through structured result panels.

### 5. 📥 CSV Import & Export
- Import company records using CSV files.
- Export available company information for further analysis.
- Makes handling and organizing company data easier.

### 6. 💡 Interactive User Experience
- Modern dark-themed interface.
- Responsive design for different screen sizes.
- Interactive search suggestions.
- Friendly messages when no matching company is found.
- Transparent glass-style company information panels.

### 7. 🎨 Modern Visual Design
- Premium dark green, gold, and burgundy colour palette.
- Animated financial-market-inspired background.
- Interactive 3D financial elements.
- Smooth transitions and modern visual effects.
- Elegant typography for a professional experience.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| ⚛️ React 19 | Building interactive user interfaces |
| 🔷 TypeScript | Type-safe application development |
| ⚡ Vite 8 | Fast development and build tooling |
| 🧭 TanStack Start | Application framework |
| 🛣️ TanStack Router | Application navigation |
| 🎮 Three.js | 3D visual elements |
| 🧩 React Three Fiber | Integrating 3D elements with React |
| 🎨 Drei | 3D development utilities |
| ✨ Google Fonts | Modern typography |

---

## 🎯 Target Users

FileSure – Company Compass is designed to support:

- 🏦 **Banks and Financial Institutions** – Exploring company information for business research.
- 📈 **Investors** – Discovering companies for preliminary research.
- 🏢 **Businesses** – Finding and exploring other registered companies.
- 🔍 **Researchers and Analysts** – Organizing and examining company records.
- 💼 **Professionals** – Simplifying company information searches.

---

## 🚀 How It Works

1. **Open the Platform:** Access the FileSure Company Compass interface.
2. **Enter Search Details:** Search using a company name, former name, CIN, or LLPIN.
3. **Apply Filters:** Narrow the results using state, company status, and entity type.
4. **Explore Results:** Browse matching company records through the interactive directory.
5. **Manage Data:** Import or export company records using CSV functionality.

---

## 💻 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Visual Studio Code (recommended)
- Git

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/sreepralaya26/filesure-company-compass.git
```

**Step 2: Navigate to the project folder**

```bash
cd filesure-company-compass
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## 📂 Project Highlights

- 🔍 Intelligent company discovery.
- 📋 Organized company information.
- 🌐 Flexible search and filtering.
- 📊 Data import and export functionality.
- 🎨 Interactive and responsive interface.
- 💡 User-friendly navigation.
- ⚡ Modern frontend technologies.

---

## 🔮 Future Enhancements

- 🔗 Integration with official MCA company records.
- 🤖 AI-powered natural-language company search.
- 📊 Advanced company analytics and visualizations.
- 📄 Detailed company reports and downloadable summaries.
- 🔐 User authentication and personalized search history.
- ☁️ Backend integration with a centralized company database.

---

## ⚠️ Data & Project Information

This repository demonstrates the FileSure Company Compass search interface and its interactive functionality.

The current implementation includes sample/demo company records. CSV import functionality can be used to load additional records.

The sample records should not be treated as verified official MCA company information. Integration with an official data source would be required for authoritative company verification.

---

## 👩‍💻 Developed By

**Sree Pralaya**

🎓 Final-Year Computer Science Engineering Student

💡 Interested in Artificial Intelligence, Software Development, Data Analytics, and Building Practical Technology Solutions.

🔗 **GitHub:** [@sreepralaya26](https://github.com/sreepralaya26)

---

## ⭐ Support

If you find this project interesting, consider giving the repository a ⭐ star on GitHub!

**FileSure – Company Compass**

*Discover. Explore. Understand. Simplify.* 🚀# Filesure Company Compass

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>FileSure | Company Search</title>
<style>
:root{
  --ink:#17243b;--muted:#718096;--line:#e5eaf2;--bg:#f4f7fb;--white:#fff;
  --blue:#315efb;--blue2:#2449d8;--teal:#0e9f9a;--purple:#7957d5;
  --green:#16865b;--red:#c64b55;--amber:#a86b12;--shadow:0 12px 35px rgba(24,45,85,.08)
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif}
button,input,select{font:inherit}
.topbar{height:72px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 clamp(18px,5vw,76px);position:sticky;top:0;z-index:5}
.brand{display:flex;align-items:center;gap:11px;font-weight:800;font-size:21px;letter-spacing:-.7px}
.logo{width:36px;height:36px;border-radius:11px;background:linear-gradient(135deg,#315efb,#12b8ad);display:grid;place-items:center;color:#fff;font-weight:900;box-shadow:0 5px 14px #315efb44}
.brand span small{display:block;font-size:10px;color:#8995a8;letter-spacing:1.6px;font-weight:700;margin-top:1px}
.topright{display:flex;align-items:center;gap:12px;color:#63718a;font-size:13px}
.secure{border:1px solid #dceee8;background:#f2fbf7;color:#16865b;border-radius:30px;padding:8px 12px;font-weight:700}
main{max-width:1220px;margin:0 auto;padding:42px 24px 70px}
.hero{position:relative;overflow:hidden;border-radius:25px;padding:38px clamp(22px,4vw,48px);background:linear-gradient(115deg,#172b57 0%,#244b9d 57%,#176f83 100%);color:#fff;box-shadow:0 18px 45px #183c7a26}
.hero:before,.hero:after{content:"";position:absolute;border:1px solid #ffffff18;border-radius:50%;pointer-events:none}
.hero:before{width:390px;height:390px;right:-80px;top:-235px}.hero:after{width:300px;height:300px;right:100px;bottom:-250px}
.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#b8d8ff;font-weight:800}
h1{font-size:clamp(29px,4vw,43px);line-height:1.12;letter-spacing:-1.5px;margin:13px 0 10px;max-width:680px}
.hero p{color:#d5e3ff;margin:0;line-height:1.6;max-width:650px;font-size:15px}
.hero-note{display:inline-flex;gap:8px;align-items:center;margin-top:22px;color:#d8e9ff;font-size:12px;background:#ffffff14;border:1px solid #ffffff20;padding:8px 12px;border-radius:30px}
.search-panel{background:#fff;border:1px solid var(--line);border-radius:19px;padding:20px;margin-top:-24px;position:relative;z-index:2;box-shadow:var(--shadow)}
.search-label{font-size:12px;font-weight:800;color:#44516a;margin:0 0 10px 2px}
.search-row{display:flex;gap:10px}
.searchbox{position:relative;flex:1}
.searchbox .mag{position:absolute;left:16px;top:50%;transform:translateY(-50%);font-size:19px;color:#8492a8}
.searchbox input{width:100%;height:54px;border:1px solid #dce3ef;border-radius:12px;padding:0 45px 0 48px;outline:none;color:var(--ink);background:#fbfcff;transition:.2s}
.searchbox input:focus{border-color:#7793ff;box-shadow:0 0 0 4px #315efb16;background:#fff}
.clear-search{position:absolute;right:12px;top:50%;transform:translateY(-50%);border:0;background:transparent;color:#8995a8;cursor:pointer;font-size:20px}
.primary{border:0;border-radius:12px;background:var(--blue);color:#fff;font-weight:750;padding:0 23px;cursor:pointer;transition:.2s;box-shadow:0 6px 14px #315efb30}
.primary:hover{background:var(--blue2);transform:translateY(-1px)}
.hints{font-size:11px;color:#8995a8;margin:10px 2px 0}
.hints b{color:#5c6c86}
.filterbar{display:flex;align-items:end;gap:12px;flex-wrap:wrap;margin:24px 0 20px}
.filter{min-width:180px;flex:0 1 210px}
.filter label{display:block;font-size:11px;font-weight:800;color:#66738a;margin:0 0 7px 2px;text-transform:uppercase;letter-spacing:.7px}
.filter select{width:100%;height:43px;border:1px solid #dfe5ee;background:#fff;border-radius:10px;padding:0 12px;color:#34425a;outline:none}
.filter select:focus{border-color:#7793ff}
.textbtn{border:0;background:transparent;color:var(--blue);font-weight:750;font-size:12px;padding:12px 8px;cursor:pointer}
.stats{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:8px 0 13px;flex-wrap:wrap}
.result-count{font-size:14px;font-weight:800}.result-count span{color:var(--muted);font-weight:500}
.actions{display:flex;gap:9px;align-items:center}
.secondary{height:39px;border:1px solid #dfe5ee;background:#fff;border-radius:10px;padding:0 13px;color:#42516b;font-weight:700;font-size:12px;cursor:pointer}
.secondary:hover{border-color:#9fb2ff;color:var(--blue)}
.download{background:#eaf8f2;border-color:#d2eee1;color:#16865b}
.table-wrap{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;box-shadow:0 5px 20px #1b34530a}
.table-scroll{overflow-x:auto}
table{border-collapse:collapse;width:100%;min-width:800px}
thead{background:#f8faff}
th{text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.9px;color:#8995a8;padding:15px 18px;border-bottom:1px solid var(--line);white-space:nowrap}
td{padding:16px 18px;border-bottom:1px solid #edf0f5;font-size:12px;color:#59677e;vertical-align:middle}
tbody tr:hover{background:#fbfcff}
tbody tr:last-child td{border-bottom:0}
.company{font-size:13px;color:#263650;font-weight:800;max-width:330px;line-height:1.4}
.oldname{font-size:10px;color:#929db0;margin-top:4px}
.cin{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:11px;color:#50617c;white-space:nowrap}
.state{color:#52627a}
.pill{display:inline-flex;align-items:center;gap:6px;padding:6px 9px;border-radius:30px;font-size:10px;font-weight:800;white-space:nowrap}
.pill:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.active{background:#eaf8f1;color:#16865b}.strike{background:#fff0f0;color:#c64b55}.liquid{background:#fff5e7;color:#a86b12}.dormant{background:#eef2f8;color:#69778d}
.type{font-size:10px;font-weight:700;color:#6b59b6;background:#f2efff;padding:5px 8px;border-radius:7px}
.match{font-size:10px;color:#315efb;background:#edf1ff;padding:5px 8px;border-radius:7px;font-weight:750}
.empty{padding:55px 20px;text-align:center;display:none}
.empty-icon{width:58px;height:58px;margin:0 auto 14px;border-radius:18px;background:#f0f3ff;color:#5472ed;display:grid;place-items:center;font-size:25px}
.empty h3{margin:0 0 7px;font-size:17px}.empty p{margin:0 auto;color:#8490a4;font-size:12px;line-height:1.6;max-width:390px}
.suggestions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:17px}
.suggestions button{border:1px solid #e0e6f2;background:#fff;border-radius:20px;padding:7px 11px;color:#53627c;font-size:11px;cursor:pointer}
.footer-row{display:flex;align-items:center;justify-content:space-between;padding:14px 17px;border-top:1px solid var(--line);font-size:11px;color:#8a96a9}
.pagination{display:flex;align-items:center;gap:6px}
.pagebtn{width:30px;height:29px;border:1px solid #e0e6f0;background:#fff;border-radius:7px;color:#62718a;cursor:pointer;font-size:11px}
.pagebtn.current{background:#315efb;color:#fff;border-color:#315efb}
.pagebtn:disabled{opacity:.4;cursor:not-allowed}
.notice{font-size:11px;color:#8b96a8;margin-top:14px;line-height:1.6}
.bottom{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;margin-top:25px;color:#8995a8;font-size:10px}
.modal-backdrop{position:fixed;inset:0;background:#14213a66;display:none;align-items:center;justify-content:center;padding:20px;z-index:10}
.modal{background:#fff;border-radius:18px;padding:25px;max-width:500px;width:100%;box-shadow:0 25px 80px #10234b44}
.modal h3{margin:0 0 8px}.modal p{font-size:12px;color:#738098;line-height:1.6}
.modal input{width:100%;padding:12px;border:1px solid #dfe5ee;border-radius:9px;margin:9px 0}
.modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}
@media(max-width:700px){
 .topbar{height:62px;padding:0 17px}.topright .secure{display:none}
 main{padding:25px 14px 45px}.hero{padding:28px 22px;border-radius:19px}
 .hero p{font-size:13px}.search-panel{padding:14px;margin-top:-17px}
 .search-row{flex-direction:column}.primary{height:48px}
 .filterbar{gap:9px;margin-top:19px}.filter{flex:1 1 calc(50% - 8px);min-width:135px}
 .filter select{height:41px}.stats{align-items:flex-start}.actions{width:100%}
 .actions button{flex:1}.table-wrap{border-radius:13px}
 .footer-row{align-items:flex-start;flex-direction:column}.bottom{font-size:9px}
}
</style>
</head>
<body>
<header class="topbar">
  <div class="brand"><div class="logo">F</div><span>filesure<small>COMPANY INTELLIGENCE</small></span></div>
  <div class="topright"><span>Indian company &amp; LLP directory</span><span class="secure">✓ Secure search</span></div>
</header>

<main>
  <section class="hero">
    <div class="eyebrow">COMPANY SEARCH · INDIA</div>
    <h1>Find the company.<br>Know the details.</h1>
    <p>Search company and LLP records by name, former name or identification number. Find the right entity, even when the spelling isn't exact.</p>
    <div class="hero-note">✦ Smart name matching <span>·</span> Company identifiers <span>·</span> Helpful filters</div>
  </section>

  <section class="search-panel">
    <div class="search-label">SEARCH THE COMPANY REGISTER</div>
    <div class="search-row">
      <div class="searchbox">
        <span class="mag">⌕</span>
        <input id="query" type="search" autocomplete="off" placeholder="Try a company name, former name or CIN / LLPIN…" aria-label="Search companies">
        <button class="clear-search" id="clearSearch" title="Clear search" aria-label="Clear search">×</button>
      </div>
      <button class="primary" id="searchBtn">Search companies&nbsp; →</button>
    </div>
    <div class="hints">Try: <b>“Sunrise Tech”</b>, <b>“Technlogies”</b> or a company number such as <b>U12345TN2020PTC123456</b></div>
  </section>

  <section class="filterbar" aria-label="Search filters">
    <div class="filter"><label for="stateFilter">State / UT</label><select id="stateFilter"><option value="">All states &amp; UTs</option></select></div>
    <div class="filter"><label for="statusFilter">Company status</label><select id="statusFilter"><option value="">All statuses</option><option>Active</option><option>Strike Off</option><option>Under Liquidation</option><option>Dormant</option></select></div>
    <div class="filter"><label for="typeFilter">Entity type</label><select id="typeFilter"><option value="">All entity types</option><option>Private Limited</option><option>Public Limited</option><option>LLP</option></select></div>
    <button class="textbtn" id="resetBtn">↺ Reset filters</button>
  </section>

  <section>
    <div class="stats">
      <div class="result-count" id="resultCount">600 companies <span>in directory</span></div>
      <div class="actions">
        <button class="secondary" id="importBtn">＋ Import company CSV</button>
        <button class="secondary download" id="downloadBtn">↓ Download CSV</button>
      </div>
    </div>
    <div class="table-wrap">
      <div class="table-scroll" id="tableArea">
        <table>
          <thead><tr><th>Company / LLP name</th><th>Identification number</th><th>State</th><th>Entity type</th><th>Status</th><th>Match</th></tr></thead>
          <tbody id="results"></tbody>
        </table>
      </div>
      <div class="empty" id="emptyState">
        <div class="empty-icon">⌕</div>
        <h3 id="emptyTitle">No matching companies found</h3>
        <p id="emptyMessage">Try checking the spelling, using fewer words, searching by CIN / LLPIN, or clearing one of your filters.</p>
        <div class="suggestions">
          <button id="shorterBtn">Try a shorter search</button>
          <button id="clearFiltersBtn">Clear filters</button>
          <button id="showAllBtn">Show all companies</button>
        </div>
      </div>
      <div class="footer-row">
        <span id="pageInfo">Showing 1–10 of 600 companies</span>
        <div class="pagination">
          <button class="pagebtn" id="prevBtn" aria-label="Previous page">‹</button>
          <span id="pageNumbers"></span>
          <button class="pagebtn" id="nextBtn" aria-label="Next page">›</button>
        </div>
      </div>
    </div>
    <div class="notice">Demo data is illustrative. Replace it with the 600-company dataset supplied by FileSure before submitting. This prototype does not represent official MCA records.</div>
  </section>

  <div class="bottom"><span>© 2026 FileSure · Company intelligence made clearer</span><span>Independent project prototype · Not an official government portal</span></div>
</main>

<div class="modal-backdrop" id="importModal">
  <div class="modal">
    <h3>Import your company dataset</h3>
    <p>Choose the CSV file provided for the assignment. The file should contain columns for company name, old name, CIN / LLPIN, state, status and entity type. Column names can vary; common variations are detected.</p>
    <input type="file" id="csvFile" accept=".csv,text/csv">
    <div class="modal-actions"><button class="secondary" id="cancelImport">Cancel</button><button class="primary" id="loadCsv">Import CSV</button></div>
    <p id="importMessage" aria-live="polite"></p>
  </div>
</div>

<script>
// -------------------------------------------------------------------
// DEMO DATA: 600 illustrative companies. Import FileSure's real CSV
// using "Import company CSV" before submitting the assignment.
// -------------------------------------------------------------------
const states = ["Tamil Nadu","Karnataka","Maharashtra","Telangana","Kerala","Delhi","Gujarat","West Bengal","Rajasthan","Uttar Pradesh","Andhra Pradesh","Madhya Pradesh","Haryana","Punjab","Odisha","Goa"];
const roots = ["Sunrise","BluePeak","Aster","Nexora","GreenField","Silverline","BrightPath","Aarohan","Vertex","Crestview","Orion","Maple","Evergreen","Pioneer","Summit","Northstar","Cobalt","Saffron","Riverstone","UrbanNest","CloudNine","Prism","Nova","Meridian","Trident","Skyline","Coral","Magnolia","Amber","Zenith"];
const sectors = ["Technologies","Industries","Solutions","Consulting","Healthcare","Foods","Logistics","Infrastructure","Systems","Exports","Energy","Ventures","Analytics","Textiles","Finance","Networks","Enterprises","Innovations","Engineering","Services"];
const suffixes = ["Private Limited","Limited","LLP"];
const oldPrefixes = ["Formerly known as ","Earlier ","Previously "];
const statuses = ["Active","Active","Active","Active","Strike Off","Under Liquidation","Dormant"];
const companies = [];
for(let i=1;i<=600;i++){
  const root=roots[(i*7+Math.floor(i/roots.length))%roots.length];
  const sector=sectors[(i*11+Math.floor(i/7))%sectors.length];
  const suffix=suffixes[i%3];
  const state=states[(i*5+Math.floor(i/13))%states.length];
  const status=statuses[(i*3+Math.floor(i/9))%statuses.length];
  const type=suffix==="LLP"?"LLP":suffix==="Limited"?"Public Limited":"Private Limited";
  const year=2012+(i%15);
  const code=String(i).padStart(6,"0");
  const stateCode=state==="Tamil Nadu"?"TN":state==="Karnataka"?"KA":state==="Maharashtra"?"MH":state==="Telangana"?"TS":state==="Kerala"?"KL":state==="Delhi"?"DL":state==="Gujarat"?"GJ":state==="West Bengal"?"WB":state==="Rajasthan"?"RJ":state==="Uttar Pradesh"?"UP":state==="Andhra Pradesh"?"AP":state==="Madhya Pradesh"?"MP":state==="Haryana"?"HR":state==="Punjab"?"PB":state==="Odisha"?"OD":"GA";
  const name=`${root} ${sector} ${suffix}`;
  const oldName=i%4===0?`${oldPrefixes[i%3]}${roots[(i+9)%roots.length]} ${sector} ${suffix}`:"";
  const cin=suffix==="LLP"?`AAB-${code}`:`U${String((i%9)+1)}${String((i%8)+1)}${String((i%7)+1)}${String((i%6)+1)}${String((i%5)+1)}${String((i%4)+1)}${stateCode}${year}PTC${code}`;
  companies.push({name,oldName,cin,state,status,type});
}
// Add a few deliberately useful, easy-to-test records.
companies[0]={name:"Sunrise Technologies Private Limited",oldName:"Formerly known as Sunrise Digital Systems Private Limited",cin:"U72900TN2020PTC123456",state:"Tamil Nadu",status:"Active",type:"Private Limited"};
companies[1]={name:"Sunrise Technology Solutions Limited",oldName:"",cin:"U72200KA2019PLC234567",state:"Karnataka",status:"Active",type:"Public Limited"};
companies[2]={name:"Sunrise Technologies LLP",oldName:"Sunrise Tech Ventures LLP",cin:"AAB-1234",state:"Kerala",status:"Dormant",type:"LLP"};

const $=id=>document.getElementById(id);
let filtered=[],page=1,pageSize=10,lastQuery="";
const normalise=s=>(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
function editDistance(a,b){
  if(a.length>90||b.length>90)return 99;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const cur=[i];
    for(let j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    prev=cur;
  }
  return prev[b.length];
}
function similarity(a,b){
  if(!a||!b)return 0;
  if(a===b)return 1;
  if(a.includes(b)||b.includes(a))return Math.min(a.length,b.length)/Math.max(a.length,b.length)*.75+.25;
  return 1-editDistance(a,b)/Math.max(a.length,b.length);
}
function scoreCompany(c,q){
  if(!q)return 1;
  const raw=q.trim().toLowerCase(), nq=normalise(raw);
  if(!nq)return 0;
  const id=normalise(c.cin);
  if(id.includes(nq)||nq.includes(id))return 1;
  const name=normalise(c.name),old=normalise(c.oldName);
  if(name.includes(nq))return .98;
  if(old&&old.includes(nq))return .94;
  const words=raw.split(/\s+/).filter(Boolean);
  const hay=(c.name+" "+c.oldName).toLowerCase();
  const wordHits=words.filter(w=>hay.includes(w)).length;
  const wordScore=words.length?wordHits/words.length:0;
  const nameScore=similarity(name,nq),oldScore=old?similarity(old,nq)*.94:0;
  // Token matching helps when the query has several words in a different order.
  const tokenScore=words.length?words.reduce((sum,w)=>sum+Math.max(...(c.name+" "+c.oldName).toLowerCase().split(/[\s-]+/).map(t=>similarity(normalise(t),normalise(w))),0),0)/words.length:0;
  return Math.max(nameScore,oldScore,wordScore*.88,tokenScore*.91);
}
function fillStates(){
  const select=$("stateFilter");
  [...new Set(companies.map(c=>c.state).filter(Boolean))].sort().forEach(s=>{
    const opt=document.createElement("option");opt.value=s;opt.textContent=s;select.appendChild(opt);
  });
}
function runSearch(resetPage=true){
  const q=$("query").value.trim();lastQuery=q;
  if(resetPage)page=1;
  const st=$("stateFilter").value,status=$("statusFilter").value,type=$("typeFilter").value;
  let matches=companies.map(c=>({...c,score:scoreCompany(c,q)}));
  if(q)matches=matches.filter(c=>c.score>= (normalise(q).length<=3?.42:.48));
  if(st)matches=matches.filter(c=>c.state===st);
  if(status)matches=matches.filter(c=>c.status===status);
  if(type)matches=matches.filter(c=>c.type===type);
  matches.sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name));
  filtered=matches;
  render();
}
function statusClass(s){return s==="Active"?"active":s==="Strike Off"?"strike":s==="Under Liquidation"?"liquid":"dormant"}
function render(){
  const total=filtered.length,pages=Math.max(1,Math.ceil(total/pageSize));
  if(page>pages)page=pages;
  const start=(page-1)*pageSize,items=filtered.slice(start,start+pageSize);
  $("resultCount").innerHTML=`${total.toLocaleString("en-IN")} ${total===1?"company":"companies"} <span>${lastQuery?"matching your search":"in directory"}</span>`;
  $("pageInfo").textContent=total?`Showing ${start+1}–${Math.min(start+pageSize,total)} of ${total.toLocaleString("en-IN")} companies`:"No companies to display";
  $("tableArea").style.display=total?"block":"none";
  $("emptyState").style.display=total?"none":"block";
  $("emptyTitle").textContent=lastQuery?"No matching companies found":"No companies match these filters";
  $("emptyMessage").textContent=lastQuery?"Try checking the spelling, using fewer words, searching by CIN / LLPIN, or clearing one of your filters.":"Try changing the state, status or entity type filters to see more companies.";
  $("results").innerHTML=items.map(c=>{
    const match=lastQuery?(c.score>=.95?"Strong match":c.score>=.75?"Close match":"Possible match"):"Directory";
    return `<tr>
      <td><div class="company">${escapeHtml(c.name)}</div>${c.oldName?`<div class="oldname">${escapeHtml(c.oldName)}</div>`:""}</td>
      <td><span class="cin">${escapeHtml(c.cin)}</span></td>
      <td><span class="state">${escapeHtml(c.state)}</span></td>
      <td><span class="type">${escapeHtml(c.type)}</span></td>
      <td><span class="pill ${statusClass(c.status)}">${escapeHtml(c.status)}</span></td>
      <td><span class="match">${match}</span></td>
    </tr>`;
  }).join("");
  $("prevBtn").disabled=page===1||!total;$("nextBtn").disabled=page===pages||!total;
  let nums="";
  for(let p=Math.max(1,page-2);p<=Math.min(pages,page+2);p++)nums+=`<button class="pagebtn ${p===page?"current":""}" data-page="${p}">${p}</button>`;
  $("pageNumbers").innerHTML=nums;
  document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{page=Number(b.dataset.page);render()}));
}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
function csvEscape(v){return '"'+String(v??"").replace(/"/g,'""')+'"'}
function downloadCsv(){
  const header=["Company Name","Former Name","CIN / LLPIN","State","Status","Entity Type"];
  const rows=filtered.map(c=>[c.name,c.oldName,c.cin,c.state,c.status,c.type]);
  const csv=[header,...rows].map(r=>r.map(csvEscape).join(",")).join("\r\n");
  const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="filesure-company-results.csv";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
}
function parseCsv(text){
  const rows=[];let row=[],cell="",quoted=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i],next=text[i+1];
    if(ch==='"'&&quoted&&next==='"'){cell+='"';i++}
    else if(ch==='"')quoted=!quoted;
    else if(ch===","&&!quoted){row.push(cell);cell=""}
    else if((ch==="\n"||ch==="\r")&&!quoted){if(ch==="\r"&&next==="\n")i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell=""}
    else cell+=ch;
  }
  row.push(cell);if(row.some(v=>v.trim()))rows.push(row);
  return rows;
}
function keyFor(obj,options){const keys=Object.keys(obj);return keys.find(k=>options.includes(k.toLowerCase().replace(/[^a-z0-9]/g,"")))}
async function importCsv(){
  const file=$("csvFile").files[0];if(!file){$("importMessage").textContent="Please choose a CSV file first.";return}
  try{
    const text=await file.text(),rows=parseCsv(text);
    if(rows.length<2)throw new Error("The CSV does not appear to contain company rows.");
    const headers=rows[0].map(h=>h.trim().toLowerCase().replace(/[^a-z0-9]/g,""));
    const find=(aliases)=>headers.findIndex(h=>aliases.includes(h));
    const ix={
      name:find(["companyname","name","entityname","llpname"]),
      old:find(["oldname","formername","previousname","oldcompanyname","previouscompanyname"]),
      cin:find(["cin","llpin","cinllpin","companynumber","registrationnumber"]),
      state:find(["state","registeredstate","rostate"]),
      status:find(["status","companystatus","llpstatus"]),
      type:find(["type","entitytype","companytype"])
    };
    if(ix.name<0||ix.cin<0)throw new Error("Could not identify required columns. Include at least Company Name and CIN / LLPIN headers.");
    const imported=rows.slice(1).map(r=>({
      name:(r[ix.name]||"").trim(),oldName:ix.old>=0?(r[ix.old]||"").trim():"",
      cin:(r[ix.cin]||"").trim(),state:ix.state>=0?(r[ix.state]||"Unknown").trim():"Unknown",
      status:ix.status>=0?(r[ix.status]||"Unknown").trim():"Unknown",
      type:ix.type>=0?(r[ix.type]||"Company").trim():"Company"
    })).filter(c=>c.name&&c.cin);
    if(!imported.length)throw new Error("No valid company rows found. Check the CSV values.");
    companies.splice(0,companies.length,...imported);
    $("stateFilter").innerHTML='<option value="">All states &amp; UTs</option>';
    fillStates();$("stateFilter").value="";$("statusFilter").value="";$("typeFilter").value="";
    $("query").value="";$("importModal").style.display="none";page=1;runSearch();
    alert(`Successfully imported ${imported.length} company records.`);
  }catch(e){$("importMessage").textContent=e.message}
}
$("searchBtn").addEventListener("click",()=>runSearch());
$("query").addEventListener("keydown",e=>{if(e.key==="Enter")runSearch()});
$("query").addEventListener("input",()=>{if(!$("query").value.trim())runSearch()});
$("clearSearch").addEventListener("click",()=>{$("query").value="";runSearch();$("query").focus()});
["stateFilter","statusFilter","typeFilter"].forEach(id=>$(id).addEventListener("change",()=>runSearch()));
$("resetBtn").addEventListener("click",()=>{$("query").value="";$("stateFilter").value="";$("statusFilter").value="";$("typeFilter").value="";runSearch()});
$("downloadBtn").addEventListener("click",downloadCsv);
$("prevBtn").addEventListener("click",()=>{if(page>1){page--;render()}});
$("nextBtn").addEventListener("click",()=>{if(page<Math.ceil(filtered.length/pageSize)){page++;render()}});
$("shorterBtn").addEventListener("click",()=>{$("query").value=$("query").value.trim().split(/\s+/).slice(0,1).join(" ");runSearch()});
$("clearFiltersBtn").addEventListener("click",()=>{$("stateFilter").value="";$("statusFilter").value="";$("typeFilter").value="";runSearch()});
$("showAllBtn").addEventListener("click",()=>{$("query").value="";$("stateFilter").value="";$("statusFilter").value="";$("typeFilter").value="";runSearch()});
$("importBtn").addEventListener("click",()=>{$("importMessage").textContent="";$("importModal").style.display="flex"});
$("cancelImport").addEventListener("click",()=>{$("importModal").style.display="none"});
$("loadCsv").addEventListener("click",importCsv);
$("importModal").addEventListener("click",e=>{if(e.target===$("importModal"))$("importModal").style.display="none"});
fillStates();runSearch();
</script>
</body>
</html>
So everything is fine, I just want something in the UI only so the website to look insanely premium. I just want you to add 3D motion element, magnetic stunning shaders and with some kind of backgrounds and logo shaders, image effects, eye-catching visuals, animations, spline 3D model, interactive scene, smooth 3D animation. That's what I want it to be extremely premium with any AI tool can do like Replit, Lovable, Hexphere, whatever can do. I just want like that sort of an UI/UX scene, colors, bold colors, really rare color combinations, please to change the UI alone. Rest everything is fine pls dont change any thing in code just change the ui

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://filesure-company-compass.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/73263286-0178-5c86-b33d-78d8a5aa1b32).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
