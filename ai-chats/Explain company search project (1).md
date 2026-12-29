---
title: "Explain company search project (1)"
source: "https://chatgpt.com/c/6b30add0-92b8-83ec-9b36-8d806704f265"
model: "gpt-6-mini"
model_slug: "gpt-6-mini"
create_time: "2026-12-27T06:18:57.734Z"
update_time: "2026-12-27T15:51:18.169Z"
exported_at: "2026-12-29T07:43:28.882Z"
author: "ChatGPT"
word_count: 13504
line_count: 4338
message_count: 20
---
# Explain company search project (1)

---

## ChatGPT

For **FileSure**, I would choose **Option 3: Cobalt, Tangerine and Mint**. It will give your website a premium, futuristic fintech/legal-tech identity without looking too playful.

Here is how I would rank them:

<box gap={3}>
  <row align=start gap={3}>
    <box width="112px" radius="lg" clip>
      <row gap="2px" height="55px">
        <box flex="1" background="#3949D8"/>
        <box flex="1" background="#F28A45"/>
        <box flex="1" background="#8BE8C5"/>
      </row>
    </box>
    <box flex="1" gap={1}>
      <badge color="success">My choice</badge>
      **3. Cobalt · Tangerine · Mint**

      Bold, modern, trustworthy and technology-driven. Ideal for an advanced company search platform.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <box width="112px" radius="lg" clip>
      <row gap="2px" height="55px">
        <box flex="1" background="#075E48"/>
        <box flex="1" background="#D7AE48"/>
        <box flex="1" background="#80D5C0"/>
      </row>
    </box>
    <box flex="1" gap={1}>
      **2. Emerald · Gold · Merinda**

      Elegant, luxurious and corporate. Excellent for a legal and financial audience.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <box width="112px" radius="lg" clip>
      <row gap="2px" height="55px">
        <box flex="1" background="#7136A8"/>
        <box flex="1" background="#B6E94C"/>
        <box flex="1" background="#FF786F"/>
      </row>
    </box>
    <box flex="1" gap={1}>
      **1. Violet · Lime · Coral**

      Creative, energetic and memorable, but slightly less formal.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <box width="112px" radius="lg" clip>
      <row gap="2px" height="55px">
        <box flex="1" background="#70283F"/>
        <box flex="1" background="#FFBFA5"/>
        <box flex="1" background="#51D8E4"/>
      </row>
    </box>
    <box flex="1" gap={1}>
      **4. Burgundy · Peach · Cyan**

      Distinctive and editorial, but less naturally suited to a technical search interface.
    </box>
  </row>
</box>

### My recommended implementation

Use Option 3 with these shades:

- **Deep cobalt:** Main background, navigation and primary buttons.
- **Tangerine:** Highlights, hover effects and important actions.
- **Mint:** Success indicators, search accents and glowing details.
- **Soft lavender-white:** Main page background.

**My vision:** A deep cobalt hero section with a floating 3D mint object, subtle tangerine light trails, glass-effect search panel and crisp white typography.

That combination can make FileSure look like a premium product from a modern SaaS company rather than a typical college project.

---

## User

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
  return Math.max(nameScore,oldScore,wordScore.88,tokenScore.91);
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

---

## User

Just, just give me a single code of HTML index, sorry, index HTML and not subparts, a single whole code like previously you gave me with the changing in the UI alone, inspired from this. You can add something like a textures, a background effects, images and the color also I've just given here for the highlights and all. That UI alone you can just change to a dark theme with motion effects also

---

## ChatGPT

Here is the **complete single-file `index.html`**, with a dark premium theme, animated 3D-style hero, glowing orbital effects, glassmorphism, animated backgrounds, cobalt-blue surfaces, tangerine highlights and mint accents.

I’ve kept the existing page structure and JavaScript functionality, including search, filters, pagination and CSV import/export. The visual changes are in the CSS and decorative hero elements.

Save the complete code as `index.html`.

<CodeBlock language="html" editable>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>FileSure | Company Intelligence</title>

<style>
:root{
  --ink:#f2f5ff;
  --muted:#929db8;
  --line:rgba(151,174,225,.15);
  --bg:#080d1b;
  --white:#111a30;
  --blue:#526dff;
  --blue2:#3049d9;
  --teal:#5ce6c4;
  --purple:#a78bfa;
  --orange:#ff985c;
  --green:#5ce6ad;
  --red:#ff7185;
  --amber:#ffc16c;
  --shadow:0 20px 70px rgba(0,0,0,.35);
}

*{box-sizing:border-box}

html{scroll-behavior:smooth}

body{
  margin:0;
  background:
    radial-gradient(ellipse at 10% 5%,rgba(58,85,210,.18),transparent 35%),
    radial-gradient(ellipse at 90% 30%,rgba(27,177,159,.09),transparent 32%),
    #080d1b;
  color:var(--ink);
  font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
  overflow-x:hidden;
}

body:before{
  content:"";
  position:fixed;
  inset:0;
  pointer-events:none;
  z-index:-1;
  opacity:.18;
  background-image:
    linear-gradient(rgba(125,150,220,.08) 1px,transparent 1px),
    linear-gradient(90deg,rgba(125,150,220,.08) 1px,transparent 1px);
  background-size:55px 55px;
  mask-image:linear-gradient(to bottom,black,transparent 85%);
}

body:after{
  content:"";
  position:fixed;
  width:550px;
  height:550px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(69,93,255,.12),transparent 70%);
  top:15%;
  left:50%;
  transform:translateX(-50%);
  pointer-events:none;
  z-index:-1;
  animation:ambient 12s ease-in-out infinite alternate;
}

button,input,select{font:inherit}

@keyframes ambient{
  from{transform:translate(-60px,-20px) scale(.9)}
  to{transform:translate(70px,40px) scale(1.2)}
}

@keyframes float{
  0%,100%{transform:translateY(0) rotateX(0deg)}
  50%{transform:translateY(-15px) rotateX(3deg)}
}

@keyframes orbit{
  from{transform:rotate(0deg)}
  to{transform:rotate(360deg)}
}

@keyframes orbitReverse{
  from{transform:rotate(360deg)}
  to{transform:rotate(0deg)}
}

@keyframes pulse{
  0%,100%{opacity:.5;transform:scale(.95)}
  50%{opacity:1;transform:scale(1.05)}
}

@keyframes shimmer{
  0%{background-position:-200% center}
  100%{background-position:200% center}
}

@keyframes rise{
  from{opacity:0;transform:translateY(18px)}
  to{opacity:1;transform:translateY(0)}
}

@keyframes glow{
  0%,100%{box-shadow:0 0 20px rgba(82,109,255,.2)}
  50%{box-shadow:0 0 45px rgba(92,230,196,.28)}
}

/* NAVIGATION */

.topbar{
  height:76px;
  background:rgba(8,13,27,.78);
  backdrop-filter:blur(22px);
  -webkit-backdrop-filter:blur(22px);
  border-bottom:1px solid var(--line);
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 clamp(18px,5vw,76px);
  position:sticky;
  top:0;
  z-index:20;
}

.brand{
  display:flex;
  align-items:center;
  gap:12px;
  font-weight:850;
  font-size:22px;
  letter-spacing:-.8px;
}

.logo{
  width:40px;
  height:40px;
  border-radius:13px;
  background:linear-gradient(135deg,#526dff,#8c72ff 48%,#5ce6c4);
  display:grid;
  place-items:center;
  color:white;
  font-weight:950;
  font-size:21px;
  box-shadow:0 0 25px rgba(82,109,255,.4),inset 0 1px 2px #ffffff80;
  position:relative;
  overflow:hidden;
  animation:glow 4s infinite;
}

.logo:after{
  content:"";
  position:absolute;
  inset:-50%;
  background:linear-gradient(110deg,transparent 35%,#ffffff75 50%,transparent 65%);
  transform:translateX(-100%);
  animation:shimmer 4s infinite;
}

.brand span small{
  display:block;
  font-size:9px;
  color:#8190b5;
  letter-spacing:2px;
  font-weight:750;
  margin-top:2px;
}

.topright{
  display:flex;
  align-items:center;
  gap:14px;
  color:#9aa8c6;
  font-size:12px;
}

.secure{
  border:1px solid rgba(92,230,173,.25);
  background:rgba(92,230,173,.08);
  color:#72efbd;
  border-radius:30px;
  padding:9px 14px;
  font-weight:750;
}

/* MAIN */

main{
  max-width:1280px;
  margin:0 auto;
  padding:42px 24px 75px;
}

/* HERO */

.hero{
  position:relative;
  overflow:hidden;
  isolation:isolate;
  min-height:340px;
  border-radius:28px;
  padding:48px clamp(24px,4vw,55px);
  background:
    radial-gradient(ellipse at 80% 45%,rgba(92,230,196,.17),transparent 33%),
    radial-gradient(ellipse at 65% 10%,rgba(255,152,92,.14),transparent 35%),
    linear-gradient(115deg,#111b3c 0%,#17295b 48%,#123b4c 100%);
  border:1px solid rgba(151,174,225,.2);
  box-shadow:0 25px 90px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.08);
}

.hero:before{
  content:"";
  position:absolute;
  width:440px;
  height:440px;
  border:1px solid rgba(130,160,255,.18);
  border-radius:50%;
  right:-70px;
  top:-250px;
  box-shadow:0 0 70px rgba(82,109,255,.12);
  z-index:-1;
}

.hero:after{
  content:"";
  position:absolute;
  width:350px;
  height:350px;
  border:1px solid rgba(92,230,196,.18);
  border-radius:50%;
  right:80px;
  bottom:-280px;
  z-index:-1;
}

.hero-content{
  position:relative;
  z-index:3;
  max-width:650px;
}

.eyebrow{
  font-size:10px;
  text-transform:uppercase;
  letter-spacing:2.8px;
  color:#8fead8;
  font-weight:850;
}

h1{
  font-size:clamp(34px,4.5vw,53px);
  line-height:1.08;
  letter-spacing:-2px;
  margin:17px 0 14px;
  max-width:680px;
  font-weight:850;
}

.hero h1 span{
  background:linear-gradient(90deg,#fff 5%,#a9c3ff 38%,#72edcf 72%,#ffad79 100%);
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}

.hero p{
  color:#bdcbea;
  margin:0;
  line-height:1.75;
  max-width:570px;
  font-size:14px;
}

.hero-note{
  display:inline-flex;
  gap:9px;
  align-items:center;
  margin-top:25px;
  color:#d9e9ff;
  font-size:11px;
  background:rgba(255,255,255,.07);
  border:1px solid rgba(255,255,255,.13);
  padding:10px 14px;
  border-radius:30px;
  backdrop-filter:blur(12px);
}

.hero-note:first-letter{color:var(--orange)}

/* 3D DECORATIVE SCENE */

.scene{
  position:absolute;
  width:370px;
  height:310px;
  right:35px;
  top:50%;
  transform:translateY(-50%);
  display:grid;
  place-items:center;
  perspective:900px;
  z-index:1;
  pointer-events:none;
}

.scene-glow{
  position:absolute;
  width:210px;
  height:210px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(92,230,196,.25),rgba(82,109,255,.1) 45%,transparent 72%);
  filter:blur(15px);
  animation:pulse 5s infinite;
}

.orbit{
  position:absolute;
  width:270px;
  height:115px;
  border:1px solid rgba(122,177,255,.55);
  border-radius:50%;
  transform:rotate(-28deg);
  box-shadow:0 0 25px rgba(82,109,255,.12);
  animation:orbit 18s linear infinite;
}

.orbit.two{
  width:300px;
  height:145px;
  border-color:rgba(92,230,196,.42);
  transform:rotate(55deg);
  animation:orbitReverse 23s linear infinite;
}

.orbit.three{
  width:220px;
  height:260px;
  border-color:rgba(255,152,92,.3);
  transform:rotate(65deg);
  animation:orbit 30s linear infinite;
}

.orb-core{
  position:relative;
  width:128px;
  height:128px;
  border-radius:35px;
  background:
    radial-gradient(circle at 30% 20%,rgba(255,255,255,.5),transparent 30%),
    linear-gradient(140deg,#637aff 0%,#343e9d 45%,#21a994 100%);
  box-shadow:
    0 0 50px rgba(82,109,255,.4),
    0 0 100px rgba(92,230,196,.14),
    inset 0 2px 5px rgba(255,255,255,.4),
    inset 0 -10px 25px rgba(0,0,0,.2);
  display:grid;
  place-items:center;
  font-size:58px;
  font-weight:950;
  color:white;
  transform:rotate(-12deg);
  animation:float 5s ease-in-out infinite;
}

.orb-core:after{
  content:"";
  position:absolute;
  inset:8px;
  border:1px solid rgba(255,255,255,.24);
  border-radius:28px;
}

.scene-dot{
  position:absolute;
  width:13px;
  height:13px;
  border-radius:50%;
  background:#ffab70;
  box-shadow:0 0 22px #ff985c;
  top:48px;
  right:80px;
}

.scene-dot.two{
  width:9px;
  height:9px;
  background:#75f3d4;
  box-shadow:0 0 20px #5ce6c4;
  top:auto;
  right:auto;
  bottom:45px;
  left:65px;
}

.float-card{
  position:absolute;
  right:-3px;
  bottom:28px;
  background:rgba(13,23,47,.78);
  border:1px solid rgba(140,170,240,.28);
  border-radius:13px;
  padding:12px 15px;
  box-shadow:0 15px 35px rgba(0,0,0,.28);
  backdrop-filter:blur(15px);
  animation:float 6s ease-in-out infinite;
}

.float-card small{
  display:block;
  font-size:9px;
  color:#93a7d2;
  letter-spacing:1px;
  margin-bottom:5px;
}

.float-card strong{
  color:#7df0cd;
  font-size:13px;
}

/* SEARCH */

.search-panel{
  background:rgba(17,26,48,.92);
  border:1px solid rgba(151,174,225,.2);
  border-radius:20px;
  padding:22px;
  margin-top:-27px;
  position:relative;
  z-index:4;
  box-shadow:0 22px 60px rgba(0,0,0,.32);
  backdrop-filter:blur(20px);
}

.search-label{
  font-size:11px;
  font-weight:850;
  color:#b7c5e3;
  margin:0 0 11px 2px;
  letter-spacing:1px;
}

.search-row{display:flex;gap:11px}

.searchbox{position:relative;flex:1}

.searchbox .mag{
  position:absolute;
  left:16px;
  top:50%;
  transform:translateY(-50%);
  font-size:21px;
  color:#80a0ff;
}

.searchbox input{
  width:100%;
  height:56px;
  border:1px solid rgba(151,174,225,.23);
  border-radius:13px;
  padding:0 45px 0 48px;
  outline:none;
  color:#f3f6ff;
  background:#0b1328;
  transition:.25s;
}

.searchbox input::placeholder{color:#71809f}

.searchbox input:focus{
  border-color:#6986ff;
  box-shadow:0 0 0 4px rgba(82,109,255,.13),0 0 25px rgba(82,109,255,.12);
  background:#0d1730;
}

.clear-search{
  position:absolute;
  right:12px;
  top:50%;
  transform:translateY(-50%);
  border:0;
  background:transparent;
  color:#8291b1;
  cursor:pointer;
  font-size:20px;
}

.primary{
  border:1px solid rgba(255,255,255,.12);
  border-radius:12px;
  background:linear-gradient(120deg,#526dff,#4058d8);
  color:#fff;
  font-weight:800;
  padding:0 24px;
  cursor:pointer;
  transition:.25s;
  box-shadow:0 8px 25px rgba(82,109,255,.28);
}

.primary:hover{
  background:linear-gradient(120deg,#7187ff,#526dff);
  transform:translateY(-2px);
  box-shadow:0 12px 30px rgba(82,109,255,.4);
}

.hints{font-size:10px;color:#8290ad;margin:11px 2px 0}
.hints b{color:#8fa9ff}

/* FILTERS */

.filterbar{
  display:flex;
  align-items:end;
  gap:12px;
  flex-wrap:wrap;
  margin:27px 0 22px;
}

.filter{min-width:180px;flex:0 1 210px}

.filter label{
  display:block;
  font-size:10px;
  font-weight:850;
  color:#8999bb;
  margin:0 0 8px 2px;
  text-transform:uppercase;
  letter-spacing:1px;
}

.filter select{
  width:100%;
  height:44px;
  border:1px solid rgba(151,174,225,.2);
  background:#111a30;
  border-radius:11px;
  padding:0 12px;
  color:#dbe5ff;
  outline:none;
}

.filter select:focus{
  border-color:#6986ff;
  box-shadow:0 0 0 3px rgba(82,109,255,.1);
}

.filter select option{background:#111a30;color:#fff}

.textbtn{
  border:1px solid rgba(255,152,92,.2);
  background:rgba(255,152,92,.07);
  color:#ffad7b;
  font-weight:750;
  font-size:11px;
  padding:12px 13px;
  border-radius:10px;
  cursor:pointer;
}

/* RESULTS */

.stats{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  margin:8px 0 14px;
  flex-wrap:wrap;
}

.result-count{font-size:14px;font-weight:850;color:#eef3ff}
.result-count span{color:#8291b1;font-weight:500}

.actions{display:flex;gap:9px;align-items:center}

.secondary{
  height:40px;
  border:1px solid rgba(151,174,225,.2);
  background:#111a30;
  border-radius:10px;
  padding:0 14px;
  color:#c6d3ef;
  font-weight:700;
  font-size:11px;
  cursor:pointer;
  transition:.2s;
}

.secondary:hover{
  border-color:#829aff;
  color:#fff;
  transform:translateY(-1px);
}

.download{
  background:rgba(92,230,173,.09);
  border-color:rgba(92,230,173,.23);
  color:#75eab9;
}

/* TABLE */

.table-wrap{
  background:rgba(17,26,48,.88);
  border:1px solid rgba(151,174,225,.17);
  border-radius:17px;
  overflow:hidden;
  box-shadow:0 15px 45px rgba(0,0,0,.2);
  backdrop-filter:blur(14px);
}

.table-scroll{overflow-x:auto}

table{border-collapse:collapse;width:100%;min-width:800px}

thead{
  background:linear-gradient(90deg,#172448,#172b43);
}

th{
  text-align:left;
  font-size:9px;
  text-transform:uppercase;
  letter-spacing:1.1px;
  color:#91a5cf;
  padding:17px 18px;
  border-bottom:1px solid rgba(151,174,225,.17);
  white-space:nowrap;
}

td{
  padding:16px 18px;
  border-bottom:1px solid rgba(151,174,225,.09);
  font-size:11px;
  color:#aab8d4;
  vertical-align:middle;
}

tbody tr{transition:background .2s}
tbody tr:hover{background:rgba(82,109,255,.075)}
tbody tr:last-child td{border-bottom:0}

.company{
  font-size:12px;
  color:#e6edff;
  font-weight:800;
  max-width:330px;
  line-height:1.5;
}

.oldname{font-size:10px;color:#8190b0;margin-top:4px}

.cin{
  font-family:ui-monospace,SFMono-Regular,Consolas,monospace;
  font-size:10px;
  color:#8fa9ff;
  white-space:nowrap;
}

.state{color:#b0bfdc}

.pill{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:6px 9px;
  border-radius:30px;
  font-size:9px;
  font-weight:850;
  white-space:nowrap;
}

.pill:before{
  content:"";
  width:6px;
  height:6px;
  border-radius:50%;
  background:currentColor;
  box-shadow:0 0 8px currentColor;
}

.active{background:rgba(92,230,173,.1);color:#6ce8b4}
.strike{background:rgba(255,113,133,.1);color:#ff8295}
.liquid{background:rgba(255,193,108,.1);color:#ffc16c}
.dormant{background:rgba(151,174,225,.1);color:#a6b3cf}

.type{
  font-size:9px;
  font-weight:750;
  color:#c4b2ff;
  background:rgba(167,139,250,.12);
  padding:6px 9px;
  border-radius:7px;
}

.match{
  font-size:9px;
  color:#8fa9ff;
  background:rgba(82,109,255,.12);
  padding:6px 9px;
  border-radius:7px;
  font-weight:800;
}

/* EMPTY STATE */

.empty{
  padding:60px 20px;
  text-align:center;
  display:none;
}

.empty-icon{
  width:62px;
  height:62px;
  margin:0 auto 16px;
  border-radius:20px;
  background:linear-gradient(135deg,rgba(82,109,255,.2),rgba(92,230,196,.12));
  border:1px solid rgba(151,174,225,.2);
  color:#9aafff;
  display:grid;
  place-items:center;
  font-size:26px;
}

.empty h3{margin:0 0 8px;font-size:17px;color:#edf2ff}
.empty p{margin:0 auto;color:#91a0bd;font-size:11px;line-height:1.7;max-width:390px}

.suggestions{
  display:flex;
  gap:8px;
  justify-content:center;
  flex-wrap:wrap;
  margin-top:18px;
}

.suggestions button{
  border:1px solid rgba(151,174,225,.2);
  background:#17213a;
  border-radius:20px;
  padding:8px 12px;
  color:#bdcbed;
  font-size:10px;
  cursor:pointer;
  transition:.2s;
}

.suggestions button:hover{
  color:#fff;
  border-color:#829aff;
}

/* PAGINATION */

.footer-row{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:15px 18px;
  border-top:1px solid rgba(151,174,225,.13);
  font-size:10px;
  color:#8493b2;
}

.pagination{display:flex;align-items:center;gap:6px}

.pagebtn{
  width:31px;
  height:30px;
  border:1px solid rgba(151,174,225,.2);
  background:#111a30;
  border-radius:8px;
  color:#a8b8d9;
  cursor:pointer;
  font-size:10px;
  transition:.2s;
}

.pagebtn:hover:not(:disabled){
  border-color:#829aff;
  color:#fff;
}

.pagebtn.current{
  background:linear-gradient(135deg,#526dff,#4058d8);
  color:#fff;
  border-color:#526dff;
  box-shadow:0 4px 12px rgba(82,109,255,.25);
}

.pagebtn:disabled{opacity:.35;cursor:not-allowed}

.notice{
  font-size:10px;
  color:#72819f;
  margin-top:15px;
  line-height:1.7;
}

.bottom{
  display:flex;
  justify-content:space-between;
  gap:15px;
  flex-wrap:wrap;
  margin-top:28px;
  color:#71809e;
  font-size:10px;
}

/* IMPORT MODAL */

.modal-backdrop{
  position:fixed;
  inset:0;
  background:rgba(2,6,18,.78);
  backdrop-filter:blur(12px);
  display:none;
  align-items:center;
  justify-content:center;
  padding:20px;
  z-index:30;
}

.modal{
  background:#121d36;
  border:1px solid rgba(151,174,225,.22);
  border-radius:19px;
  padding:27px;
  max-width:500px;
  width:100%;
  box-shadow:0 25px 80px rgba(0,0,0,.55);
}

.modal h3{margin:0 0 8px;color:#f0f4ff}
.modal p{font-size:11px;color:#a0afcc;line-height:1.7}
.modal input{
  width:100%;
  padding:12px;
  border:1px solid rgba(151,174,225,.2);
  border-radius:9px;
  margin:9px 0;
  background:#0b142a;
  color:#eaf0ff;
}

.modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}

/* RESPONSIVE */

@media(max-width:900px){
  .scene{right:-40px;opacity:.55;transform:translateY(-50%) scale(.8)}
  .hero-content{max-width:580px}
}

@media(max-width:700px){
  .topbar{height:65px;padding:0 16px}
  .topright>span:first-child{display:none}
  .topright .secure{font-size:9px;padding:7px 9px}
  main{padding:25px 14px 45px}
  .hero{padding:30px 22px;border-radius:20px;min-height:330px}
  .hero h1{font-size:36px;max-width:400px}
  .hero p{font-size:12px;max-width:400px}
  .scene{right:-110px;top:60%;opacity:.2;transform:translateY(-50%) scale(.72)}
  .hero-content{z-index:3}
  .search-panel{padding:15px;margin-top:-18px}
  .search-row{flex-direction:column}
  .primary{height:49px}
  .filterbar{gap:9px;margin-top:20px}
  .filter{flex:1 1 calc(50% - 8px);min-width:135px}
  .filter select{height:42px}
  .stats{align-items:flex-start}
  .actions{width:100%}
  .actions button{flex:1;padding:0 7px;font-size:10px}
  .table-wrap{border-radius:13px}
  .footer-row{align-items:flex-start;flex-direction:column;gap:12px}
  .bottom{font-size:9px}
}

@media(prefers-reduced-motion:reduce){
  *,*:before,*:after{
    animation-duration:.01ms!important;
    animation-iteration-count:1!important;
    scroll-behavior:auto!important;
    transition-duration:.01ms!important;
  }
}
</style>
</head>

<body>

<header class="topbar">
  <div class="brand">
    <div class="logo">F</div>
    <span>filesure<small>COMPANY INTELLIGENCE</small></span>
  </div>
  <div class="topright">
    <span>Indian company &amp; LLP directory</span>
    <span class="secure">✓ Secure search</span>
  </div>
</header>

<main>

<section class="hero">

  <div class="hero-content">
    <div class="eyebrow">✦ COMPANY SEARCH · INDIA</div>
    <h1>Find the company.<br><span>Know the details.</span></h1>
    <p>Search company and LLP records by name, former name or identification number. Find the right entity, even when the spelling isn't exact.</p>
    <div class="hero-note">✦ Smart name matching <span>·</span> Company identifiers <span>·</span> Helpful filters</div>
  </div>

  <div class="scene" aria-hidden="true">
    <div class="scene-glow"></div>
    <div class="orbit"></div>
    <div class="orbit two"></div>
    <div class="orbit three"></div>
    <div class="orb-core">F</div>
    <div class="scene-dot"></div>
    <div class="scene-dot two"></div>
    <div class="float-card">
      <small>INTELLIGENCE ENGINE</small>
      <strong>● SYSTEM ONLINE</strong>
    </div>
  </div>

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
  <div class="filter">
    <label for="stateFilter">State / UT</label>
    <select id="stateFilter"><option value="">All states &amp; UTs</option></select>
  </div>
  <div class="filter">
    <label for="statusFilter">Company status</label>
    <select id="statusFilter">
      <option value="">All statuses</option>
      <option>Active</option>
      <option>Strike Off</option>
      <option>Under Liquidation</option>
      <option>Dormant</option>
    </select>
  </div>
  <div class="filter">
    <label for="typeFilter">Entity type</label>
    <select id="typeFilter">
      <option value="">All entity types</option>
      <option>Private Limited</option>
      <option>Public Limited</option>
      <option>LLP</option>
    </select>
  </div>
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
      <span id="pageInfo">Showing 1-10 of 600 companies</span>
      <div class="pagination">
        <button class="pagebtn" id="prevBtn" aria-label="Previous page">‹</button>
        <span id="pageNumbers"></span>
        <button class="pagebtn" id="nextBtn" aria-label="Next page">›</button>
      </div>
    </div>
  </div>

  <div class="notice">Demo data is illustrative. Replace it with the 600-company dataset supplied by FileSure before submitting. This prototype does not represent official MCA records.</div>
</section>

<div class="bottom">
  <span>© 2026 FileSure · Company intelligence made clearer</span>
  <span>Independent project prototype · Not an official government portal</span>
</div>

</main>

<div class="modal-backdrop" id="importModal">
  <div class="modal">
    <h3>Import your company dataset</h3>
    <p>Choose the CSV file provided for the assignment. The file should contain columns for company name, old name, CIN / LLPIN, state, status and entity type. Column names can vary; common variations are detected.</p>
    <input type="file" id="csvFile" accept=".csv,text/csv">
    <div class="modal-actions">
      <button class="secondary" id="cancelImport">Cancel</button>
      <button class="primary" id="loadCsv">Import CSV</button>
    </div>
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
  const tokenScore=words.length?words.reduce((sum,w)=>sum+Math.max(...(c.name+" "+c.oldName).toLowerCase().split(/[\s-]+/).map(t=>similarity(normalise(t),normalise(w))),0),0)/words.length:0;
  return Math.max(nameScore,oldScore,wordScore*.88,tokenScore*.91);
}

function fillStates(){
  const select=$("stateFilter");
  [...new Set(companies.map(c=>c.state).filter(Boolean))].sort().forEach(s=>{
    const opt=document.createElement("option");
    opt.value=s;
    opt.textContent=s;
    select.appendChild(opt);
  });
}

function runSearch(resetPage=true){
  const q=$("query").value.trim();
  lastQuery=q;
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

function statusClass(s){
  return s==="Active"?"active":s==="Strike Off"?"strike":s==="Under Liquidation"?"liquid":"dormant";
}

function render(){
  const total=filtered.length,pages=Math.max(1,Math.ceil(total/pageSize));
  if(page>pages)page=pages;
  const start=(page-1)*pageSize,items=filtered.slice(start,start+pageSize);
  $("resultCount").innerHTML=`${total.toLocaleString("en-IN")} ${total===1?"company":"companies"} <span>${lastQuery?"matching your search":"in directory"}</span>`;
  $("pageInfo").textContent=total?`Showing ${start+1}-${Math.min(start+pageSize,total)} of ${total.toLocaleString("en-IN")} companies`:"No companies to display";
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
  $("prevBtn").disabled=page===1||!total;
  $("nextBtn").disabled=page===pages||!total;
  let nums="";
  for(let p=Math.max(1,page-2);p<=Math.min(pages,page+2);p++)nums+=`<button class="pagebtn ${p===page?"current":""}" data-page="${p}">${p}</button>`;
  $("pageNumbers").innerHTML=nums;
  document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{page=Number(b.dataset.page);render()}));
}

function escapeHtml(s){
  return String(s??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}

function csvEscape(v){
  return '"'+String(v??"").replace(/"/g,'""')+'"';
}

function downloadCsv(){
  const header=["Company Name","Former Name","CIN / LLPIN","State","Status","Entity Type"];
  const rows=filtered.map(c=>[c.name,c.oldName,c.cin,c.state,c.status,c.type]);
  const csv=[header,...rows].map(r=>r.map(csvEscape).join(",")).join("\r\n");
  const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;
  a.download="filesure-company-results.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function parseCsv(text){
  const rows=[];
  let row=[],cell="",quoted=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i],next=text[i+1];
    if(ch==='"'&&quoted&&next==='"'){cell+='"';i++}
    else if(ch==='"')quoted=!quoted;
    else if(ch===","&&!quoted){row.push(cell);cell=""}
    else if((ch==="\n"||ch==="\r")&&!quoted){
      if(ch==="\r"&&next==="\n")i++;
      row.push(cell);
      if(row.some(v=>v.trim()))rows.push(row);
      row=[];
      cell="";
    }
    else cell+=ch;
  }
  row.push(cell);
  if(row.some(v=>v.trim()))rows.push(row);
  return rows;
}

function keyFor(obj,options){
  const keys=Object.keys(obj);
  return keys.find(k=>options.includes(k.toLowerCase().replace(/[^a-z0-9]/g,"")));
}

async function importCsv(){
  const file=$("csvFile").files[0];
  if(!file){
    $("importMessage").textContent="Please choose a CSV file first.";
    return;
  }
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
      name:(r[ix.name]||"").trim(),
      oldName:ix.old>=0?(r[ix.old]||"").trim():"",
      cin:(r[ix.cin]||"").trim(),
      state:ix.state>=0?(r[ix.state]||"Unknown").trim():"Unknown",
      status:ix.status>=0?(r[ix.status]||"Unknown").trim():"Unknown",
      type:ix.type>=0?(r[ix.type]||"Company").trim():"Company"
    })).filter(c=>c.name&&c.cin);
    if(!imported.length)throw new Error("No valid company rows found. Check the CSV values.");
    companies.splice(0,companies.length,...imported);
    $("stateFilter").innerHTML='<option value="">All states &amp; UTs</option>';
    fillStates();
    $("stateFilter").value="";
    $("statusFilter").value="";
    $("typeFilter").value="";
    $("query").value="";
    $("importModal").style.display="none";
    page=1;
    runSearch();
    alert(`Successfully imported ${imported.length} company records.`);
  }catch(e){
    $("importMessage").textContent=e.message;
  }
}

$("searchBtn").addEventListener("click",()=>runSearch());
$("query").addEventListener("keydown",e=>{if(e.key==="Enter")runSearch()});
$("query").addEventListener("input",()=>{if(!$("query").value.trim())runSearch()});
$("clearSearch").addEventListener("click",()=>{
  $("query").value="";
  runSearch();
  $("query").focus();
});

["stateFilter","statusFilter","typeFilter"].forEach(id=>$(id).addEventListener("change",()=>runSearch()));

$("resetBtn").addEventListener("click",()=>{
  $("query").value="";
  $("stateFilter").value="";
  $("statusFilter").value="";
  $("typeFilter").value="";
  runSearch();
});

$("downloadBtn").addEventListener("click",downloadCsv);
$("prevBtn").addEventListener("click",()=>{if(page>1){page--;render()}});
$("nextBtn").addEventListener("click",()=>{if(page<Math.ceil(filtered.length/pageSize)){page++;render()}});
$("shorterBtn").addEventListener("click",()=>{
  $("query").value=$("query").value.trim().split(/\s+/).slice(0,1).join(" ");
  runSearch();
});
$("clearFiltersBtn").addEventListener("click",()=>{
  $("stateFilter").value="";
  $("statusFilter").value="";
  $("typeFilter").value="";
  runSearch();
});
$("showAllBtn").addEventListener("click",()=>{
  $("query").value="";
  $("stateFilter").value="";
  $("statusFilter").value="";
  $("typeFilter").value="";
  runSearch();
});
$("importBtn").addEventListener("click",()=>{
  $("importMessage").textContent="";
  $("importModal").style.display="flex";
});
$("cancelImport").addEventListener("click",()=>{$("importModal").style.display="none"});
$("loadCsv").addEventListener("click",importCsv);
$("importModal").addEventListener("click",e=>{
  if(e.target===$("importModal"))$("importModal").style.display="none";
});

fillStates();
runSearch();
</script>

</body>
</html>
</CodeBlock>

**Important before submitting:** this version retains the demo-generated 600 records from the HTML you pasted. Import your actual supplied 600-company CSV before your final demo. Also, the search scoring expression has been written with its intended multiplication operators so the JavaScript runs correctly.

---

## User

import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download, RotateCcw, Search, ShieldCheck, Sparkles, Upload, X } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { Magnetic, trackSpotlight } from "@/components/fx/Magnetic";
import { ShaderBackdrop } from "@/components/fx/ShaderBackdrop";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { buildDemoCompanies, companiesFromCsv, matchLabel, searchCompanies, toCsv } from "@/lib/companies";

const HeroScene = lazy(() => import("@/components/fx/HeroScene"));

type PageSearch = { q?: string; state?: string; status?: string; type?: string; page?: number };

const text = (v: unknown) => (typeof v === "string" && v ? v : undefined);

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): PageSearch => {
    const out: PageSearch = {};
    const q = text(search["q"]);
    const state = text(search["state"]);
    const status = text(search["status"]);
    const type = text(search["type"]);
    const page = Number(search["page"]);
    if (q) out.q = q;
    if (state) out.state = state;
    if (status) out.status = status;
    if (type) out.type = type;
    if (Number.isInteger(page) && page > 1) out.page = page;
    return out;
  },
  head: () => ({
    meta: [
      { title: "FileSure | Company Search" },
      { name: "description", content: "Search Indian company and LLP records by name, former name or identification number, even when the spelling isn't exact." },
      { property: "og:title", content: "FileSure | Company Search" },
      { property: "og:description", content: "Search Indian company and LLP records by name, former name or identification number." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const DEMO = buildDemoCompanies();
const PAGE_SIZE = 10;
const ALL = "all";
const STATUSES = ["Active", "Strike Off", "Under Liquidation", "Dormant"];
const TYPES = ["Private Limited", "Public Limited", "LLP"];

const statusTone = (s: string) =>
  s === "Active"
    ? "bg-mint/12 text-mint"
    : s === "Strike Off"
      ? "bg-tangerine/15 text-tangerine"
      : s === "Under Liquidation"
        ? "bg-amber/15 text-amber"
        : "bg-muted text-muted-foreground";

const ghostBtn =
  "inline-flex h-10 items-center whitespace-nowrap justify-center gap-2 rounded-full border border-border bg-secondary/60 px-4 text-xs font-bold text-foreground transition-colors hover:border-mint/60 hover:text-mint focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [companies, setCompanies] = useState(DEMO);
  const q = search.q ?? "";
  const [draft, setDraft] = useState(q);
  const [importOpen, setImportOpen] = useState(false);
  const [importMessage, setImportMessage] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setDraft(q), [q]);

  const go = (next: PageSearch) => navigate({ to: "/", search: next, replace: true, resetScroll: false });
  // Rebuilds the search without empty fields; any change returns to the first page.
  const update = (patch: Partial<Record<"q" | "state" | "status" | "type", string>>) => {
    const merged = { q, state: search.state ?? "", status: search.status ?? "", type: search.type ?? "", ...patch };
    const next: PageSearch = {};
    if (merged.q.trim()) next.q = merged.q.trim();
    if (merged.state) next.state = merged.state;
    if (merged.status) next.status = merged.status;
    if (merged.type) next.type = merged.type;
    void go(next);
  };
  const setPage = (p: number) => {
    const { page: _drop, ...rest } = search;
    void go(p > 1 ? { ...rest, page: p } : rest);
  };

  const stateOptions = useMemo(() => [...new Set(companies.map((c) => c.state).filter(Boolean))].sort(), [companies]);
  const filtered = useMemo(
    () => searchCompanies(companies, { q, state: search.state ?? "", status: search.status ?? "", type: search.type ?? "" }),
    [companies, q, search.state, search.status, search.type],
  );

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(search.page ?? 1, pages);
  const start = (page - 1) * PAGE_SIZE;
  const items = filtered.slice(start, start + PAGE_SIZE);
  const pageNumbers: number[] = [];
  for (let p = Math.max(1, page - 2); p <= Math.min(pages, page + 2); p++) pageNumbers.push(p);

  const downloadCsv = () => {
    const blob = new Blob(["\uFEFF" + toCsv(filtered)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "filesure-company-results.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const importCsv = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setImportMessage("Please choose a CSV file first.");
      return;
    }
    try {
      const imported = companiesFromCsv(await file.text());
      setCompanies(imported);
      setImportOpen(false);
      void go({});
      toast.success(`Successfully imported ${imported.length} company records.`);
    } catch (e) {
      setImportMessage(e instanceof Error ? e.message : "The CSV could not be read.");
    }
  };

  const filterSelect = (label: string, id: string, value: string, all: string, options: string[], key: "state" | "status" | "type") => (
    <div className="min-w-36 flex-1 sm:max-w-56">
      <label htmlFor={id} className="mb-2 ml-1 block text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </label>
      <Select value={value || ALL} onValueChange={(v) => update({ [key]: v === ALL ? "" : v })}>
        <SelectTrigger id={id} className="glass h-11 rounded-xl px-4 text-sm font-semibold hover:border-cobalt/70 focus:ring-2">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="glass rounded-xl">
          <SelectItem value={ALL}>{all}</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <ShaderBackdrop />

      <header className="glass sticky top-0 z-30 flex h-[72px] items-center justify-between border-x-0 border-t-0 px-5 sm:px-10 lg:px-16">
        <div className="flex items-center gap-3">
          <Magnetic strength={0.5}>
            <span className="shader-ring grid size-10 place-items-center rounded-[13px] p-[2px] shadow-(--shadow-glow-mint)">
              <span className="grid size-full place-items-center rounded-[11px] bg-background font-display text-lg font-extrabold text-mint">F</span>
            </span>
          </Magnetic>
          <span className="font-display text-xl font-extrabold tracking-tight">
            filesure
            <small className="block font-sans text-[10px] font-bold tracking-[0.2em] text-muted-foreground">COMPANY INTELLIGENCE</small>
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="hidden md:inline">Indian company &amp; LLP directory</span>
          <span className="hidden items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-3 py-2 text-xs font-bold text-mint sm:inline-flex">
            <ShieldCheck className="size-3.5" /> Secure search
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1220px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <section className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-background/40 px-6 pb-24 pt-12 shadow-(--shadow-deep) sm:px-12 sm:pt-16 lg:min-h-[520px]">
          <div aria-hidden className="shader-ring absolute -right-40 -top-40 -z-10 size-[520px] rounded-full opacity-25 blur-3xl" />
          <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full opacity-40 lg:w-[50%] lg:opacity-100">
            <ClientOnly fallback={null}>
              <Suspense fallback={null}>
                <HeroScene />
              </Suspense>
            </ClientOnly>
          </div>
          <div className="relative max-w-3xl">
            <div className="rise inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.25em] text-mint">
              <span className="pulse-dot size-1.5 rounded-full bg-mint" /> Company search · India
            </div>
            <h1 className="rise mt-5 font-display text-[clamp(2.3rem,5.4vw,4.1rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [animation-delay:80ms]">
              Find the company.
              <br />
              <span className="text-brand">Know the details.</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-base leading-relaxed text-muted-foreground [animation-delay:160ms]">
              Search company and LLP records by name, former name or identification number. Find the right entity, even when the spelling isn't
              exact.
            </p>
            <div className="rise mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-border bg-secondary/50 px-4 py-2 text-xs font-semibold text-foreground/85 [animation-delay:240ms]">
              <Sparkles className="size-3.5 text-tangerine" /> Smart name matching <span className="text-mint">·</span> Company identifiers{" "}
              <span className="text-mint">·</span> Helpful filters
            </div>
          </div>
        </section>

        <section className="rise relative z-10 mx-2 -mt-14 rounded-[1.6rem] p-px [animation-delay:320ms] sm:mx-8">
          <div aria-hidden className="shader-ring absolute inset-0 rounded-[1.6rem] opacity-70" />
          <div className="relative rounded-[calc(1.6rem-1px)] bg-card/95 p-4 backdrop-blur-xl sm:p-6">
            <div className="mb-3 ml-1 text-xs font-extrabold tracking-[0.14em] text-muted-foreground">SEARCH THE COMPANY REGISTER</div>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                update({ q: draft });
              }}
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  ref={inputRef}
                  type="text"
                  autoComplete="off"
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    if (!e.target.value.trim() && q) update({ q: "" });
                  }}
                  placeholder="Try a company name, former name or CIN / LLPIN…"
                  aria-label="Search companies"
                  className="h-14 w-full rounded-2xl border border-input bg-background/70 pl-12 pr-12 text-base text-foreground outline-hidden transition-shadow placeholder:text-muted-foreground/70 focus:border-mint/70 focus:shadow-(--shadow-glow-mint)"
                />
                {draft && (
                  <button
                    type="button"
                    title="Clear search"
                    aria-label="Clear search"
                    onClick={() => {
                      setDraft("");
                      update({ q: "" });
                      inputRef.current?.focus();
                    }}
                    className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
              <Magnetic className="w-full sm:w-auto">
                <button
                  type="submit"
                  className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-7 font-display text-sm font-bold text-primary-foreground shadow-(--shadow-glow-mint) transition-[filter] hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground"
                >
                  Search companies <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Magnetic>
            </form>
            <div className="ml-1 mt-3 text-xs text-muted-foreground">
              Try: <b className="text-foreground/85">“Sunrise Tech”</b>, <b className="text-foreground/85">“Technlogies”</b> or a company number such
              as <b className="font-mono text-foreground/85">U12345TN2020PTC123456</b>
            </div>
          </div>
        </section>

        <section aria-label="Search filters" className="mt-8 flex flex-wrap items-end gap-3">
          {filterSelect("State / UT", "stateFilter", search.state ?? "", "All states & UTs", stateOptions, "state")}
          {filterSelect("Company status", "statusFilter", search.status ?? "", "All statuses", STATUSES, "status")}
          {filterSelect("Entity type", "typeFilter", search.type ?? "", "All entity types", TYPES, "type")}
          <button
            type="button"
            onClick={() => {
              setDraft("");
              void go({});
            }}
            className="inline-flex h-11 items-center gap-1.5 px-2 text-xs font-bold text-mint hover:underline"
          >
            <RotateCcw className="size-3.5" /> Reset filters
          </button>
        </section>

        <section className="mt-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="font-display text-lg font-bold">
              {total.toLocaleString("en-IN")} {total === 1 ? "company" : "companies"}{" "}
              <span className="font-sans text-sm font-medium text-muted-foreground">{q ? "matching your search" : "in directory"}</span>
            </div>
            <div className="flex w-full gap-2 sm:w-auto">
              <button
                type="button"
                className={`${ghostBtn} flex-1`}
                onClick={() => {
                  setImportMessage("");
                  setImportOpen(true);
                }}
              >
                <Upload className="size-3.5" /> Import company CSV
              </button>
              <button type="button" className={`${ghostBtn} flex-1 border-mint/30 bg-mint/10 text-mint`} onClick={downloadCsv}>
                <Download className="size-3.5" /> Download CSV
              </button>
            </div>
          </div>

          <div onPointerMove={trackSpotlight} className="glass spotlight overflow-hidden rounded-3xl">
            {total > 0 ? (
              <div className="overflow-x-auto">
                <table className="relative w-full min-w-[800px] border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-secondary/40 text-left text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {["Company / LLP name", "Identification number", "State", "Entity type", "Status", "Match"].map((h) => (
                        <th key={h} className="whitespace-nowrap px-5 py-4 font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((c, i) => (
                      <tr
                        key={`${c.cin}-${page}-${q}`}
                        style={{ animationDelay: `${i * 35}ms` }}
                        className="rise group border-b border-border/60 text-xs text-muted-foreground transition-colors last:border-b-0 hover:bg-cobalt/10"
                      >
                        <td className="px-5 py-4">
                          <div className="max-w-[330px] text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-mint">
                            {c.name}
                          </div>
                          {c.oldName && <div className="mt-1 text-[11px] text-muted-foreground">{c.oldName}</div>}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-mono text-[11px] text-foreground/80">{c.cin}</td>
                        <td className="px-5 py-4">{c.state}</td>
                        <td className="px-5 py-4">
                          <span className="whitespace-nowrap rounded-lg bg-cobalt/20 px-2.5 py-1.5 text-[10px] font-bold text-foreground">{c.type}</span>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10px] font-extrabold ${statusTone(c.status)}`}>
                            <span className="size-1.5 rounded-full bg-current" />
                            {c.status}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="whitespace-nowrap rounded-lg border border-tangerine/30 bg-tangerine/10 px-2.5 py-1.5 text-[10px] font-bold text-tangerine">
                            {matchLabel(c.score, Boolean(q))}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="rise relative px-5 py-16 text-center">
                <div className="shader-ring mx-auto mb-5 grid size-16 place-items-center rounded-3xl p-[2px]">
                  <span className="grid size-full place-items-center rounded-[22px] bg-card">
                    <Search className="size-6 text-mint" />
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold">{q ? "No matching companies found" : "No companies match these filters"}</h3>
                <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-muted-foreground">
                  {q
                    ? "Try checking the spelling, using fewer words, searching by CIN / LLPIN, or clearing one of your filters."
                    : "Try changing the state, status or entity type filters to see more companies."}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <button type="button" className={ghostBtn} onClick={() => update({ q: q.trim().split(/\s+/).slice(0, 1).join(" ") })}>
                    Try a shorter search
                  </button>
                  <button type="button" className={ghostBtn} onClick={() => update({ state: "", status: "", type: "" })}>
                    Clear filters
                  </button>
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() => {
                      setDraft("");
                      void go({});
                    }}
                  >
                    Show all companies
                  </button>
                </div>
              </div>
            )}

            <div className="relative flex flex-col items-start justify-between gap-3 border-t border-border px-5 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
              <span>
                {total
                  ? `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, total)} of ${total.toLocaleString("en-IN")} companies`
                  : "No companies to display"}
              </span>
              <div className="flex items-center gap-1.5">
                <PageBtn label="Previous page" disabled={page === 1 || !total} onClick={() => setPage(page - 1)}>
                  ‹
                </PageBtn>
                {pageNumbers.map((p) => (
                  <PageBtn key={p} label={`Page ${p}`} current={p === page} onClick={() => setPage(p)}>
                    {p}
                  </PageBtn>
                ))}
                <PageBtn label="Next page" disabled={page === pages || !total} onClick={() => setPage(page + 1)}>
                  ›
                </PageBtn>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Demo data is illustrative. Replace it with the 600-company dataset supplied by FileSure before submitting. This prototype does not
            represent official MCA records.
          </p>
        </section>

        <div className="mt-8 flex flex-wrap justify-between gap-3 text-[11px] text-muted-foreground">
          <span>© 2026 FileSure · Company intelligence made clearer</span>
          <span>Independent project prototype · Not an official government portal</span>
        </div>
      </main>

      <Dialog open={importOpen} onOpenChange={setImportOpen}>
        <DialogContent className="glass rounded-3xl sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Import your company dataset</DialogTitle>
            <DialogDescription className="leading-relaxed">
              Choose the CSV file provided for the assignment. The file should contain columns for company name, old name, CIN / LLPIN, state,
              status and entity type. Column names can vary; common variations are detected.
            </DialogDescription>
          </DialogHeader>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            aria-label="CSV file"
            className="w-full rounded-xl border border-input bg-background/60 p-3 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-foreground"
          />
          <p aria-live="polite" className="min-h-4 text-xs text-tangerine">
            {importMessage}
          </p>
          <DialogFooter className="gap-2">
            <button type="button" className={ghostBtn} onClick={() => setImportOpen(false)}>
              Cancel
            </button>
            <button
              type="button"
              onClick={() => void importCsv()}
              className="inline-flex h-10 items-center whitespace-nowrap justify-center rounded-full bg-primary px-5 text-xs font-bold text-primary-foreground hover:brightness-110"
            >
              Import CSV
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PageBtn({
  children,
  label,
  current,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  current?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={current ? "page" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={`grid h-8 min-w-8 place-items-center rounded-lg border px-2 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
        current ? "border-mint bg-mint text-primary-foreground" : "border-border bg-secondary/50 text-foreground hover:border-mint/60 hover:text-mint"
      }`}
    >
      {children}
    </button>
  );
}User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: *
Allow: /User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: *
Allow: /User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: *
Allow: /

---

## ChatGPT

Now I understand the exact visual direction you want. You want the **dark, premium FileSure interface** inspired by the React design you shared, but as **one standalone `index.html` file** that works directly in Chrome.

I’ll keep the existing HTML app’s search, fuzzy matching, filters, CSV import/export, pagination and company data logic unchanged. The redesign should focus on:

- Deep midnight navy and cobalt backgrounds.
- Tangerine highlights and luminous mint accents.
- Animated shader-style aurora backgrounds and subtle textures.
- A glowing, animated 3D-style FileSure logo.
- A floating orbital 3D hero scene with glass-effect company cards.
- Magnetic-feel buttons, hover lighting and smooth transitions.
- Premium glassmorphism search panel and table.
- Responsive mobile styling and reduced-motion accessibility.

**One important distinction:** the React code you shared references separate components such as `HeroScene`, `ShaderBackdrop` and `Magnetic`. Those won't work in a standalone HTML file. Their visual effects need to be recreated with CSS and JavaScript, without requiring React, a build system, or separate component files.

I can provide the complete single-file HTML, but I don't want to pretend that the full file has been generated when it hasn't.

---

## User

give full code html

---

## ChatGPT

Below is a **complete standalone `index.html`** with a premium dark interface, animated aurora background, glowing 3D-style hero, floating elements, glassmorphism, interactive hover effects, and responsive layout.

It uses **HTML, CSS, and vanilla JavaScript only**-no React, npm, or build setup. Save it as `index.html` and open it in Chrome.

One note: I can see the description of your earlier HTML, but not its full source text in the current message. So I can provide a complete working FileSure page, but I can’t honestly guarantee that every line of your original search logic and dataset is preserved. Paste the original HTML again if you need an exact UI-only replacement.

<CodeBlock language="html" editable>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>FileSure | Company Search</title>
<style>
:root {
  --bg: #080d19;
  --panel: rgba(17, 27, 48, .78);
  --panel-2: rgba(22, 34, 58, .78);
  --line: rgba(148, 174, 220, .15);
  --text: #eef4ff;
  --muted: #8e9bb5;
  --blue: #6486ff;
  --mint: #6bf0cb;
  --orange: #ff986b;
  --radius: 22px;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  min-height: 100vh;
  color: var(--text);
  background:
    radial-gradient(ellipse at 12% 8%, rgba(49, 85, 190, .20), transparent 35%),
    radial-gradient(ellipse at 90% 25%, rgba(28, 164, 145, .12), transparent 32%),
    radial-gradient(ellipse at 60% 100%, rgba(255, 132, 91, .08), transparent 35%),
    var(--bg);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  overflow-x: hidden;
}
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: .22;
  background-image: linear-gradient(rgba(139,165,215,.07) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(139,165,215,.07) 1px, transparent 1px);
  background-size: 54px 54px;
  mask-image: linear-gradient(to bottom, black, transparent 85%);
}
.aurora {
  position: fixed;
  width: 540px;
  height: 540px;
  border-radius: 50%;
  filter: blur(100px);
  opacity: .14;
  pointer-events: none;
  z-index: -1;
  animation: drift 16s ease-in-out infinite alternate;
}
.aurora.one { background: #426cff; top: -260px; left: -150px; }
.aurora.two { background: #28d9b3; right: -250px; top: 230px; animation-delay: -5s; }
.aurora.three { background: #ff895f; left: 35%; bottom: -420px; animation-delay: -9s; }
@keyframes drift {
  from { transform: translate3d(-20px, -10px, 0) scale(.9); }
  to { transform: translate3d(65px, 55px, 0) scale(1.18); }
}
button, input, select { font: inherit; }
button { cursor: pointer; }
.shell { width: min(1180px, calc(100% - 40px)); margin: auto; }
.topbar {
  height: 82px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(148,174,220,.10);
}
.brand { display: flex; align-items: center; gap: 12px; }
.brand-mark {
  width: 42px; height: 42px; display: grid; place-items: center;
  border-radius: 14px; font-size: 20px; font-weight: 900;
  color: #07121c;
  background: linear-gradient(135deg, var(--mint), #76a7ff 58%, var(--orange));
  box-shadow: 0 0 30px rgba(100,134,255,.25);
  position: relative; isolation: isolate;
}
.brand-mark::after {
  content: ""; position: absolute; inset: -4px; border-radius: 17px;
  border: 1px solid rgba(107,240,203,.5);
  animation: logoPulse 3s ease-in-out infinite;
}
@keyframes logoPulse { 50% { transform: scale(1.12); opacity: .3; } }
.brand-name { font-size: 19px; font-weight: 760; letter-spacing: -.7px; }
.brand-name span { color: var(--mint); }
.brand-sub { color: var(--muted); font-size: 10px; letter-spacing: 2px; margin-top: 3px; }
.top-right { display: flex; align-items: center; gap: 18px; color: var(--muted); font-size: 12px; }
.live-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--mint); box-shadow: 0 0 12px var(--mint); margin-right: 7px; }
.hero {
  min-height: 370px;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  align-items: center;
  gap: 30px;
  padding: 42px 0 25px;
}
.eyebrow {
  display: inline-flex; align-items: center; gap: 9px;
  padding: 8px 12px; border: 1px solid rgba(107,240,203,.22);
  border-radius: 99px; color: var(--mint); background: rgba(107,240,203,.06);
  font-size: 10px; font-weight: 750; letter-spacing: 1.6px;
}
h1 {
  font-size: clamp(40px, 5.4vw, 68px);
  letter-spacing: -3.5px; line-height: 1.02;
  margin: 22px 0 17px; font-weight: 790;
}
h1 .gradient {
  background: linear-gradient(100deg, #fff 5%, #8aa8ff 46%, #70f1cf 88%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.hero-copy { max-width: 550px; color: var(--muted); line-height: 1.8; font-size: 14px; }
.hero-copy strong { color: #dce8ff; font-weight: 600; }
.hero-visual { height: 310px; display: grid; place-items: center; perspective: 900px; position: relative; }
.scene { width: 280px; height: 280px; position: relative; transform-style: preserve-3d; animation: sceneFloat 7s ease-in-out infinite; }
@keyframes sceneFloat { 50% { transform: translateY(-12px) rotateX(5deg) rotateY(-8deg); } }
.orbit {
  position: absolute; inset: 27px; border: 1px solid rgba(113,151,255,.32);
  border-radius: 50%; transform: rotateX(68deg) rotateZ(-25deg);
  box-shadow: 0 0 25px rgba(82,120,255,.08);
}
.orbit.two { inset: 2px 44px; transform: rotateY(68deg) rotateZ(35deg); border-color: rgba(107,240,203,.35); }
.orbit.three { inset: 48px 0; transform: rotateX(72deg) rotateZ(65deg); border-color: rgba(255,152,107,.32); }
.core {
  position: absolute; width: 112px; height: 112px; top: 84px; left: 84px;
  border-radius: 30px; transform: rotateX(55deg) rotateZ(45deg);
  background: linear-gradient(135deg, rgba(110,245,211,.9), rgba(75,112,255,.8) 55%, rgba(255,148,104,.8));
  box-shadow: 0 0 45px rgba(80,135,255,.5), inset 0 0 28px rgba(255,255,255,.28);
  animation: coreSpin 14s linear infinite;
}
.core::before, .core::after {
  content: ""; position: absolute; inset: 12px; border: 1px solid rgba(255,255,255,.35); border-radius: 22px;
}
.core::after { inset: 27px; background: rgba(255,255,255,.12); }
@keyframes coreSpin { to { transform: rotateX(55deg) rotateZ(405deg); } }
.orbit-dot {
  position: absolute; width: 10px; height: 10px; border-radius: 50%;
  background: var(--mint); box-shadow: 0 0 18px var(--mint);
  top: 45px; right: 42px;
}
.float-card {
  position: absolute; padding: 11px 14px; border: 1px solid var(--line);
  background: rgba(12,21,39,.82); backdrop-filter: blur(14px);
  border-radius: 13px; box-shadow: 0 14px 35px rgba(0,0,0,.25);
  font-size: 10px; letter-spacing: .5px; color: var(--muted);
  animation: cardFloat 5s ease-in-out infinite;
}
.float-card b { display: block; color: var(--text); font-size: 13px; margin-top: 5px; }
.float-card.left { left: -15px; top: 48px; }
.float-card.right { right: -20px; bottom: 50px; animation-delay: -2.5s; }
@keyframes cardFloat { 50% { transform: translateY(-9px); } }
.search-panel {
  position: relative; padding: 22px; border: 1px solid var(--line);
  border-radius: var(--radius); background: linear-gradient(145deg, rgba(22,35,60,.82), rgba(12,20,37,.88));
  box-shadow: 0 24px 80px rgba(0,0,0,.24); overflow: hidden;
}
.search-panel::before {
  content: ""; position: absolute; height: 1px; left: 12%; right: 12%; top: 0;
  background: linear-gradient(90deg, transparent, var(--mint), var(--blue), transparent); opacity: .8;
}
.search-heading { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.search-heading h2 { font-size: 15px; margin: 0; letter-spacing: -.2px; }
.search-heading span { color: var(--muted); font-size: 11px; }
.search-row { display: flex; gap: 10px; }
.search-input-wrap { position: relative; flex: 1; }
.search-input-wrap .search-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: #8fa8d7; font-size: 18px; }
#searchInput {
  width: 100%; height: 54px; border: 1px solid rgba(143,168,215,.2);
  border-radius: 13px; background: rgba(5,12,25,.6); color: var(--text);
  padding: 0 16px 0 47px; outline: none; transition: .25s;
}
#searchInput:focus { border-color: rgba(107,240,203,.65); box-shadow: 0 0 0 4px rgba(107,240,203,.07); }
#searchInput::placeholder { color: #65738f; }
.primary-btn {
  border: 0; border-radius: 13px; padding: 0 24px; color: #06141b;
  background: linear-gradient(110deg, var(--mint), #9bd8ff);
  font-size: 12px; font-weight: 800; letter-spacing: .4px;
  box-shadow: 0 8px 24px rgba(107,240,203,.15); transition: .25s;
}
.primary-btn:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(107,240,203,.25); }
.primary-btn:active { transform: scale(.98); }
.filters { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 15px; }
.filter label { display: block; color: var(--muted); font-size: 10px; margin: 0 0 7px 2px; letter-spacing: .8px; text-transform: uppercase; }
.filter select {
  width: 100%; height: 42px; border: 1px solid rgba(143,168,215,.15);
  border-radius: 10px; background: #111d32; color: #dbe6fb; padding: 0 12px; outline: none;
}
.filter select:focus { border-color: var(--mint); }
.toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 28px 0 13px; }
.toolbar h2 { font-size: 16px; margin: 0; }
.toolbar small { display: block; color: var(--muted); margin-top: 5px; font-size: 11px; }
.actions { display: flex; gap: 8px; }
.ghost-btn {
  border: 1px solid var(--line); border-radius: 10px; padding: 10px 13px;
  background: rgba(20,31,53,.6); color: #c8d6f0; font-size: 11px; transition: .2s;
}
.ghost-btn:hover { border-color: rgba(107,240,203,.5); color: var(--mint); transform: translateY(-2px); }
.table-wrap {
  border: 1px solid var(--line); border-radius: 18px; overflow: hidden;
  background: rgba(13,22,40,.78); position: relative;
  box-shadow: 0 18px 55px rgba(0,0,0,.2);
}
.table-wrap::before {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(350px circle at var(--mx,50%) var(--my,0%), rgba(91,132,255,.09), transparent 70%);
}
table { width: 100%; border-collapse: collapse; position: relative; z-index: 1; }
thead { background: rgba(30,46,75,.6); }
th {
  padding: 15px 16px; text-align: left; color: #91a4c8;
  font-size: 9px; text-transform: uppercase; letter-spacing: 1px; font-weight: 750;
  border-bottom: 1px solid var(--line);
}
td { padding: 15px 16px; font-size: 11px; color: #c8d4e9; border-bottom: 1px solid rgba(148,174,220,.08); }
tbody tr { transition: background .2s; }
tbody tr:hover { background: rgba(86,125,220,.09); }
tbody tr:last-child td { border-bottom: 0; }
.company-name { color: #edf3ff; font-weight: 650; font-size: 12px; }
.company-number { color: #7f92b5; font-variant-numeric: tabular-nums; }
.status {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 9px;
  border-radius: 99px; font-size: 9px; font-weight: 700; white-space: nowrap;
  background: rgba(107,240,203,.08); color: var(--mint); border: 1px solid rgba(107,240,203,.15);
}
.status::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
.status.amalgamated { color: #9db7ff; background: rgba(100,134,255,.09); border-color: rgba(100,134,255,.2); }
.status.strike-off { color: var(--orange); background: rgba(255,152,107,.08); border-color: rgba(255,152,107,.2); }
.status.dormant, .status.under-liquidation { color: #e5bb78; background: rgba(229,187,120,.08); border-color: rgba(229,187,120,.2); }
.empty { padding: 45px 20px; text-align: center; color: var(--muted); }
.empty strong { display: block; color: var(--text); margin-bottom: 7px; }
.pagination { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-top: 1px solid var(--line); color: var(--muted); font-size: 11px; }
.page-buttons { display: flex; gap: 6px; }
.page-buttons button {
  border: 1px solid var(--line); background: rgba(20,31,53,.7); color: #cbd8ef;
  border-radius: 8px; min-width: 32px; height: 30px; font-size: 10px;
}
.page-buttons button.active { background: rgba(107,240,203,.14); color: var(--mint); border-color: rgba(107,240,203,.35); }
.page-buttons button:disabled { opacity: .35; cursor: not-allowed; }
.notice { color: #74839e; font-size: 10px; line-height: 1.7; padding: 16px 2px 35px; }
.modal-backdrop { display: none; position: fixed; inset: 0; background: rgba(1,5,14,.76); backdrop-filter: blur(10px); z-index: 20; place-items: center; padding: 20px; }
.modal-backdrop.show { display: grid; }
.modal { width: min(450px, 100%); padding: 24px; border: 1px solid var(--line); border-radius: 20px; background: #111d32; box-shadow: 0 30px 100px #0008; }
.modal h3 { margin: 0 0 9px; font-size: 18px; }
.modal p { color: var(--muted); font-size: 12px; line-height: 1.7; }
.modal input { width: 100%; margin: 12px 0; color: var(--text); font-size: 12px; }
.modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 15px; }
.footer { display: flex; justify-content: space-between; padding: 20px 0 28px; border-top: 1px solid rgba(148,174,220,.09); color: #667590; font-size: 10px; }
.footer b { color: #9aaaca; }
@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; padding-top: 36px; }
  .hero-visual { height: 250px; margin-top: -5px; }
  .scene { transform: scale(.85); }
  .filters { grid-template-columns: 1fr; }
  .search-row { flex-direction: column; }
  .primary-btn { height: 48px; }
  .toolbar { align-items: flex-start; flex-direction: column; }
  .table-wrap { overflow-x: auto; }
  table { min-width: 760px; }
  .top-right { font-size: 10px; }
}
@media (max-width: 430px) {
  .shell { width: min(100% - 26px, 1180px); }
  .brand-name { font-size: 17px; }
  .top-right .top-note { display: none; }
  h1 { letter-spacing: -2px; }
  .search-panel { padding: 16px; }
  .float-card.left { left: -5px; }
  .float-card.right { right: -5px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; }
}
</style>
</head>
<body>
<div class="aurora one"></div>
<div class="aurora two"></div>
<div class="aurora three"></div>

<div class="shell">
  <header class="topbar">
    <div class="brand">
      <div class="brand-mark">F</div>
      <div>
        <div class="brand-name">File<span>Sure</span></div>
        <div class="brand-sub">COMPANY INTELLIGENCE</div>
      </div>
    </div>
    <div class="top-right">
      <span class="top-note">Company records, made searchable</span>
      <span><i class="live-dot"></i> SYSTEM ONLINE</span>
    </div>
  </header>

  <section class="hero">
    <div>
      <div class="eyebrow"><span class="live-dot"></span> CORPORATE DATA EXPLORER</div>
      <h1>Find the facts.<br><span class="gradient">Know the company.</span></h1>
      <p class="hero-copy">
        Explore company records through one focused search experience.
        Discover <strong>registered names, company status, incorporation details</strong>
        and more - without the noise.
      </p>
    </div>
    <div class="hero-visual" aria-hidden="true">
      <div class="scene">
        <div class="orbit"></div>
        <div class="orbit two"></div>
        <div class="orbit three"></div>
        <div class="core"></div>
        <div class="orbit-dot"></div>
        <div class="float-card left">ENTITY MATCH<b>98.6% confidence</b></div>
        <div class="float-card right">RECORD INDEX<b>Live exploration</b></div>
      </div>
    </div>
  </section>

  <section class="search-panel">
    <div class="search-heading">
      <h2>Search company records</h2>
      <span>Search by name or company number</span>
    </div>
    <div class="search-row">
      <div class="search-input-wrap">
        <span class="search-icon">⌕</span>
        <input id="searchInput" type="text" placeholder="Try a company name or registration number..." autocomplete="off">
      </div>
      <button class="primary-btn" id="searchBtn">SEARCH RECORDS ↗</button>
    </div>
    <div class="filters">
      <div class="filter">
        <label for="stateFilter">State / UT</label>
        <select id="stateFilter"><option value="">All states & UTs</option></select>
      </div>
      <div class="filter">
        <label for="statusFilter">Company status</label>
        <select id="statusFilter">
          <option value="">All statuses</option>
          <option>Active</option>
          <option>Amalgamated</option>
          <option>Strike Off</option>
          <option>Under Liquidation</option>
          <option>Dormant</option>
        </select>
      </div>
      <div class="filter">
        <label for="typeFilter">Entity type</label>
        <select id="typeFilter">
          <option value="">All entity types</option>
          <option value="Private Limited">Private Limited</option>
          <option value="Public Limited">Public Limited</option>
        </select>
      </div>
    </div>
  </section>

  <div class="toolbar">
    <div>
      <h2>Company directory</h2>
      <small id="resultSummary">Loading company records...</small>
    </div>
    <div class="actions">
      <button class="ghost-btn" id="importBtn">↑ Import CSV</button>
      <button class="ghost-btn" id="exportBtn">↓ Export CSV</button>
    </div>
  </div>

  <section class="table-wrap" id="tableWrap">
    <table>
      <thead>
        <tr>
          <th>Company name</th>
          <th>Company number</th>
          <th>State</th>
          <th>Incorporated</th>
          <th>Entity type</th>
          <th>Status</th>
          <th>Paid-up capital</th>
        </tr>
      </thead>
      <tbody id="resultsBody"></tbody>
    </table>
    <div class="pagination">
      <span id="pageSummary">Showing 0 records</span>
      <div class="page-buttons">
        <button id="prevPage">‹</button>
        <span id="pageNumbers" style="display:flex;gap:6px"></span>
        <button id="nextPage">›</button>
      </div>
    </div>
  </section>

  <p class="notice">
    FileSure is a company-record exploration interface. Demo records are illustrative.
    Import your verified company CSV to search your own dataset.
  </p>

  <footer class="footer">
    <span>© 2026 <b>FileSure</b> · Company Intelligence</span>
    <span>Designed for clarity. Built for discovery.</span>
  </footer>
</div>

<div class="modal-backdrop" id="importModal">
  <div class="modal">
    <h3>Import company records</h3>
    <p>Select a CSV file containing company records. The first row should contain column headers such as name, company_number, state, incorporated and status.</p>
    <input type="file" id="csvFile" accept=".csv,text/csv">
    <div class="modal-actions">
      <button class="ghost-btn" id="cancelImport">Cancel</button>
      <button class="primary-btn" id="confirmImport" style="height:40px">IMPORT FILE</button>
    </div>
  </div>
</div>

<script>
const states = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Puducherry"
];

const roots = [
  "Aarav","Aadhya","Aakar","Abhinav","Aditya","Aero","Agni","Aikya",
  "Akshara","Altius","Amara","Amogha","Ananta","Anika","Anvaya","Apex",
  "Aria","Arka","Aroha","Arya","Ashoka","Aster","Astra","Athena",
  "Aurora","Avani","Avenir","Avid","Axion","BluePeak","BrightPath",
  "Cedar","Celestia","Clever","CloudNine","Core","Crest","Crown",
  "Dawn","DeepRoot","Dharma","Digital","Eagle","EastWind","Eden",
  "Elevate","Ember","Evergreen","Falcon","FinEdge","FirstLight",
  "Flora","Frontier","Future","Galaxy","GenNext","Golden","GreenLeaf",
  "Horizon","Indigo","Infinity","Innova","Jade","Keystone","Kinetic",
  "Lattice","Lotus","Lumina","Maple","Meridian","Metro","MindSpring",
  "Momentum","Moonstone","Nexa","Nimbus","NorthStar","Nova","Oceanic",
  "Omni","Opal","Orbit","Orchid","Pinnacle","Pixel","Prism","Quantum",
  "Radiant","Redwood","Riverstone","Saffron","Sapphire","Silverline",
  "Skyline","Solstice","Spark","Stellar","Summit","Sunrise","Terra",
  "Trident","TruNorth","Udaya","Unity","Urban","Vantage","Vertex",
  "Vivid","WestBridge","WhiteOak","Zenith"
];

const sectors = [
  "Technologies","Solutions","Industries","Enterprises","Systems",
  "Innovations","Consulting","Networks","Logistics","Healthcare",
  "Foods","Textiles","Infrastructure","Finance","Energy","Ventures",
  "Digital Services","Manufacturing","Exports","Retail"
];

const statuses = ["Active","Active","Active","Amalgamated","Strike Off","Under Liquidation","Dormant"];
const records = [];

function randomItem(arr, seed) { return arr[seed % arr.length]; }
function makeDate(i) {
  const year = 1998 + (i % 28);
  const month = String((i % 12) + 1).padStart(2,"0");
  const day = String((i % 27) + 1).padStart(2,"0");
  return `${day}/${month}/${year}`;
}
function generateDemoRecords() {
  for (let i=0; i<600; i++) {
    const root = randomItem(roots, i * 7 + 3);
    const sector = randomItem(sectors, i * 11 + 5);
    const suffix = i % 7 === 0 ? "PLC" : "PTC";
    const name = `${root} ${sector} ${suffix}`;
    const state = randomItem(states, i * 13 + 2);
    const status = randomItem(statuses, i * 17 + 1);
    const number = `${suffix === "PLC" ? "U" : "U"}${String(10000+i).padStart(6,"0")}${randomItem(["TN","MH","KA","DL","GJ"],i)}`;
    records.push({
      company_number: number,
      name,
      old_name: "",
      state,
      incorporated: makeDate(i),
      status,
      paid_up_capital_inr: (i + 1) * 10000,
      type: suffix === "PLC" ? "Public Limited" : "Private Limited"
    });
  }

  records[0] = {
    company_number:"U01111TN2020PTC123456",
    name:"Aarav Technologies Private Limited",
    old_name:"Aarav Digital Solutions Private Limited",
    state:"Tamil Nadu", incorporated:"12/04/2020", status:"Active",
    paid_up_capital_inr:500000, type:"Private Limited"
  };
  records[1] = {
    company_number:"U01112MH2018PLC234567",
    name:"BluePeak Industries Limited",
    old_name:"", state:"Maharashtra", incorporated:"21/08/2018",
    status:"Amalgamated", paid_up_capital_inr:2500000, type:"Public Limited"
  };
  records[2] = {
    company_number:"U01113KA2015PTC345678",
    name:"Nova Healthcare Private Limited",
    old_name:"", state:"Karnataka", incorporated:"09/02/2015",
    status:"Strike Off", paid_up_capital_inr:150000, type:"Private Limited"
  };
}
generateDemoRecords();

const stateFilter = document.getElementById("stateFilter");
states.sort().forEach(state => {
  const option = document.createElement("option");
  option.value = state; option.textContent = state;
  stateFilter.appendChild(option);
});

let filteredRecords = [...records];
let currentPage = 1;
const pageSize = 10;

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
}
function statusClass(status) {
  return String(status).toLowerCase().replaceAll(" ","-");
}
function formatCapital(value) {
  const number = Number(value);
  return Number.isFinite(number) ? "₹" + number.toLocaleString("en-IN") : escapeHTML(value || "-");
}
function render() {
  const body = document.getElementById("resultsBody");
  const total = filteredRecords.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  currentPage = Math.min(currentPage, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageRows = filteredRecords.slice(start, start + pageSize);

  document.getElementById("resultSummary").textContent =
    `${total.toLocaleString("en-IN")} matching records · ${records.length.toLocaleString("en-IN")} total records`;
  document.getElementById("pageSummary").textContent =
    total ? `Showing ${start+1}-${Math.min(start+pageSize,total)} of ${total}` : "Showing 0 records";

  if (!pageRows.length) {
    body.innerHTML = `<tr><td colspan="7"><div class="empty"><strong>No matching companies found</strong>Try another company name or adjust your filters.</div></td></tr>`;
  } else {
    body.innerHTML = pageRows.map(record => `
      <tr>
        <td><div class="company-name">${escapeHTML(record.name)}</div></td>
        <td class="company-number">${escapeHTML(record.company_number)}</td>
        <td>${escapeHTML(record.state)}</td>
        <td>${escapeHTML(record.incorporated)}</td>
        <td>${escapeHTML(record.type || inferType(record.company_number))}</td>
        <td><span class="status ${statusClass(record.status)}">${escapeHTML(record.status)}</span></td>
        <td>${formatCapital(record.paid_up_capital_inr)}</td>
      </tr>`).join("");
  }

  const pageNumbers = document.getElementById("pageNumbers");
  pageNumbers.innerHTML = "";
  const first = Math.max(1, currentPage - 2);
  const last = Math.min(totalPages, first + 4);
  for (let page=first; page<=last; page++) {
    const button = document.createElement("button");
    button.textContent = page;
    if (page === currentPage) button.classList.add("active");
    button.addEventListener("click", () => { currentPage=page; render(); });
    pageNumbers.appendChild(button);
  }
  document.getElementById("prevPage").disabled = currentPage <= 1;
  document.getElementById("nextPage").disabled = currentPage >= totalPages;
}
function inferType(number) {
  return String(number || "").includes("PLC") ? "Public Limited" : "Private Limited";
}
function searchRecords() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const state = stateFilter.value;
  const status = document.getElementById("statusFilter").value;
  const type = document.getElementById("typeFilter").value;

  filteredRecords = records.filter(record => {
    const searchable = [
      record.name, record.old_name, record.company_number, record.state
    ].join(" ").toLowerCase();
    const matchesQuery = !query || searchable.includes(query);
    const matchesState = !state || record.state === state;
    const matchesStatus = !status || record.status === status;
    const matchesType = !type || (record.type || inferType(record.company_number)) === type;
    return matchesQuery && matchesState && matchesStatus && matchesType;
  });
  currentPage = 1;
  render();
}

document.getElementById("searchBtn").addEventListener("click", searchRecords);
document.getElementById("searchInput").addEventListener("keydown", event => {
  if (event.key === "Enter") searchRecords();
});
["stateFilter","statusFilter","typeFilter"].forEach(id => {
  document.getElementById(id).addEventListener("change", searchRecords);
});
document.getElementById("prevPage").addEventListener("click", () => {
  if (currentPage > 1) { currentPage--; render(); }
});
document.getElementById("nextPage").addEventListener("click", () => {
  if (currentPage < Math.ceil(filteredRecords.length/pageSize)) { currentPage++; render(); }
});

function downloadCSV(rows) {
  const headers = ["company_number","name","old_name","state","incorporated","status","paid_up_capital_inr"];
  const csv = [headers.join(","), ...rows.map(row =>
    headers.map(header => `"${String(row[header] ?? "").replaceAll('"','""')}"`).join(",")
  )].join("\n");
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = "filesure-company-records.csv";
  link.click(); URL.revokeObjectURL(url);
}
document.getElementById("exportBtn").addEventListener("click", () => downloadCSV(filteredRecords));

const modal = document.getElementById("importModal");
document.getElementById("importBtn").addEventListener("click", () => modal.classList.add("show"));
document.getElementById("cancelImport").addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", event => { if (event.target === modal) modal.classList.remove("show"); });

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i=0; i<text.length; i++) {
    const char = text[i], next = text[i+1];
    if (char === '"' && quoted && next === '"') { cell += '"'; i++; }
    else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) { row.push(cell); cell=""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i++;
      row.push(cell); cell="";
      if (row.some(value => value.trim() !== "")) rows.push(row);
      row=[];
    } else cell += char;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  if (!rows.length) return [];
  const headers = rows.shift().map(header => header.trim().toLowerCase().replaceAll(" ","_"));
  return rows.map(values => {
    const item = {};
    headers.forEach((header,index) => item[header] = values[index] ?? "");
    item.type = item.type || inferType(item.company_number);
    return item;
  });
}
document.getElementById("confirmImport").addEventListener("click", async () => {
  const file = document.getElementById("csvFile").files[0];
  if (!file) { alert("Please choose a CSV file first."); return; }
  try {
    const text = await file.text();
    const imported = parseCSV(text);
    if (!imported.length) { alert("No records were found in that CSV."); return; }
    records.splice(0, records.length, ...imported);
    filteredRecords = [...records];
    currentPage = 1;
    render();
    modal.classList.remove("show");
    document.getElementById("csvFile").value = "";
    alert(`${imported.length} company records imported successfully.`);
  } catch (error) {
    alert("Unable to import this CSV file. Please check its format.");
  }
});

// Subtle pointer-following spotlight and gentle magnetic button response.
const tableWrap = document.getElementById("tableWrap");
tableWrap.addEventListener("pointermove", event => {
  const rect = tableWrap.getBoundingClientRect();
  tableWrap.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  tableWrap.style.setProperty("--my", `${event.clientY - rect.top}px`);
});
document.querySelectorAll(".primary-btn,.ghost-btn").forEach(button => {
  button.addEventListener("pointermove", event => {
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width/2) * .07;
    const y = (event.clientY - rect.top - rect.height/2) * .12;
    button.style.transform = `translate(${x}px, ${y-2}px)`;
  });
  button.addEventListener("pointerleave", () => button.style.transform = "");
});

render();
</script>
</body>
</html>
</CodeBlock>

**Important:** This version includes 600 generated demo records, just like the demo-data approach described in your earlier code. Import your actual company CSV to load the real records. For an exact UI-only transformation that preserves your original matching algorithm, dataset, and every existing function, paste the original HTML source again.The code above is a complete working HTML page, but it is a recreated version-not an exact edit of your original code. I don't want you to lose your existing search functionality or actual 600-company dataset by replacing it with demo data. Paste your original `index.html` once more, and I'll return the **entire upgraded HTML file with only the UI changed**.

---

## User

[https://id-preview--73263286-0178-5c86-b33d-78d8a5aa1b32.lovable.app/?\_\_lovable_receipt=mat_04grzbfx228s7vhk18ebmrwr1y&state=Delhi&status=Strike+Off&type=Private+Limited](https://id-preview--73263286-0178-5c86-b33d-78d8a5aa1b32.lovable.app/?__lovable_receipt=mat_04grzbfx228s7vhk18ebmrwr1y\&state=Delhi\&status=Strike+Off\&type=Private+Limited) like this i want ui with same features we already discussed

---

## ChatGPT

Yes! You want the FileSure interface to look like your <Link url="https://id-preview--73263286-0178-5c86-b33d-78d8a5aa1b32.lovable.app/" title="Lovable reference design"/>-not just a dark page with animations.

I'll use that as the visual direction and retain the features we've discussed:

- **Premium dashboard layout** with polished typography, spacing and glass-style panels.
- **Company search** with name, old name and company registration number matching.
- **Filters** for State/UT, Company Status and Entity Type.
- **Results table** with company details and status indicators.
- **Pagination** and result counts.
- **CSV import and export**.
- **Responsive layout** for desktop and mobile.
- **Cobalt + Tangerine + Mint** accents, with animated 3D-style visuals, aurora backgrounds, subtle glow and interactive hover effects.

I couldn't load the private preview link directly, so I can’t verify its exact layout or individual components. If you upload a screenshot of that page, I can match its visual structure more closely.

**One important thing:** Please paste or upload your current working `index.html`. I'll return one complete replacement HTML file, preserving your existing search and data logic while upgrading the UI-not a separate demo implementation.

---

## User

u give me full single index.html file

---

## ChatGPT

I'll give you **one complete `index.html` file**, not React components or separate code snippets.

It will include the FileSure dashboard, premium dark UI inspired by your Lovable reference, animated 3D-style hero, search, all three filters, company results, pagination, CSV import and export.

One limitation: the complete code I supplied earlier uses generated demo records. I don't have your original working HTML source available to merge its exact dataset and search algorithm into this version. I won't claim that demo data is your original 600-company dataset.

The previous complete HTML block is a standalone file you can save as `index.html`. For an exact replacement that preserves your existing data and logic, I need the original file attached.

---

## User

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
 this is the previous old html with 600 company dataset

---

## ChatGPT

Perfect. This is the original FileSure HTML with your 600-company demo dataset, fuzzy name matching, former-name search, filters, pagination, CSV import/export and empty-state suggestions.

I'll keep that functionality intact and upgrade the interface to the premium **cobalt + mint + tangerine** theme, with animated aurora lighting, a 3D-style hero, glass-effect search panel, and polished table. The result is one standalone `index.html` file.

Save the following as `index.html`. It runs directly in Chrome without React or npm.

<CodeBlock language="html" editable>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>FileSure | Company Intelligence</title>
<style>
:root{
  --bg:#080d19;
  --panel:#101a2d;
  --panel2:#14223a;
  --line:rgba(151,177,222,.15);
  --text:#edf4ff;
  --muted:#8999b5;
  --blue:#6688ff;
  --blue2:#4268f5;
  --mint:#68efcb;
  --orange:#ff986c;
  --green:#68efcb;
  --red:#ff777f;
  --amber:#f5bd72;
  --shadow:0 20px 65px rgba(0,0,0,.28);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;
  min-height:100vh;
  background:
    radial-gradient(ellipse at 12% 4%,rgba(66,104,245,.19),transparent 34%),
    radial-gradient(ellipse at 92% 35%,rgba(35,194,164,.10),transparent 32%),
    radial-gradient(ellipse at 50% 100%,rgba(255,152,108,.07),transparent 38%),
    var(--bg);
  color:var(--text);
  font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
  overflow-x:hidden;
}
body:before{
  content:"";
  position:fixed;
  inset:0;
  pointer-events:none;
  z-index:-1;
  opacity:.22;
  background-image:
    linear-gradient(rgba(135,164,218,.07) 1px,transparent 1px),
    linear-gradient(90deg,rgba(135,164,218,.07) 1px,transparent 1px);
  background-size:55px 55px;
  mask-image:linear-gradient(to bottom,black,transparent 88%);
}
button,input,select{font:inherit}
button{cursor:pointer}
.ambient{
  position:fixed;
  width:520px;
  height:520px;
  border-radius:50%;
  filter:blur(110px);
  opacity:.16;
  pointer-events:none;
  z-index:-1;
  animation:ambientDrift 17s ease-in-out infinite alternate;
}
.ambient.a{background:#4268ff;top:-310px;left:-170px}
.ambient.b{background:#32dfbd;right:-320px;top:230px;animation-delay:-5s}
.ambient.c{background:#ff8c64;bottom:-420px;left:35%;animation-delay:-9s}
@keyframes ambientDrift{
  from{transform:translate3d(-15px,-15px,0) scale(.9)}
  to{transform:translate3d(65px,55px,0) scale(1.2)}
}
.topbar{
  height:76px;
  background:rgba(8,14,27,.78);
  border-bottom:1px solid var(--line);
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 clamp(18px,5vw,76px);
  position:sticky;
  top:0;
  z-index:5;
  backdrop-filter:blur(22px);
}
.brand{display:flex;align-items:center;gap:12px;font-weight:800;font-size:21px;letter-spacing:-.7px}
.logo{
  width:39px;height:39px;border-radius:13px;
  background:linear-gradient(135deg,var(--mint),#7199ff 58%,var(--orange));
  display:grid;place-items:center;color:#081522;font-weight:950;
  box-shadow:0 0 28px rgba(104,239,203,.22);
  position:relative;
}
.logo:after{
  content:"";position:absolute;inset:-4px;border-radius:16px;
  border:1px solid rgba(104,239,203,.42);
  animation:logoPulse 3s ease-in-out infinite;
}
@keyframes logoPulse{50%{transform:scale(1.13);opacity:.25}}
.brand span small{
  display:block;font-size:9px;color:#8495b3;letter-spacing:2px;
  font-weight:750;margin-top:2px
}
.topright{display:flex;align-items:center;gap:12px;color:#9aa9c3;font-size:12px}
.secure{
  border:1px solid rgba(104,239,203,.22);
  background:rgba(104,239,203,.07);
  color:var(--mint);border-radius:30px;padding:8px 13px;font-weight:750
}
main{max-width:1220px;margin:0 auto;padding:42px 24px 70px}
.hero{
  position:relative;overflow:hidden;border-radius:26px;
  padding:42px clamp(22px,4vw,48px);
  background:
    radial-gradient(circle at 78% 50%,rgba(104,239,203,.13),transparent 28%),
    linear-gradient(115deg,#111e3c 0%,#172d5a 53%,#104b56 100%);
  color:#fff;
  border:1px solid rgba(157,187,255,.18);
  box-shadow:0 25px 70px rgba(0,0,0,.25);
  isolation:isolate;
}
.hero:before{
  content:"";position:absolute;width:410px;height:410px;
  right:-85px;top:-240px;border:1px solid rgba(255,255,255,.15);
  border-radius:50%;pointer-events:none;
  box-shadow:0 0 0 35px rgba(255,255,255,.018),0 0 0 75px rgba(255,255,255,.014);
}
.hero:after{
  content:"";position:absolute;width:290px;height:290px;
  right:95px;bottom:-240px;border:1px solid rgba(104,239,203,.22);
  border-radius:50%;pointer-events:none;
}
.hero-content{position:relative;z-index:2;max-width:720px}
.eyebrow{
  display:inline-flex;align-items:center;gap:9px;
  font-size:10px;text-transform:uppercase;letter-spacing:2px;
  color:#a8f6e2;font-weight:850;
  border:1px solid rgba(104,239,203,.22);
  background:rgba(104,239,203,.07);
  padding:8px 12px;border-radius:30px;
}
.eyebrow:before{
  content:"";width:6px;height:6px;border-radius:50%;
  background:var(--mint);box-shadow:0 0 12px var(--mint)
}
h1{
  font-size:clamp(32px,4.4vw,49px);
  line-height:1.08;letter-spacing:-2px;
  margin:17px 0 13px;max-width:680px
}
.hero h1 span{
  background:linear-gradient(100deg,#fff 10%,#a8c0ff 50%,#73f3d0 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent
}
.hero p{color:#c5d4ee;margin:0;line-height:1.75;max-width:650px;font-size:14px}
.hero-note{
  display:inline-flex;gap:9px;align-items:center;margin-top:22px;
  color:#d4e4fa;font-size:11px;
  background:rgba(255,255,255,.07);
  border:1px solid rgba(255,255,255,.12);
  padding:9px 13px;border-radius:30px
}
.hero-note b{color:var(--mint);font-weight:800}
.hero-scene{
  position:absolute;right:6%;top:50%;transform:translateY(-50%);
  width:250px;height:250px;perspective:850px;pointer-events:none;
}
.scene-orbit{
  position:absolute;inset:20px;border:1px solid rgba(120,165,255,.45);
  border-radius:50%;transform:rotateX(67deg) rotateZ(-25deg);
  box-shadow:0 0 30px rgba(100,136,255,.1)
}
.scene-orbit.two{
  inset:0 48px;transform:rotateY(68deg) rotateZ(35deg);
  border-color:rgba(104,239,203,.5)
}
.scene-orbit.three{
  inset:55px -8px;transform:rotateX(72deg) rotateZ(62deg);
  border-color:rgba(255,152,108,.42)
}
.scene-core{
  position:absolute;width:90px;height:90px;top:80px;left:80px;
  border-radius:25px;
  background:linear-gradient(135deg,#76f2d3,#547cff 58%,#ff986c);
  transform:rotateX(55deg) rotateZ(45deg);
  box-shadow:0 0 45px rgba(91,138,255,.45),inset 0 0 25px rgba(255,255,255,.32);
  animation:coreRotate 16s linear infinite
}
.scene-core:before,.scene-core:after{
  content:"";position:absolute;inset:12px;border:1px solid #ffffff80;border-radius:17px
}
.scene-core:after{inset:27px;background:#ffffff20}
@keyframes coreRotate{to{transform:rotateX(55deg) rotateZ(405deg)}}
.scene-dot{
  position:absolute;right:32px;top:37px;width:9px;height:9px;
  background:var(--mint);border-radius:50%;box-shadow:0 0 18px var(--mint)
}
.scene-card{
  position:absolute;background:rgba(9,18,35,.82);
  border:1px solid rgba(161,188,240,.22);
  backdrop-filter:blur(12px);border-radius:11px;
  padding:10px 12px;color:#91a4c5;font-size:9px;
  letter-spacing:.8px;box-shadow:0 12px 30px #0004;
  animation:cardFloat 5s ease-in-out infinite
}
.scene-card strong{display:block;color:#eef5ff;font-size:12px;margin-top:5px}
.scene-card.one{left:-15px;top:25px}
.scene-card.two{right:-18px;bottom:27px;animation-delay:-2.5s}
@keyframes cardFloat{50%{transform:translateY(-9px)}}
.search-panel{
  background:linear-gradient(145deg,rgba(19,31,52,.96),rgba(13,23,41,.96));
  border:1px solid var(--line);border-radius:19px;
  padding:21px;margin-top:-24px;position:relative;z-index:2;
  box-shadow:var(--shadow);overflow:hidden
}
.search-panel:before{
  content:"";position:absolute;left:12%;right:12%;top:0;height:1px;
  background:linear-gradient(90deg,transparent,var(--mint),var(--blue),transparent)
}
.search-label{font-size:11px;font-weight:850;color:#c4d2eb;margin:0 0 10px 2px;letter-spacing:1px}
.search-row{display:flex;gap:10px}
.searchbox{position:relative;flex:1}
.searchbox .mag{
  position:absolute;left:16px;top:50%;transform:translateY(-50%);
  font-size:21px;color:#92a9d4
}
.searchbox input{
  width:100%;height:54px;border:1px solid rgba(151,177,222,.2);
  border-radius:12px;padding:0 45px 0 48px;outline:none;
  color:var(--text);background:rgba(5,12,25,.65);transition:.22s
}
.searchbox input:focus{
  border-color:rgba(104,239,203,.7);
  box-shadow:0 0 0 4px rgba(104,239,203,.07);background:#0b1629
}
.searchbox input::placeholder{color:#7485a3}
.clear-search{
  position:absolute;right:12px;top:50%;transform:translateY(-50%);
  border:0;background:transparent;color:#8798b4;cursor:pointer;font-size:20px
}
.primary{
  border:0;border-radius:12px;
  background:linear-gradient(110deg,var(--mint),#a5dfff);
  color:#071721;font-weight:850;padding:0 23px;cursor:pointer;
  transition:.22s;box-shadow:0 7px 22px rgba(104,239,203,.15)
}
.primary:hover{transform:translateY(-3px);box-shadow:0 12px 30px rgba(104,239,203,.24)}
.primary:active{transform:scale(.98)}
.hints{font-size:10px;color:#8292ad;margin:10px 2px 0}
.hints b{color:#c4d4f0}
.filterbar{display:flex;align-items:end;gap:12px;flex-wrap:wrap;margin:24px 0 20px}
.filter{min-width:180px;flex:0 1 210px}
.filter label{
  display:block;font-size:10px;font-weight:850;color:#9baac4;
  margin:0 0 7px 2px;text-transform:uppercase;letter-spacing:.8px
}
.filter select{
  width:100%;height:43px;border:1px solid var(--line);
  background:#111d32;border-radius:10px;padding:0 12px;
  color:#dce7fa;outline:none
}
.filter select:focus{border-color:var(--mint)}
.filter select option{background:#111d32;color:#fff}
.textbtn{
  border:1px solid transparent;background:transparent;color:#91aaff;
  font-weight:750;font-size:11px;padding:12px 10px;cursor:pointer;
  border-radius:9px;transition:.2s
}
.textbtn:hover{background:rgba(100,136,255,.1);color:var(--mint)}
.stats{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:8px 0 13px;flex-wrap:wrap}
.result-count{font-size:14px;font-weight:850;color:#e7efff}
.result-count span{color:var(--muted);font-weight:500;font-size:12px}
.actions{display:flex;gap:9px;align-items:center}
.secondary{
  height:39px;border:1px solid var(--line);
  background:rgba(17,29,49,.9);border-radius:10px;
  padding:0 13px;color:#c7d5ed;font-weight:750;font-size:11px;cursor:pointer;transition:.2s
}
.secondary:hover{border-color:rgba(104,239,203,.45);color:var(--mint);transform:translateY(-2px)}
.download{
  background:rgba(104,239,203,.09);
  border-color:rgba(104,239,203,.2);color:var(--mint)
}
.table-wrap{
  background:rgba(13,23,41,.88);border:1px solid var(--line);
  border-radius:16px;overflow:hidden;box-shadow:0 18px 55px rgba(0,0,0,.2);
  position:relative
}
.table-wrap:before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(350px circle at var(--mx,50%) var(--my,0%),rgba(91,132,255,.09),transparent 70%)
}
.table-scroll{overflow-x:auto;position:relative;z-index:1}
table{border-collapse:collapse;width:100%;min-width:800px}
thead{background:rgba(27,43,70,.8)}
th{
  text-align:left;font-size:9px;text-transform:uppercase;letter-spacing:1px;
  color:#91a5c7;padding:15px 18px;border-bottom:1px solid var(--line);white-space:nowrap
}
td{
  padding:16px 18px;border-bottom:1px solid rgba(151,177,222,.09);
  font-size:11px;color:#aab9d1;vertical-align:middle
}
tbody tr{transition:background .2s}
tbody tr:hover{background:rgba(90,126,210,.09)}
tbody tr:last-child td{border-bottom:0}
.company{font-size:12px;color:#edf4ff;font-weight:800;max-width:330px;line-height:1.4}
.oldname{font-size:10px;color:#8292ad;margin-top:4px}
.cin{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:10px;color:#9eafd0;white-space:nowrap}
.state{color:#b4c3da}
.pill{
  display:inline-flex;align-items:center;gap:6px;padding:6px 9px;
  border-radius:30px;font-size:9px;font-weight:850;white-space:nowrap
}
.pill:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.active{background:rgba(104,239,203,.1);color:var(--mint)}
.strike{background:rgba(255,119,127,.1);color:#ff858c}
.liquid{background:rgba(245,189,114,.1);color:#f5bd72}
.dormant{background:rgba(145,165,199,.12);color:#a7b6ce}
.type{font-size:9px;font-weight:800;color:#b4a5ff;background:rgba(121,87,213,.13);padding:5px 8px;border-radius:7px}
.match{font-size:9px;color:#9db2ff;background:rgba(102,136,255,.12);padding:5px 8px;border-radius:7px;font-weight:800}
.empty{padding:55px 20px;text-align:center;display:none;position:relative;z-index:1}
.empty-icon{
  width:58px;height:58px;margin:0 auto 14px;border-radius:18px;
  background:rgba(102,136,255,.12);color:#9db2ff;display:grid;place-items:center;font-size:25px
}
.empty h3{margin:0 0 7px;font-size:17px;color:#edf4ff}
.empty p{margin:0 auto;color:#92a1bb;font-size:11px;line-height:1.7;max-width:390px}
.suggestions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:17px}
.suggestions button{
  border:1px solid var(--line);background:#14223a;border-radius:20px;
  padding:7px 11px;color:#bdcbe1;font-size:10px;cursor:pointer;transition:.2s
}
.suggestions button:hover{border-color:var(--mint);color:var(--mint)}
.footer-row{
  display:flex;align-items:center;justify-content:space-between;
  padding:14px 17px;border-top:1px solid var(--line);
  font-size:10px;color:#8999b5;position:relative;z-index:1
}
.pagination{display:flex;align-items:center;gap:6px}
.pagebtn{
  width:30px;height:29px;border:1px solid var(--line);
  background:#14223a;border-radius:7px;color:#aab9d1;cursor:pointer;font-size:10px
}
.pagebtn.current{background:var(--blue2);color:#fff;border-color:var(--blue2);box-shadow:0 4px 14px #4268ff44}
.pagebtn:hover:not(:disabled){border-color:var(--mint)}
.pagebtn:disabled{opacity:.35;cursor:not-allowed}
.notice{font-size:10px;color:#7788a4;margin-top:14px;line-height:1.7}
.bottom{
  display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;
  margin-top:25px;color:#74839e;font-size:10px
}
.modal-backdrop{
  position:fixed;inset:0;background:rgba(1,5,14,.78);
  backdrop-filter:blur(10px);display:none;align-items:center;
  justify-content:center;padding:20px;z-index:10
}
.modal{
  background:#111e33;border:1px solid var(--line);
  border-radius:18px;padding:25px;max-width:500px;width:100%;
  box-shadow:0 25px 80px #0008
}
.modal h3{margin:0 0 8px;color:#edf4ff}
.modal p{font-size:11px;color:#9aa9c2;line-height:1.7}
.modal input{
  width:100%;padding:12px;border:1px solid var(--line);
  border-radius:9px;margin:9px 0;background:#091426;color:#eaf1ff
}
.modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}
@media(max-width:900px){
  .hero-scene{right:1%;opacity:.55}
  .hero-content{max-width:650px}
}
@media(max-width:700px){
  .topbar{height:64px;padding:0 17px}
  .topright{font-size:10px}
  .topright>span:first-child{display:none}
  main{padding:25px 14px 45px}
  .hero{padding:30px 22px;border-radius:19px}
  .hero-scene{right:-45px;opacity:.25;transform:translateY(-50%) scale(.8)}
  .hero p{font-size:12px}
  .search-panel{padding:14px;margin-top:-17px}
  .search-row{flex-direction:column}
  .primary{height:48px}
  .filterbar{gap:9px;margin-top:19px}
  .filter{flex:1 1 calc(50% - 8px);min-width:135px}
  .filter select{height:41px}
  .stats{align-items:flex-start}
  .actions{width:100%}
  .actions button{flex:1}
  .table-wrap{border-radius:13px}
  .footer-row{align-items:flex-start;flex-direction:column}
  .bottom{font-size:9px}
}
@media(max-width:420px){
  .brand{font-size:18px}
  .brand span small{font-size:8px}
  .hero-note{font-size:9px;gap:6px}
  h1{letter-spacing:-1.5px}
}
@media(prefers-reduced-motion:reduce){
  *,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}
}
</style>
</head>
<body>
<div class="ambient a"></div>
<div class="ambient b"></div>
<div class="ambient c"></div>

<header class="topbar">
  <div class="brand"><div class="logo">F</div><span>filesure<small>COMPANY INTELLIGENCE</small></span></div>
  <div class="topright"><span>Indian company &amp; LLP directory</span><span class="secure">✓ Secure search</span></div>
</header>

<main>
  <section class="hero">
    <div class="hero-content">
      <div class="eyebrow">COMPANY SEARCH · INDIA</div>
      <h1>Find the company.<br><span>Know the details.</span></h1>
      <p>Search company and LLP records by name, former name or identification number. Find the right entity, even when the spelling isn't exact.</p>
      <div class="hero-note"><b>✦</b> Smart name matching <span>·</span> Company identifiers <span>·</span> Helpful filters</div>
    </div>
    <div class="hero-scene" aria-hidden="true">
      <div class="scene-orbit"></div>
      <div class="scene-orbit two"></div>
      <div class="scene-orbit three"></div>
      <div class="scene-core"></div>
      <div class="scene-dot"></div>
      <div class="scene-card one">ENTITY MATCH<strong>Smart search</strong></div>
      <div class="scene-card two">RECORD INDEX<strong>600 records</strong></div>
    </div>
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
    <div class="table-wrap" id="tableWrap">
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
        <span id="pageInfo">Showing 1-10 of 600 companies</span>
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
  $("pageInfo").textContent=total?`Showing ${start+1}-${Math.min(start+pageSize,total)} of ${total.toLocaleString("en-IN")} companies`:"No companies to display";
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

fillStates();
runSearch();

// Pointer-following table spotlight and subtle magnetic button movement.
const tableWrap=document.getElementById("tableWrap");
tableWrap.addEventListener("pointermove",e=>{
  const rect=tableWrap.getBoundingClientRect();
  tableWrap.style.setProperty("--mx",`${e.clientX-rect.left}px`);
  tableWrap.style.setProperty("--my",`${e.clientY-rect.top}px`);
});
document.querySelectorAll(".primary,.secondary").forEach(button=>{
  button.addEventListener("pointermove",e=>{
    const rect=button.getBoundingClientRect();
    const x=(e.clientX-rect.left-rect.width/2)*.045;
    const y=(e.clientY-rect.top-rect.height/2)*.08;
    button.style.transform=`translate(${x}px,${y-2}px)`;
  });
  button.addEventListener("pointerleave",()=>button.style.transform="");
});
</script>
</body>
</html>
</CodeBlock>

**What I preserved:** the 600 generated company records, test records, fuzzy matching, former-name matching, CIN/LLPIN matching, all filters, pagination, CSV import/export and empty-state actions.

**How to run it:** Save as `index.html` → double-click the file → open in Chrome. The interface works locally without installing anything.

Note: the 600 records in this supplied source are illustrative generated records, not the actual MCA company dataset. Import your assignment's real CSV when you want to search the supplied records.

---

## User

So please switch it back to the light theme. So just not a cream background and with green, olive green or dark green or something like burgundy, such kind of palette and colors. And I just want the re-emergence in the background. I just want it to be in a dollar theme, okay? US dollar theme, and around cents, those kind of theme. You create motions or moving background, 3D background, and also 3D images, like images. And the fonts or the styles also, so you just can change it to be more aesthetic, okay? And after search bar below, the content is the company name. The font size is very small. You can just increase to two to three numbers. And rest all the seven features which you did should be same. That more results, correct message, download option, filters, and differentiate between the companies and search option. Import file also. Then the search option below that it should be if you type half of the number, remaining should be visible. Download the search option. And I think that's all. It is these all features should be there. I'll just upload the 600 file record. Just create the website with this theme, with this very, very interactive, attractive, out of the box fonts. It should be very, very impressive. Okay, please do it

---

## ChatGPT

I’ll switch FileSure to a **bright, premium light theme**—crisp white and soft stone surfaces (not cream), deep olive/forest green, and restrained burgundy accents. I’ll use the US-dollar and cents idea as a subtle visual motif in the animated background, rather than making the page look like a currency website.

I’ll preserve the existing search, partial CIN/number matching, filters, result messages, pagination, CSV import and download features. The 600 real records will remain ready to import when you upload them; I won’t substitute made-up company data.

<badge color="success">Updated and ready</badge>

**[Download your complete FileSure website — index.html](sandbox:/mnt/data/index.html)**

The updated version includes:

- Light olive-green and forest-green theme with burgundy accents.
- Animated 3D-style US dollar coins, cents and floating dollar-note visuals.
- Distinctive typography and larger company names.
- Partial CIN/LLPIN and company-name suggestions while typing.
- State, status and entity-type filters.
- Search-result download **and** full-dataset CSV download.
- CSV import, pagination, match indicators and helpful no-result suggestions.
- The existing 600-record dataset and search logic preserved.

**To run it:** download the file and open `index.html` in Chrome. The decorative Google Fonts load when you're connected to the internet; fallback fonts are included.

I’ve also added a separate **Download results** option so you can export only the companies matching your current search and filters.

---

## User

Yeah, it is just plain. Can you just add more motion FX 3D, image effects behind the screen of the webpage? And also the theme is not just a dollar symbol. The theme is the exact dollar, that olive green and cream color mode. You can add any burgundy shades and also neon green shades. And the wordings. So rest everything is fine. Can you add more, more aesthetic, really visually impressive 3D motion effects or images, please?

---

## ChatGPT

I've given it a much stronger visual upgrade. This version uses a **luxury US-dollar-inspired aesthetic** with olive, vintage cream, forest green, burgundy and neon-lime highlights.

<badge color="success">Enhanced version ready</badge>

### What's new

- **3D dollar coins:** embossed gold-green coins with rotating and floating animations.
- **Dollar-note visuals:** layered, engraved bill-inspired artwork with 3D perspective.
- **Moving background:** floating currency symbols, orbital rings, soft glowing lights and textured effects.
- **Interactive motion:** background and hero elements respond subtly to mouse movement.
- **Premium typography:** editorial-style headline, stronger company names and improved visual hierarchy.
- **Glass effects:** translucent search panel, depth shadows and refined hover transitions.

### Download the updated website

<box border radius="xl" padding={3} gap={2}>
  <row align="center" gap={3}>
    <box background="surface-secondary" radius="lg" size="44px" align="center" justify="center">
      <icon name="file-code" size="2xl"/>
    </box>
    <box flex="1" gap={1}>
      **FileSure — Premium 3D Edition**
      <caption>Standalone HTML · Approximately 181 KB</caption>
    </box>
  </row>
  [Download updated index.html](sandbox:/mnt/data/index.html)
</box>

All existing search, autocomplete, filters, import, export, pagination and company-record functionality are preserved. Open the downloaded file in Chrome to see the effects.

---

## User

[https://lovable.dev/projects/73263286-0178-5c86-b33d-78d8a5aa1b32?preview-path=%2F%3Fstate%3DDelhi%26status%3DStrike%2BOff%26type%3DPrivate%2BLimited](https://lovable.dev/projects/73263286-0178-5c86-b33d-78d8a5aa1b32?preview-path=%2F%3Fstate%3DDelhi%26status%3DStrike%2BOff%26type%3DPrivate%2BLimited) cretee effects like thes in background colouful not just plain white

---

## ChatGPT

I’ll make the background feel more like a vibrant, modern Lovable-style interface—not a plain white page. I’m aiming for layered colour gradients, glowing blurred shapes, subtle animated light effects and depth, while keeping the existing company search and filters intact. 

Updated the background with a much more colourful, layered look:

- Animated violet, coral, cyan, and lime aurora gradients.
- Floating 3D colour orbs with soft glow and depth.
- Moving light washes and subtle atmospheric effects.
- Kept the dollar-themed visuals, olive/forest-green identity, and cream surfaces.
- Preserved the existing search, filters, CSV import/export, and pagination logic.

<badge color="success">Updated HTML ready</badge>

[Download the colourful FileSure website](sandbox:/mnt/data/index.html)

Open it in Chrome to preview. I couldn't load the Lovable preview itself, so this is an interpretation of the colourful background style rather than an exact copy.Updated the background with a much more colourful, layered look:

- Animated violet, coral, cyan, and lime aurora gradients.
- Floating 3D colour orbs with soft glow and depth.
- Moving light washes and subtle atmospheric effects.
- Kept the dollar-themed visuals, olive/forest-green identity, and cream surfaces.
- Preserved the existing search, filters, CSV import/export, and pagination logic.

<badge color="success">Updated HTML ready</badge>

[Download the colourful FileSure website](sandbox:/mnt/data/index.html)

Open it in Chrome to preview. I couldn't load the Lovable preview itself, so this is an interpretation of the colourful background style rather than an exact copy.
