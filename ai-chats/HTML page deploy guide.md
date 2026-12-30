You:
I just want to create an HTML web page for company finding the company names with the H6004 files. So that web HTML website should be visible to anyone I have this to create a link. I just want to submit and whomever is the interviewer they have to busy and evaluate whether it's working or not. So how can I do that? Create website and send a link a link just by clicking the link it should be visible to anyone in the world can see and they have to evaluate how to create like that such sort of a thing.

DeepSeek:
The fastest way to get your HTML page online with a link anyone can open is Netlify Drop: drag and drop your folder, and you get a public URL in seconds. No Git, no command line, no server setup.
Recommended: Netlify Drop (simplest, fastest)
Steps:
- Prepare a folder containing your index.html file (the file name must be index.html).
- Open app.netlify.com/drop in your browser.
- Drag the entire folder onto the page.
- Wait a few seconds, and you'll get a live link like https://random-name.netlify.app.
- Send this link to the interviewer, and they can open it directly in their browser.

Note: If you don't log in, the site may be temporarily protected by a password. It's recommended to sign up for a free Netlify account (you can sign up after dragging the folder) and then "claim" the site, so it becomes permanently public[3][7].
Alternative: GitHub Pages (suitable if you already have a GitHub account)
If you're willing to spend a few more minutes, GitHub Pages is a stable, free, long-term option[2][6].
Steps:
- Create a repository on GitHub (make it Public).
- Upload your index.html to the repository root.
- Go to the repository's Settings → Pages.
- Under Source, select the main branch and the / (root) folder.
- Click Save and wait 1–2 minutes.
- Your link will be: https://your-username.github.io/repository-name/

Other options (choose as needed)
Tool	Features	Notes	
Vercel Drop	Drag and drop to deploy, no account required	Deployments without an account expire after 1 hour; log in to claim for permanent retention[4][12]	
Tiiny Host	Browser extension, drag and drop to get a link	Free tier allows hosting 1 website[5]	
deed.page	Command line publish, no account required	Requires Python, suitable for users comfortable with the command line[13]	

A reminder about your HTML content
You mentioned "finding company names with H6004 files." If your page needs to read local files or search a database, pure static HTML cannot do this. But if you just want to display a list or table (for example, a pre-compiled company name list with H6004 numbers), static HTML is completely sufficient.
Make sure your index.html can open and display content properly when double-clicked locally. Once confirmed, drag it to Netlify Drop, and the interviewer will see the same thing.

You:
I just want to create a live HTML application. It is not created. I just want to create. This is what is the idea of company name searching. How to create it?

DeepSeek:
Got it — you want to build the app from scratch, not just host it. Here's a complete, working single-file HTML app for searching company names with H6004 numbers. You can create it in 5 minutes.
Step 1: Create the file
Open Notepad (Windows) or TextEdit (Mac, set to Plain Text), and paste this code. Save it as index.html (important: the filename must be exactly index.html).

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Company H6004 Search</title>
<style>
  * { box-sizing: border-box; }
  body {
    font-family: -apple-system, Segoe UI, Roboto, Arial, sans-serif;
    margin: 0; padding: 24px;
    background: #f4f6f8; color: #222;
  }
  .wrap { max-width: 800px; margin: 0 auto; }
  h1 { font-size: 22px; margin: 0 0 4px; }
  .sub { color: #666; font-size: 13px; margin-bottom: 16px; }
  input[type="text"] {
    width: 100%; padding: 12px 14px; font-size: 16px;
    border: 1px solid #ccc; border-radius: 8px; outline: none;
  }
  input[type="text"]:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,.15); }
  .count { font-size: 13px; color: #555; margin: 10px 0; }
  table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
  th, td { text-align: left; padding: 10px 14px; border-bottom: 1px solid #eee; font-size: 14px; }
  th { background: #2563eb; color: #fff; font-weight: 600; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: #f0f6ff; }
  .empty { padding: 20px; text-align: center; color: #888; }
  mark { background: #fde68a; padding: 0 2px; }
</style>
</head>
<body>
<div class="wrap">
  <h1>Company H6004 Search</h1>
  <div class="sub">Type a company name or H6004 number to filter.</div>

  <input type="text" id="search" placeholder="Search company name or H6004..." autofocus>

  <div class="count" id="count"></div>

  <table>
    <thead>
      <tr><th>#</th><th>Company Name</th><th>H6004</th></tr>
    </thead>
    <tbody id="rows"></tbody>
  </table>
</div>

<script>
  // ===== REPLACE THIS ARRAY WITH YOUR REAL DATA =====
  const companies = [
    { name: "Acme Corporation", h6004: "H6004-001" },
    { name: "Globex Industries", h6004: "H6004-002" },
    { name: "Initech Solutions", h6004: "H6004-003" },
    { name: "Umbrella Holdings", h6004: "H6004-004" },
    { name: "Soylent Foods", h6004: "H6004-005" },
    { name: "Stark Enterprises", h6004: "H6004-006" },
    { name: "Wayne Logistics", h6004: "H6004-007" },
    { name: "Cyberdyne Systems", h6004: "H6004-008" }
  ];

  const searchInput = document.getElementById("search");
  const rowsEl = document.getElementById("rows");
  const countEl = document.getElementById("count");

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function highlight(text, q) {
    const safe = escapeHtml(text);
    if (!q) return safe;
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function render() {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = companies.filter(c =>
      c.name.toLowerCase().includes(q) || c.h6004.toLowerCase().includes(q)
    );

    countEl.textContent = `Showing ${filtered.length} of ${companies.length} companies`;

    if (filtered.length === 0) {
      rowsEl.innerHTML = `<tr><td colspan="3" class="empty">No matches found.</td></tr>`;
      return;
    }

    rowsEl.innerHTML = filtered.map((c, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${highlight(c.name, q)}</td>
        <td>${highlight(c.h6004, q)}</td>
      </tr>
    `).join("");
  }

  searchInput.addEventListener("input", render);
  render();
</script>
</body>
</html>
Step 2: Test locally
Double-click index.html. Your browser opens it, and you can type in the search box to filter. If it works, you're ready to publish.
Step 3: Add your real data
Replace the companies array in the <script> section with your actual list:

const companies = [
  { name: "Your Company 1", h6004: "H6004-101" },
  { name: "Your Company 2", h6004: "H6004-102" },
  // ... add as many as you need
];
If you have many records (hundreds/thousands): Don't paste them all inline. Instead:
- Save them as a separate file companies.json
- Load with fetch('companies.json') in the script
- Note: this requires the page to be served (it works on Netlify/GitHub Pages, but not when opened via file://)

Step 4: Publish it (get a public link)
- Put index.html (and companies.json if you use one) in a folder.
- Go to app.netlify.com/drop
- Drag the folder onto the page.
- You get a link like https://your-site-name.netlify.app — send that to the interviewer.

They open it in any browser, anywhere in the world, and can immediately search. ✅

Quick summary of what you're building: a static HTML page → JavaScript filters a data array → live search results. No backend, no database, no login. Perfect for an interview demo.
Want me to adjust it — for example, add a column for extra fields, load data from a CSV, or add a "clear" button?

You:
Where to save this file?

DeepSeek:
Good question — the answer depends on which step you're on. Let me break it down clearly.
Step 1: Save it on your own computer (to test first)
Anywhere is fine, but use a dedicated folder so it's easy to find and later drag to Netlify.
On Windows:
- Open File Explorer → go to Desktop (or Documents).
- Right-click → New → Folder → name it company-search.
- Open that folder.
- Open Notepad → paste the code.
- Click File → Save As.
- In the dialog:- Save as type: change from "Text Documents (.txt)" to All Files (.*) ← important!
- File name: type index.html
- Save in: your company-search folder
- Click Save.

On Mac:
- Open Finder → Desktop → create folder company-search.
- Open TextEdit → menu Format → Make Plain Text (very important, otherwise it saves as rich text).
- Paste the code.
- File → Save → name it index.html, save into company-search.

Verify it worked: the file icon should look like a browser icon (Chrome/Edge/Safari), and the name should be index.html — not index.html.txt. If you see .txt at the end, rename it and remove .txt.
Step 2: Test it
Double-click index.html in that folder. It opens in your browser. Type in the search box — if it filters, you're good.
Step 3: Publish it (this is where "where to save" changes)
You don't save it anywhere special for publishing — you upload it:
- Keep the company-search folder with index.html inside.
- Go to app.netlify.com/drop.
- Drag the whole company-search folder from your Desktop onto the Netlify page (drag the folder, not just the file).
- Wait ~5 seconds → you get a public link like https://something-random.netlify.app.
- That link is what you send to the interviewer.

Quick summary table
Where	What to do	
Your computer	Save as index.html inside a folder like Desktop/company-search/	
Browser test	Double-click the file	
Public link	Drag the folder to app.netlify.com/drop → copy the link	

One common mistake to avoid: saving as index.html.txt (Notepad adds .txt by default). Always set "Save as type" to All Files before saving. If the file shows .txt, the browser won't run it as a webpage.
Want me to walk you through the exact Netlify steps (including creating a free account so the link stays permanent instead of expiring)?

You:
We need VS code or not?

DeepSeek:
No, VS Code is not required. You can build this entire thing with just Notepad (Windows) or TextEdit (Mac) + a browser.
But here's the honest breakdown:
Do you need VS Code?
Task	Notepad/TextEdit	VS Code	
Write HTML	✅ Works	✅ Works	
Save as index.html	✅ Works (careful with .txt)	✅ Easier	
Test in browser	✅ Double-click	✅ Same	
Publish to Netlify	✅ Drag folder	✅ Same	

So no, you don't need it. Notepad is enough for a single-file app.
Why people use VS Code anyway (optional)
- Syntax highlighting — code is colored, easier to spot mistakes
- No .txt trap — it saves .html correctly by default
- Live preview — right-click → "Open with Live Server" auto-refreshes as you edit
- Error detection — underlines typos in red

If you're only doing this once for an interview demo, Notepad is fine. If you'll keep building web pages, VS Code (free) is worth the 2-minute install.
If you do want VS Code
- Download from code.visualstudio.com → install.
- File → New File → paste the code.
- File → Save As → name it index.html → save in your folder.
- Right-click the file in VS Code → Reveal in File Explorer (or Finder) → double-click to open in browser.

That's it — same result, just fewer ways to mess up the file extension.
Bottom line: Not required. Use whatever you have. The only thing that actually matters is that the file is named exactly index.html and opens correctly in a browser.

You:
I have my real 600 Excel sheet. Can I share that? Can you create a web page with the They have given some rules and regulation. I paste that also. Can you create for me?

DeepSeek:
Yes — I can absolutely build the web page for you. Here's what I need and how it works:
What you can do
Option A — Paste the data directly
- Open your Excel sheet, select the columns you need (company name + H6004), copy, and paste them here as text.
- Also paste the rules and regulations text.
- I'll generate the complete index.html with your real data and rules built in.

Option B — Share the Excel file contents
- If it's not too large, copy all rows and paste them here.
- If it's huge (thousands of rows), paste the first ~50 rows so I can see the structure, and I'll build a version that loads data from a separate file you can fill in later.

What I need from you
Please paste:
- Your Excel data — at least a sample. Ideally the columns:
- Company name
- H6004 number/code
- Any other columns you want displayed (e.g., address, status, category)
- The rules and regulations — paste the full text. Tell me:
- Should they appear on the page (e.g., a section above/below the search)?
- Or should they affect the search logic (e.g., only show companies that meet certain rules, or filter based on conditions)?
- Any specific behavior — e.g.:- Search by name only, or name + H6004?
- Should results be a table, cards, or a list?
- Any color/branding preference?

What I'll deliver
A single index.html file that includes:
- Your company data embedded (searchable instantly)
- Your rules/regulations displayed on the page
- Search/filter functionality
- Ready to drag onto Netlify Drop for a public link

Quick note on file sharing
I can't open an actual .xlsx attachment here — I can only work with text you paste. So the easiest path:
- Open Excel → select your data → Ctrl+C
- Paste into this chat (it'll come through as tab-separated text)
- Paste the rules text too

Then I'll write the complete file for you. Go ahead and paste whenever you're ready. 👍

You:
[File: companies.csv]
FILESURE

Careers

1

The project

2 Send your work

Send it by

Tuesday, 29 December at 11:59 pm India time 3 days left

Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best Al tools available.Use Al. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without Al. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Tuesday, 29 December at 11:59 pm India time.

The task: build a company search

People rarely type a company's name the way it's registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spellingmistake

Show enough to tell two similar companies apart

Filter by state and status

Make it clear when nothing matches, and what to try next

Download the company list (CSV)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, ...).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions

Layout, typography, spacing and colour

How it looks and works on a phone as well as on a laptop

What it shows when the input is empty, wrong, or very longWhat to send

1. Live link to the page. It must open for anyone, without signing in.

2. Code repository. A public GitHub link, with all your code pushed.

3. Your full Al chats. Every conversation you had with Al for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai- chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don't ask the Al to write out the chat for you: that is a rewrite, not the chat. We can't always open share links, and a chat we can't read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.

4. A video where you show us your project, as you would in a live interviewshow us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

Without the Al chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, "Show us what you built." Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We'd like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.

The decisions you made. What did you choose, and why? What did you decideWhat you built. Open the page and use it, the way a customer would.

The decisions you made. What did you choose, and why? What did you decide against?

How you steered the Al. What did you ask for, and where did you have to change its direction?

What the Al got wrong. Show us a real example.

How you fixed it. How did you notice, and what did you do?

Talk to us, don't read to us. In an interview you wouldn't read your answers from a page, so please don't do it here, and don't ask Al to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can't take your project forward, because we can'tIf you read from a script, we can't take your project forward, because we can't tell what you understand.

The next round: live, with your Al tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever Al tools you like, while you talk us through it.

What we look at

Does it work? We'll search for misspelt names, old names and near-twins.

Is it well designed? Would a first-time visitor understand it and enjoy it?

How do you prompt? Clear asks, good context, steering the Al when it goes wrong, not just accepting its first answer.

Do you understand what youunderstand it and enjoy it?

How do you prompt? Clear asks, good context, steering the Al when it goes wrong, not just accepting its first answer.

Do you understand what you built? Can you explain it simply? Please see me what this project is and what I'm supposed to do and how to play this round in simplest English

DeepSeek:
What this project is (in plain English)
You've applied to a company called FileSure for a job. They've given you one task to do at home. You have 3 days to finish it and submit.

The one thing you're building
A web page that searches a list of 600 companies.
You've already got the list — that's the companies.csv file you pasted. It has 600 companies with:
- company number (like U63241UP2023PTC100000)
- company name
- old name (if it was renamed)
- state
- year incorporated
- status (Active, Strike Off, Amalgamated, Under Liquidation)
- paid-up capital

Your job: build a search page over this list that works really well, and put it online so anyone can open it with a link.

What the search page must do (their exact rules)
- Find companies by name, old name, or company number — even if the user misspells it
- Show enough info so you can tell two similar companies apart (e.g., there are two "Bluepeak Trading Private Limited" — one in West Bengal, one in Maharashtra)
- Filter by state and status
- When nothing matches, clearly say so and suggest what to try next
- Have a "Download the CSV" button
- Work on phone AND laptop — it must look good on both
- Design matters as much as code — imagine it's going live on filesure.in tomorrow, for chartered accountants, lawyers, and business owners. First-time users should understand it with no instructions.

What you must submit (4 things — all 4 required)
#	What	Where	
1	Live link to the page	Must open for anyone, no login	
2	Public GitHub repo with all your code	github.com	
3	All your AI chats — every conversation, unedited	As Markdown (.md) files in a folder called ai-chats inside your repo. Also share Claude/ChatGPT links if you have them	
4	A 5–10 minute video of you showing the project	Screen share + camera on, talk through it	

Without the AI chats and the video, they will not review your project.

How you'll be judged
- Does it work? They'll search misspelt names, old names, near-twins
- Is it well designed? Would a first-timer understand it and enjoy it?
- How do you prompt AI? Did you give clear asks, good context, steer it when wrong — or just accept its first answer?
- Do you understand what you built? Can you explain it simply?

The video — what to talk about (don't read a script)
Imagine they say "Show us what you built." Talk through:
- What you built — open the page and use it like a customer
- Decisions you made — what you chose and why, what you decided against
- How you steered the AI — what you asked for, where you had to correct it
- What the AI got wrong — show a real example
- How you fixed it — how you noticed, what you did

Don't read from a script. They said: "If you read from a script, we can't take your project forward." Small mistakes and pauses are fine. Talk naturally.

If you get shortlisted
You'll have a 30-minute live video call. You share your screen and they ask you to change something in your page live, using whatever AI tools you like, while explaining what you're doing. So you need to actually understand your own code.

How to play this round — step by step
Day 1 — Build the page
- Create index.html with the search page (I already gave you the base code earlier — now add fuzzy search, filters, mobile design)
- Put the 600 companies into the page (I can convert your CSV into a JavaScript array for you)
- Test it locally in your browser

Day 2 — Polish + publish
- Make it look good on phone and laptop
- Add the "Download CSV" button
- Push the code to a public GitHub repo
- Deploy to Netlify Drop or GitHub Pages → get your live link
- Save all your AI chats as .md files in an ai-chats folder in the repo

Day 3 — Record + submit
- Record a 5–10 min video (screen share + camera, talking naturally)
- Submit all 4 things via their "Send your work" tab before Tuesday 29 Dec, 11:59 pm India time

One important note about "spelling mistakes"
This is the trickiest requirement. Your list has 600 companies. To find a company even when the user misspells the name (e.g. types "Blupak Tradng" instead of "Bluepeak Trading"), you need fuzzy matching — a small JavaScript function that compares how close two strings are. I can add this to your page.

Do you want me to build the full working page now?
I can give you the complete index.html with:
- All 600 companies embedded
- Fuzzy/misspelling-tolerant search (name + old name + company number)
- State filter + status filter
- "Nothing found" message with suggestions
- Download CSV button
- Clean, mobile-friendly design suitable for CA/lawyer audiences

Just say yes and I'll write the full file. Then you save it as index.html, test it, and publish it.

You:
Okay, can you create this project for me?

DeepSeek:
Here's the complete, working project. I've built it to hit every requirement on the FileSure brief. Save the code below as index.html, and I'll also tell you exactly what to do next.

The complete index.html file

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Company Search · FileSure</title>
<meta name="description" content="Search 600 Indian companies by name, old name, or company number.">
<style>
  :root {
    --bg: #f7f8fa;
    --card: #ffffff;
    --ink: #111827;
    --muted: #6b7280;
    --line: #e5e7eb;
    --brand: #1d4ed8;
    --brand-soft: #eef2ff;
    --ok: #047857;
    --ok-soft: #ecfdf5;
    --warn: #b45309;
    --warn-soft: #fffbeb;
    --danger: #b91c1c;
    --danger-soft: #fef2f2;
    --radius: 12px;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background: var(--bg);
    color: var(--ink);
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 20px 16px 60px; }

  header { padding: 24px 0 8px; }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 15px; color: var(--brand); letter-spacing: -0.01em; }
  .brand .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--brand); }
  h1 { font-size: 28px; line-height: 1.2; margin: 14px 0 6px; letter-spacing: -0.02em; }
  .sub { color: var(--muted); font-size: 15px; margin: 0 0 20px; max-width: 640px; }

  .search-box { position: relative; }
  .search-box input {
    width: 100%; padding: 16px 48px 16px 48px; font-size: 17px;
    border: 1.5px solid var(--line); border-radius: var(--radius);
    background: var(--card); color: var(--ink); outline: none;
    transition: border-color .15s, box-shadow .15s;
  }
  .search-box input:focus { border-color: var(--brand); box-shadow: 0 0 0 4px rgba(29,78,216,.12); }
  .search-box .icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--muted); font-size: 18px; pointer-events: none; }
  .search-box .clear {
    position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
    border: none; background: transparent; color: var(--muted); font-size: 18px;
    cursor: pointer; padding: 6px 10px; border-radius: 8px; display: none;
  }
  .search-box .clear:hover { background: var(--bg); color: var(--ink); }

  .filters { display: flex; flex-wrap: wrap; gap: 10px; margin: 14px 0 4px; }
  .filters select {
    padding: 10px 12px; border: 1.5px solid var(--line); border-radius: 10px;
    background: var(--card); color: var(--ink); font-size: 14px; outline: none;
    cursor: pointer; min-width: 150px;
  }
  .filters select:focus { border-color: var(--brand); }
  .filters .reset {
    padding: 10px 14px; border: 1.5px solid var(--line); border-radius: 10px;
    background: transparent; color: var(--muted); font-size: 14px; cursor: pointer;
  }
  .filters .reset:hover { color: var(--ink); border-color: #cbd5e1; }

  .meta { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin: 18px 0 12px; }
  .count { font-size: 14px; color: var(--muted); }
  .count strong { color: var(--ink); }
  .download {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 9px 14px; border-radius: 10px; border: 1.5px solid var(--line);
    background: var(--card); color: var(--ink); font-size: 14px; font-weight: 500;
    cursor: pointer; text-decoration: none;
  }
  .download:hover { border-color: var(--brand); color: var(--brand); }

  .list { display: grid; gap: 10px; }

  .card {
    background: var(--card); border: 1px solid var(--line); border-radius: var(--radius);
    padding: 16px; display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: start;
  }
  .card:hover { border-color: #cbd5e1; }
  .card .name { font-size: 16px; font-weight: 600; letter-spacing: -0.01em; margin: 0 0 4px; }
  .card .name mark { background: #fde68a; padding: 0 2px; border-radius: 3px; }
  .card .number { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px; color: var(--muted); margin: 0 0 8px; }
  .card .oldname { font-size: 13px; color: var(--muted); margin: 0 0 8px; }
  .card .oldname span { color: var(--ink); font-weight: 500; }
  .card .facts { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 13px; color: var(--muted); }
  .card .facts b { color: var(--ink); font-weight: 500; }

  .badge {
    display: inline-block; font-size: 12px; font-weight: 600; padding: 4px 9px;
    border-radius: 999px; white-space: nowrap;
  }
  .badge.active { background: var(--ok-soft); color: var(--ok); }
  .badge.strike { background: var(--danger-soft); color: var(--danger); }
  .badge.amalgamated { background: var(--brand-soft); color: var(--brand); }
  .badge.liquidation { background: var(--warn-soft); color: var(--warn); }

  .empty {
    background: var(--card); border: 1px dashed #cbd5e1; border-radius: var(--radius);
    padding: 40px 24px; text-align: center; color: var(--muted);
  }
  .empty h3 { color: var(--ink); margin: 0 0 6px; font-size: 17px; }
  .empty p { margin: 0 0 14px; font-size: 14px; }
  .empty .tips { display: inline-flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
  .empty .tip {
    border: 1px solid var(--line); border-radius: 999px; padding: 6px 12px;
    font-size: 13px; color: var(--ink); background: var(--bg); cursor: pointer;
  }
  .empty .tip:hover { border-color: var(--brand); color: var(--brand); }

  footer { margin-top: 40px; text-align: center; color: var(--muted); font-size: 12.5px; }

  @media (max-width: 640px) {
    .wrap { padding: 16px 14px 50px; }
    h1 { font-size: 23px; }
    .card { grid-template-columns: 1fr; gap: 10px; }
    .filters select { flex: 1 1 100%; }
    .filters .reset { flex: 1 1 100%; }
  }
</style>
</head>
<body>
<div class="wrap">

  <header>
    <div class="brand"><span class="dot"></span> FileSure · Company Search</div>
    <h1>Find any company in our list</h1>
    <p class="sub">Search by company name, former name, or company number. Misspellings are fine — we'll find the closest match.</p>

    <div class="search-box">
      <span class="icon">🔍</span>
      <input id="q" type="text" placeholder="e.g. Bluepeak Trading, or U63241UP..." autocomplete="off" autofocus>
      <button class="clear" id="clear" aria-label="Clear search">✕</button>
    </div>

    <div class="filters">
      <select id="state"><option value="">All states</option></select>
      <select id="status"><option value="">All statuses</option></select>
      <button class="reset" id="reset">Reset filters</button>
    </div>
  </header>

  <div class="meta">
    <div class="count" id="count"></div>
    <a class="download" id="download" download="companies.csv" href="#">⬇ Download CSV</a>
  </div>

  <div class="list" id="list"></div>

  <footer>600 sample companies · Built for the FileSure take-home task</footer>
</div>

<script>
/* ================= DATA ================= */
const COMPANIES = [
  {n:"U63241UP2023PTC100000",name:"Chandika Textiles Private Limited",old:"",state:"Uttar Pradesh",inc:"2023-07-22",status:"Strike Off",cap:14200000},
  {n:"U26441RJ1988PLC100137",name:"Bluepeak Infra India Limited",old:"",state:"Rajasthan",inc:"1988-03-18",status:"Active",cap:1500000},
  {n:"U63583TN2003PTC100274",name:"Kaveriya Trading India Private Limited",old:"",state:"Tamil Nadu",inc:"2003-11-25",status:"Strike Off",cap:10200000},
  {n:"U91543WB1991PTC100411",name:"Quillon Agro India Private Limited",old:"Everline Foods Pvt Ltd",state:"West Bengal",inc:"1991-10-04",status:"Active",cap:47400000},
  {n:"U77625KA1992PTC100548",name:"Parvatiya Trading Private Limited",old:"",state:"Karnataka",inc:"1992-08-08",status:"Active",cap:46700000},
  {n:"U16488TG1997PTC100685",name:"Manthan Logistics Private Limited",old:"Harbourly Electricals Private Limited",state:"Telangana",inc:"1997-10-23",status:"Active",cap:42900000},
  {n:"U17981RJ2009PTC100822",name:"Sahyadriya Healthcare Private Limited",old:"",state:"Rajasthan",inc:"2009-04-28",status:"Amalgamated",cap:34000000},
  {n:"U20696TG2013PTC100959",name:"Sahyadriya Logistics India Private Limited",old:"",state:"Telangana",inc:"2013-04-03",status:"Strike Off",cap:41500000},
  {n:"U15116WB1993PTC101096",name:"Bluepeak Trading Private Limited",old:"",state:"West Bengal",inc:"1993-10-15",status:"Amalgamated",cap:8300000},
  {n:"U61825MH1991PTC101233",name:"Bluepeak Chemicals Private Limited",old:"",state:"Maharashtra",inc:"1991-09-28",status:"Active",cap:38800000},
  {n:"U34950MH2019PTC101370",name:"Kaveriya Trading Private Limited",old:"",state:"Maharashtra",inc:"2019-05-11",status:"Strike Off",cap:8500000},
  {n:"U33447KL1989PTC101507",name:"Bluepeak Software India Private Limited",old:"",state:"Kerala",inc:"1989-04-20",status:"Active",cap:44600000},
  {n:"U43191KA2020PTC101644",name:"Zephyrus Logistics Private Limited",old:"",state:"Karnataka",inc:"2020-02-09",status:"Strike Off",cap:14600000},
  {n:"U39395MH1999PTC101781",name:"Chandika Textiles India Private Limited",old:"",state:"Maharashtra",inc:"1999-12-16",status:"Active",cap:10700000},
  {n:"U87474KA2021PLC101918",name:"Manthan Steels India Limited",old:"",state:"Karnataka",inc:"2021-12-24",status:"Under Liquidation",cap:33700000},
  {n:"U80156RJ2000PTC102055",name:"Yashodeep Agro Private Limited",old:"",state:"Rajasthan",inc:"2000-10-02",status:"Active",cap:4900000},
  {n:"U55876TG1990PTC102192",name:"Kaveriya Chemicals Private Limited",old:"",state:"Telangana",inc:"1990-05-19",status:"Amalgamated",cap:12500000},
  {n:"U95885KL2008PTC102329",name:"Yashodeep Chemicals Private Limited",old:"",state:"Kerala",inc:"2008-12-21",status:"Amalgamated",cap:42300000},
  {n:"U85618WB2013PLC102466",name:"Nilgirica Foods Limited",old:"",state:"West Bengal",inc:"2013-08-01",status:"Amalgamated",cap:35700000},
  {n:"U53217MH1991PTC102603",name:"Harbourly Agro India Private Limited",old:"",state:"Maharashtra",inc:"1991-02-26",status:"Active",cap:11400000},
  {n:"U86586MH2014PLC102740",name:"Vasundhra Packaging Limited",old:"Udayan Healthcare Limited",state:"Maharashtra",inc:"2014-05-09",status:"Under Liquidation",cap:19400000},
  {n:"U98362GJ2011PTC102877",name:"Zephyrus Electricals Private Limited",old:"",state:"Gujarat",inc:"2011-11-11",status:"Active",cap:47000000},
  {n:"U53131KA2023PTC103014",name:"Falconry Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2023-02-20",status:"Active",cap:29300000},
  {n:"U34882MH2008PTC103151",name:"Harbourly Software India Private Limited",old:"",state:"Maharashtra",inc:"2008-01-09",status:"Active",cap:33500000},
  {n:"U29657RJ2015PTC103288",name:"Everline Electricals India Private Limited",old:"",state:"Rajasthan",inc:"2015-10-24",status:"Under Liquidation",cap:44200000},
  {n:"U21546KA2008PLC103425",name:"Westbrooke Steels Limited",old:"",state:"Karnataka",inc:"2008-10-10",status:"Amalgamated",cap:1700000},
  {n:"U75355DL2019PLC103562",name:"Girnar Infra (India) Limited",old:"",state:"Delhi",inc:"2019-04-01",status:"Active",cap:34200000},
  {n:"U99973WB1988PLC103699",name:"Rangoliya Trading Limited",old:"Udayan Electricals Limited",state:"West Bengal",inc:"1988-10-25",status:"Under Liquidation",cap:19600000},
  {n:"U45965TN1987PTC103836",name:"Rangoliya Healthcare Private Limited",old:"",state:"Tamil Nadu",inc:"1987-02-27",status:"Active",cap:45600000},
  {n:"U64631GJ2023PTC103973",name:"Rangoliya Steels India Private Limited",old:"",state:"Gujarat",inc:"2023-03-07",status:"Amalgamated",cap:22800000},
  {n:"U41667KA1994PTC104110",name:"Manthan Logistics Private Limited",old:"",state:"Karnataka",inc:"1994-04-25",status:"Active",cap:600000},
  {n:"U78103KL2005PLC104247",name:"Tarangini Chemicals Limited",old:"",state:"Kerala",inc:"2005-07-06",status:"Active",cap:41800000},
  {n:"U42279DL2015PLC104384",name:"Udayan Healthcare Limited",old:"",state:"Delhi",inc:"2015-01-12",status:"Active",cap:27200000},
  {n:"U64183RJ1994PLC104521",name:"Udayan Infra Limited",old:"",state:"Rajasthan",inc:"1994-04-05",status:"Active",cap:7800000},
  {n:"U62755UP2012PTC104658",name:"Kaveriya Foods Private Limited",old:"",state:"Uttar Pradesh",inc:"2012-09-16",status:"Active",cap:15000000},
  {n:"U77214RJ2016PTC104795",name:"Sahyadriya Foods Private Limited",old:"",state:"Rajasthan",inc:"2016-11-23",status:"Active",cap:11200000},
  {n:"U43490MH1995PTC104932",name:"Falconry Software Private Limited",old:"",state:"Maharashtra",inc:"1995-07-21",status:"Active",cap:14600000},
  {n:"U37014TN1989PTC105069",name:"Vasundhra Steels India Private Limited",old:"",state:"Tamil Nadu",inc:"1989-04-06",status:"Active",cap:37800000},
  {n:"U33655GJ1999PTC105206",name:"Lotusfield Textiles India Private Limited",old:"",state:"Gujarat",inc:"1999-06-18",status:"Active",cap:39700000},
  {n:"U16099UP1985PTC105343",name:"Sahyadriya Trading Private Limited",old:"",state:"Uttar Pradesh",inc:"1985-11-24",status:"Active",cap:17800000},
  {n:"U19841WB2015PTC105480",name:"Devgiri Packaging India Private Limited",old:"",state:"West Bengal",inc:"2015-07-27",status:"Active",cap:38200000},
  {n:"U53599GJ2003PTC105617",name:"Devgiri Chemicals Private Limited",old:"",state:"Gujarat",inc:"2003-04-02",status:"Amalgamated",cap:3500000},
  {n:"U24696KA2011PTC105754",name:"Zephyrus Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2011-06-24",status:"Amalgamated",cap:19600000},
  {n:"U41292RJ1989PTC105891",name:"Lotusfield Chemicals Private Limited",old:"",state:"Rajasthan",inc:"1989-12-27",status:"Active",cap:48100000},
  {n:"U13715WB2013PLC106028",name:"Nilgirica Textiles Limited",old:"",state:"West Bengal",inc:"2013-08-21",status:"Under Liquidation",cap:12000000},
  {n:"U93910KA2020PTC106165",name:"Kaveriya Foods Private Limited",old:"",state:"Karnataka",inc:"2020-09-28",status:"Active",cap:7600000},
  {n:"U89691DL2001PTC106302",name:"Indrayani Packaging (India) Private Limited",old:"",state:"Delhi",inc:"2001-11-06",status:"Active",cap:45500000},
  {n:"U35223KL2024PLC106439",name:"Orchidale Electricals India Limited",old:"",state:"Kerala",inc:"2024-02-21",status:"Amalgamated",cap:18400000},
  {n:"U86288KA2010PTC106576",name:"Rangoliya Textiles India Private Limited",old:"",state:"Karnataka",inc:"2010-02-13",status:"Strike Off",cap:4100000},
  {n:"U94768MH1999PTC106713",name:"Orchidale Trading (India) Private Limited",old:"",state:"Maharashtra",inc:"1999-10-08",status:"Strike Off",cap:21800000},
  {n:"U74772KA2005PTC106850",name:"Vasundhra Agro Private Limited",old:"",state:"Karnataka",inc:"2005-12-16",status:"Active",cap:18100000},
  {n:"U32382KA2017PLC106987",name:"Vasundhra Agro India Limited",old:"",state:"Karnataka",inc:"2017-01-26",status:"Active",cap:33000000},
  {n:"U80811WB2021PLC107124",name:"Indrayani Steels Limited",old:"",state:"West Bengal",inc:"2021-06-25",status:"Active",cap:15800000},
  {n:"U84444MH1986PTC107261",name:"Udayan Textiles Private Limited",old:"",state:"Maharashtra",inc:"1986-07-27",status:"Strike Off",cap:41400000},
  {n:"U76948MH1992PTC107398",name:"Indrayani Healthcare Private Limited",old:"",state:"Maharashtra",inc:"1992-03-08",status:"Active",cap:34200000},
  {n:"U45844DL2005PTC107535",name:"Quillon Textiles India Private Limited",old:"",state:"Delhi",inc:"2005-04-21",status:"Under Liquidation",cap:18200000},
  {n:"U49858GJ1988PTC107672",name:"Rangoliya Trading India Private Limited",old:"",state:"Gujarat",inc:"1988-05-02",status:"Strike Off",cap:31500000},
  {n:"U72573WB2013PTC107809",name:"Bluepeak Textiles India Private Limited",old:"",state:"West Bengal",inc:"2013-03-19",status:"Active",cap:40000000},
  {n:"U42326GJ1987PTC107946",name:"Parvatiya Trading Private Limited",old:"",state:"Gujarat",inc:"1987-11-17",status:"Active",cap:42600000},
  {n:"U10977TN1991PTC108083",name:"Manthan Trading Private Limited",old:"",state:"Tamil Nadu",inc:"1991-10-25",status:"Active",cap:26000000},
  {n:"U38445UP2012PTC108220",name:"Harbourly Steels India Private Limited",old:"",state:"Uttar Pradesh",inc:"2012-10-24",status:"Amalgamated",cap:15800000},
  {n:"U50097TN2012PTC108357",name:"Bluepeak Software Private Limited",old:"",state:"Tamil Nadu",inc:"2012-05-17",status:"Amalgamated",cap:16300000},
  {n:"U78052DL2020PTC108494",name:"Bluepeak Electricals Private Limited",old:"",state:"Delhi",inc:"2020-03-23",status:"Active",cap:18400000},
  {n:"U62464DL2024PLC108631",name:"Nilgirica Agro India Limited",old:"",state:"Delhi",inc:"2024-10-16",status:"Strike Off",cap:23200000},
  {n:"U57420DL2017PLC108768",name:"Nilgirica Healthcare India Limited",old:"",state:"Delhi",inc:"2017-08-19",status:"Active",cap:23500000},
  {n:"U84305KL1999PLC108905",name:"Aarohan Packaging India Limited",old:"",state:"Kerala",inc:"1999-08-08",status:"Active",cap:18500000},
  {n:"U85803TG1991PTC109042",name:"Nilgirica Packaging Private Limited",old:"",state:"Telangana",inc:"1991-05-18",status:"Strike Off",cap:39200000},
  {n:"U68991MH2022PTC109179",name:"Tarangini Infra Private Limited",old:"",state:"Maharashtra",inc:"2022-02-22",status:"Active",cap:4700000},
  {n:"U49984TG2022PTC109316",name:"Vasundhra Chemicals Private Limited",old:"",state:"Telangana",inc:"2022-04-24",status:"Active",cap:24200000},
  {n:"U83705RJ2001PTC109453",name:"Zephyrus Infra India Private Limited",old:"",state:"Rajasthan",inc:"2001-03-01",status:"Amalgamated",cap:15400000},
  {n:"U76544GJ1992PTC109590",name:"Tarangini Agro India Private Limited",old:"",state:"Gujarat",inc:"1992-06-16",status:"Active",cap:47900000},
  {n:"U68945UP1997PTC109727",name:"Devgiri Agro Private Limited",old:"",state:"Uttar Pradesh",inc:"1997-02-19",status:"Active",cap:12900000},
  {n:"U93631MH2005PTC109864",name:"Devgiri Textiles Private Limited",old:"",state:"Maharashtra",inc:"2005-01-17",status:"Active",cap:15100000},
  {n:"U56357KL2023PTC110001",name:"Udayan Electricals India Private Limited",old:"",state:"Kerala",inc:"2023-03-26",status:"Active",cap:33000000},
  {n:"U45539WB2009PTC110138",name:"Manthan Trading Private Limited",old:"",state:"West Bengal",inc:"2009-09-05",status:"Strike Off",cap:44400000},
  {n:"U63757MH1997PTC110275",name:"Zephyrus Chemicals Private Limited",old:"",state:"Maharashtra",inc:"1997-04-22",status:"Active",cap:27200000},
  {n:"U52577TN2024PLC110412",name:"Kaveriya Electricals Limited",old:"",state:"Tamil Nadu",inc:"2024-12-17",status:"Active",cap:48200000},
  {n:"U91852TN2008PTC110549",name:"Sahyadriya Trading India Private Limited",old:"",state:"Tamil Nadu",inc:"2008-09-26",status:"Active",cap:16200000},
  {n:"U25393KL2019PTC110686",name:"Indrayani Chemicals India Private Limited",old:"",state:"Kerala",inc:"2019-08-28",status:"Active",cap:49000000},
  {n:"U41446RJ1996PTC110823",name:"Bluepeak Electricals Private Limited",old:"",state:"Rajasthan",inc:"1996-11-06",status:"Amalgamated",cap:32900000},
  {n:"U82246UP1986PTC110960",name:"Chandika Infra Private Limited",old:"Vasundhra Trading Private Limited",state:"Uttar Pradesh",inc:"1986-11-10",status:"Amalgamated",cap:35400000},
  {n:"U33639UP1993PTC111097",name:"Aarohan Steels Private Limited",old:"Parvatiya Logistics Pvt Ltd",state:"Uttar Pradesh",inc:"1993-11-02",status:"Active",cap:31800000},
  {n:"U29020RJ1998PTC111234",name:"Sahyadriya Healthcare Private Limited",old:"",state:"Rajasthan",inc:"1998-09-09",status:"Under Liquidation",cap:45900000},
  {n:"U67470KL2012PTC111371",name:"Girnar Infra Private Limited",old:"",state:"Kerala",inc:"2012-06-22",status:"Active",cap:29800000},
  {n:"U99971RJ1991PLC111508",name:"Udayan Packaging Limited",old:"",state:"Rajasthan",inc:"1991-08-16",status:"Under Liquidation",cap:47600000},
  {n:"U72092WB2015PTC111645",name:"Parvatiya Agro Private Limited",old:"",state:"West Bengal",inc:"2015-07-04",status:"Amalgamated",cap:29600000},
  {n:"U57887TG1997PTC111782",name:"Udayan Textiles India Private Limited",old:"",state:"Telangana",inc:"1997-03-01",status:"Active",cap:36500000},
  {n:"U71593WB2006PTC111919",name:"Harbourly Foods Private Limited",old:"",state:"West Bengal",inc:"2006-12-07",status:"Active",cap:1800000},
  {n:"U45582DL2000PTC112056",name:"Orchidale Textiles Private Limited",old:"",state:"Delhi",inc:"2000-12-23",status:"Strike Off",cap:24900000},
  {n:"U18201KL2015PLC112193",name:"Quillon Trading Limited",old:"",state:"Kerala",inc:"2015-10-06",status:"Active",cap:7800000},
  {n:"U79530TN2001PTC112330",name:"Chandika Agro Private Limited",old:"Parvatiya Agro Pvt Ltd",state:"Tamil Nadu",inc:"2001-01-01",status:"Active",cap:17700000},
  {n:"U70611TG2018PTC112467",name:"Jaldhara Logistics Private Limited",old:"",state:"Telangana",inc:"2018-04-19",status:"Active",cap:38100000},
  {n:"U97677WB2009PTC112604",name:"Quillon Healthcare Private Limited",old:"",state:"West Bengal",inc:"2009-10-22",status:"Active",cap:20600000},
  {n:"U48857TN2005PTC112741",name:"Vasundhra Chemicals Private Limited",old:"",state:"Tamil Nadu",inc:"2005-09-16",status:"Active",cap:45100000},
  {n:"U43645GJ2005PLC112878",name:"Yashodeep Agro India Limited",old:"",state:"Gujarat",inc:"2005-10-10",status:"Active",cap:31200000},
  {n:"U73449RJ2021PTC113015",name:"Chandika Electricals Private Limited",old:"",state:"Rajasthan",inc:"2021-11-18",status:"Amalgamated",cap:27600000},
  {n:"U74676WB2022PTC113152",name:"Aarohan Chemicals India Private Limited",old:"",state:"West Bengal",inc:"2022-11-05",status:"Active",cap:1400000},
  {n:"U14745KA2000PTC113289",name:"Vasundhra Electricals India Private Limited",old:"",state:"Karnataka",inc:"2000-09-12",status:"Amalgamated",cap:43600000},
  {n:"U21321UP1986PTC113426",name:"Lotusfield Trading Private Limited",old:"",state:"Uttar Pradesh",inc:"1986-04-24",status:"Active",cap:22700000},
  {n:"U63084KA1992PTC113563",name:"Devgiri Textiles Private Limited",old:"",state:"Karnataka",inc:"1992-04-24",status:"Active",cap:28800000},
  {n:"U10581WB2014PLC113700",name:"Westbrooke Trading Limited",old:"",state:"West Bengal",inc:"2014-12-21",status:"Active",cap:39100000},
  {n:"U44247WB2021PTC113837",name:"Lotusfield Trading Private Limited",old:"",state:"West Bengal",inc:"2021-06-20",status:"Active",cap:28300000},
  {n:"U67404TN1997PTC113974",name:"Manthan Infra Private Limited",old:"",state:"Tamil Nadu",inc:"1997-11-15",status:"Active",cap:19700000},
  {n:"U45760DL1987PTC114111",name:"Yashodeep Packaging Private Limited",old:"",state:"Delhi",inc:"1987-05-11",status:"Active",cap:16600000},
  {n:"U42967DL2009PTC114248",name:"Kaveriya Infra India Private Limited",old:"",state:"Delhi",inc:"2009-10-13",status:"Active",cap:31700000},
  {n:"U42723KL2017PTC114385",name:"Westbrooke Foods Private Limited",old:"Vasundhra Healthcare Private Limited",state:"Kerala",inc:"2017-03-23",status:"Active",cap:16500000},
  {n:"U79184TG2002PLC114522",name:"Parvatiya Healthcare Limited",old:"",state:"Telangana",inc:"2002-07-26",status:"Under Liquidation",cap:46000000},
  {n:"U35672MH2006PTC114659",name:"Harbourly Electricals India Private Limited",old:"",state:"Maharashtra",inc:"2006-08-01",status:"Active",cap:16200000},
  {n:"U23118KA1990PLC114796",name:"Harbourly Trading Limited",old:"",state:"Karnataka",inc:"1990-03-17",status:"Active",cap:8200000},
  {n:"U42594TN2009PTC114933",name:"Everline Healthcare Private Limited",old:"Manthan Steels Pvt Ltd",state:"Tamil Nadu",inc:"2009-03-25",status:"Amalgamated",cap:48100000},
  {n:"U51154UP1988PLC115070",name:"Orchidale Chemicals Limited",old:"",state:"Uttar Pradesh",inc:"1988-08-23",status:"Active",cap:12500000},
  {n:"U95186RJ1992PTC115207",name:"Tarangini Foods Private Limited",old:"Lotusfield Healthcare Pvt Ltd",state:"Rajasthan",inc:"1992-11-03",status:"Active",cap:7300000},
  {n:"U47588MH2011PTC115344",name:"Westbrooke Electricals India Private Limited",old:"",state:"Maharashtra",inc:"2011-12-02",status:"Active",cap:39700000},
  {n:"U98412WB1992PTC115481",name:"Parvatiya Steels Private Limited",old:"",state:"West Bengal",inc:"1992-04-23",status:"Active",cap:33100000},
  {n:"U38706TN2009PLC115618",name:"Zephyrus Electricals Limited",old:"",state:"Tamil Nadu",inc:"2009-01-01",status:"Strike Off",cap:10300000},
  {n:"U36166RJ1988PTC115755",name:"Jaldhara Infra (India) Private Limited",old:"",state:"Rajasthan",inc:"1988-11-11",status:"Under Liquidation",cap:2500000},
  {n:"U97647KA2016PTC115892",name:"Quillon Healthcare Private Limited",old:"",state:"Karnataka",inc:"2016-05-07",status:"Strike Off",cap:1100000},
  {n:"U42433UP1990PTC116029",name:"Orchidale Foods Private Limited",old:"Devgiri Software Pvt Ltd",state:"Uttar Pradesh",inc:"1990-05-09",status:"Under Liquidation",cap:8400000},
  {n:"U97378DL2011PLC116166",name:"Parvatiya Infra Limited",old:"",state:"Delhi",inc:"2011-07-10",status:"Active",cap:16000000},
  {n:"U52469TN2007PTC116303",name:"Devgiri Chemicals Private Limited",old:"Udayan Chemicals Pvt Ltd",state:"Tamil Nadu",inc:"2007-07-28",status:"Active",cap:24000000},
  {n:"U37930UP2024PTC116440",name:"Orchidale Software Private Limited",old:"",state:"Uttar Pradesh",inc:"2024-11-20",status:"Active",cap:10600000},
  {n:"U69598RJ2010PLC116577",name:"Parvatiya Infra Limited",old:"Lotusfield Packaging Limited",state:"Rajasthan",inc:"2010-09-13",status:"Active",cap:19000000},
  {n:"U11129GJ2002PTC116714",name:"Orchidale Textiles Private Limited",old:"",state:"Gujarat",inc:"2002-12-19",status:"Active",cap:29300000},
  {n:"U47294WB2019PTC116851",name:"Vasundhra Foods India Private Limited",old:"",state:"West Bengal",inc:"2019-02-25",status:"Under Liquidation",cap:38900000},
  {n:"U99924WB1995PTC116988",name:"Devgiri Infra Private Limited",old:"Rangoliya Chemicals Pvt Ltd",state:"West Bengal",inc:"1995-06-04",status:"Active",cap:37500000},
  {n:"U50278KA2022PLC117125",name:"Girnar Chemicals Limited",old:"",state:"Karnataka",inc:"2022-03-01",status:"Active",cap:28000000},
  {n:"U29988TG1989PTC117262",name:"Girnar Healthcare Private Limited",old:"Tarangini Healthcare Pvt Ltd",state:"Telangana",inc:"1989-05-06",status:"Active",cap:43700000},
  {n:"U14443RJ2010PLC117399",name:"Falconry Chemicals Limited",old:"",state:"Rajasthan",inc:"2010-07-10",status:"Active",cap:15500000},
  {n:"U69439KL2013PTC117536",name:"Vasundhra Healthcare Private Limited",old:"",state:"Kerala",inc:"2013-07-28",status:"Under Liquidation",cap:20200000},
  {n:"U98838TN2007PTC117673",name:"Manthan Agro Private Limited",old:"",state:"Tamil Nadu",inc:"2007-02-06",status:"Amalgamated",cap:14400000},
  {n:"U85502WB1985PTC117810",name:"Parvatiya Textiles Private Limited",old:"",state:"West Bengal",inc:"1985-07-04",status:"Active",cap:12200000},
  {n:"U94447TG1988PTC117947",name:"Everline Infra (India) Private Limited",old:"",state:"Telangana",inc:"1988-02-10",status:"Active",cap:46800000},
  {n:"U70670WB2013PTC118084",name:"Quillon Textiles Private Limited",old:"",state:"West Bengal",inc:"2013-08-02",status:"Active",cap:38700000},
  {n:"U62601MH2000PLC118221",name:"Devgiri Textiles India Limited",old:"",state:"Maharashtra",inc:"2000-04-26",status:"Active",cap:26800000},
  {n:"U91605KA2002PTC118358",name:"Devgiri Logistics India Private Limited",old:"",state:"Karnataka",inc:"2002-10-20",status:"Active",cap:4400000},
  {n:"U38150KA2014PTC118495",name:"Harbourly Steels Private Limited",old:"",state:"Karnataka",inc:"2014-12-10",status:"Amalgamated",cap:24800000},
  {n:"U37990DL2004PTC118632",name:"Lotusfield Textiles Private Limited",old:"",state:"Delhi",inc:"2004-11-15",status:"Amalgamated",cap:33600000},
  {n:"U47141KL1986PTC118769",name:"Zephyrus Trading Private Limited",old:"",state:"Kerala",inc:"1986-09-20",status:"Strike Off",cap:44200000},
  {n:"U48159TN2008PTC118906",name:"Westbrooke Steels Private Limited",old:"",state:"Tamil Nadu",inc:"2008-05-25",status:"Under Liquidation",cap:41100000},
  {n:"U26690KA2015PTC119043",name:"Manthan Software India Private Limited",old:"",state:"Karnataka",inc:"2015-06-21",status:"Active",cap:26300000},
  {n:"U71546RJ2001PTC119180",name:"Harbourly Steels Private Limited",old:"",state:"Rajasthan",inc:"2001-03-08",status:"Amalgamated",cap:7800000},
  {n:"U49748UP2014PTC119317",name:"Girnar Steels India Private Limited",old:"Vasundhra Textiles Private Limited",state:"Uttar Pradesh",inc:"2014-08-19",status:"Strike Off",cap:40100000},
  {n:"U92234UP1995PLC119454",name:"Harbourly Healthcare India Limited",old:"",state:"Uttar Pradesh",inc:"1995-07-26",status:"Active",cap:28000000},
  {n:"U48518UP2016PTC119591",name:"Manthan Foods India Private Limited",old:"",state:"Uttar Pradesh",inc:"2016-01-22",status:"Active",cap:700000},
  {n:"U36884MH2011PTC119728",name:"Nilgirica Agro Private Limited",old:"",state:"Maharashtra",inc:"2011-03-10",status:"Under Liquidation",cap:39000000},
  {n:"U55338UP1985PTC119865",name:"Udayan Electricals Private Limited",old:"",state:"Uttar Pradesh",inc:"1985-03-01",status:"Active",cap:27600000},
  {n:"U86183KA1989PTC120002",name:"Falconry Healthcare India Private Limited",old:"",state:"Karnataka",inc:"1989-12-20",status:"Active",cap:8000000},
  {n:"U63994GJ2001PTC120139",name:"Tarangini Chemicals (India) Private Limited",old:"",state:"Gujarat",inc:"2001-07-15",status:"Active",cap:31200000},
  {n:"U41329DL1998PTC120276",name:"Tarangini Electricals Private Limited",old:"",state:"Delhi",inc:"1998-09-05",status:"Active",cap:29300000},
  {n:"U98966KA1996PLC120413",name:"Yashodeep Chemicals Limited",old:"Parvatiya Healthcare Limited",state:"Karnataka",inc:"1996-02-01",status:"Strike Off",cap:35000000},
  {n:"U51131TN2014PTC120550",name:"Devgiri Infra India Private Limited",old:"",state:"Tamil Nadu",inc:"2014-05-09",status:"Under Liquidation",cap:37800000},
  {n:"U34244WB2018PTC120687",name:"Zephyrus Packaging India Private Limited",old:"",state:"West Bengal",inc:"2018-10-07",status:"Active",cap:26800000},
  {n:"U33420WB1989PTC120824",name:"Westbrooke Textiles Private Limited",old:"",state:"West Bengal",inc:"1989-12-26",status:"Active",cap:6200000},
  {n:"U73577KL2009PTC120961",name:"Tarangini Chemicals (India) Private Limited",old:"",state:"Kerala",inc:"2009-04-28",status:"Active",cap:19800000},
  {n:"U42261UP1988PTC121098",name:"Everline Logistics Private Limited",old:"",state:"Uttar Pradesh",inc:"1988-09-18",status:"Strike Off",cap:9300000},
  {n:"U42415TG2017PTC121235",name:"Westbrooke Packaging Private Limited",old:"",state:"Telangana",inc:"2017-05-03",status:"Strike Off",cap:28600000},
  {n:"U69098MH2014PTC121372",name:"Rangoliya Chemicals Private Limited",old:"",state:"Maharashtra",inc:"2014-10-01",status:"Active",cap:19700000},
  {n:"U22407TN1988PTC121509",name:"Devgiri Logistics Private Limited",old:"",state:"Tamil Nadu",inc:"1988-09-04",status:"Strike Off",cap:34900000},
  {n:"U15596KL1997PTC121646",name:"Orchidale Infra Private Limited",old:"",state:"Kerala",inc:"1997-06-08",status:"Active",cap:20300000},
  {n:"U53661WB1995PLC121783",name:"Harbourly Electricals India Limited",old:"",state:"West Bengal",inc:"1995-11-01",status:"Active",cap:3900000},
  {n:"U42897KA2013PTC121920",name:"Falconry Logistics Private Limited",old:"",state:"Karnataka",inc:"2013-08-28",status:"Active",cap:24200000},
  {n:"U70324KL1998PTC122057",name:"Manthan Infra Private Limited",old:"Quillon Trading Pvt Ltd",state:"Kerala",inc:"1998-12-12",status:"Active",cap:27200000},
  {n:"U86838GJ2023PLC122194",name:"Kaveriya Foods Limited",old:"",state:"Gujarat",inc:"2023-11-07",status:"Under Liquidation",cap:14600000},
  {n:"U97758MH2006PTC122331",name:"Devgiri Chemicals Private Limited",old:"",state:"Maharashtra",inc:"2006-09-27",status:"Amalgamated",cap:34400000},
  {n:"U89543RJ2020PTC122468",name:"Nilgirica Electricals Private Limited",old:"Nilgirica Foods Private Limited",state:"Rajasthan",inc:"2020-08-13",status:"Active",cap:42900000},
  {n:"U58154GJ2000PTC122605",name:"Lotusfield Electricals Private Limited",old:"",state:"Gujarat",inc:"2000-09-27",status:"Under Liquidation",cap:6900000},
  {n:"U37376DL1997PTC122742",name:"Parvatiya Healthcare Private Limited",old:"",state:"Delhi",inc:"1997-11-28",status:"Under Liquidation",cap:17200000},
  {n:"U82332DL2012PLC122879",name:"Yashodeep Infra India Limited",old:"",state:"Delhi",inc:"2012-01-23",status:"Active",cap:1600000},
  {n:"U51297DL1992PTC123016",name:"Manthan Software India Private Limited",old:"",state:"Delhi",inc:"1992-05-17",status:"Active",cap:38600000},
  {n:"U58233WB1995PTC123153",name:"Yashodeep Agro India Private Limited",old:"Rangoliya Packaging Private Limited",state:"West Bengal",inc:"1995-08-23",status:"Strike Off",cap:23900000},
  {n:"U79644KL2024PLC123290",name:"Tarangini Foods Limited",old:"",state:"Kerala",inc:"2024-11-15",status:"Strike Off",cap:48700000},
  {n:"U63509RJ2008PTC123427",name:"Aarohan Infra India Private Limited",old:"",state:"Rajasthan",inc:"2008-06-17",status:"Strike Off",cap:30000000},
  {n:"U66670GJ2020PTC123564",name:"Jaldhara Infra India Private Limited",old:"",state:"Gujarat",inc:"2020-06-02",status:"Strike Off",cap:3400000},
  {n:"U37212GJ2018PTC123701",name:"Vasundhra Infra (India) Private Limited",old:"",state:"Gujarat",inc:"2018-06-27",status:"Strike Off",cap:15900000},
  {n:"U61216RJ2020PTC123838",name:"Udayan Packaging Private Limited",old:"",state:"Rajasthan",inc:"2020-10-27",status:"Active",cap:6800000},
  {n:"U33306WB1994PTC123975",name:"Jaldhara Foods India Private Limited",old:"",state:"West Bengal",inc:"1994-06-07",status:"Amalgamated",cap:26300000},
  {n:"U26090DL2003PTC124112",name:"Aarohan Foods Private Limited",old:"",state:"Delhi",inc:"2003-08-10",status:"Under Liquidation",cap:5000000},
  {n:"U33442TG2006PLC124249",name:"Falconry Steels Limited",old:"",state:"Telangana",inc:"2006-05-24",status:"Strike Off",cap:36500000},
  {n:"U94287MH2006PTC124386",name:"Orchidale Agro Private Limited",old:"",state:"Maharashtra",inc:"2006-12-07",status:"Under Liquidation",cap:2700000},
  {n:"U29338KA2014PTC124523",name:"Zephyrus Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2014-09-15",status:"Active",cap:36000000},
  {n:"U62177TG1996PTC124660",name:"Aarohan Agro Private Limited",old:"",state:"Telangana",inc:"1996-08-06",status:"Amalgamated",cap:9400000},
  {n:"U38073MH1994PTC124797",name:"Lotusfield Software Private Limited",old:"",state:"Maharashtra",inc:"1994-09-20",status:"Active",cap:3000000},
  {n:"U32504WB1995PTC124934",name:"Parvatiya Infra Private Limited",old:"",state:"West Bengal",inc:"1995-08-24",status:"Strike Off",cap:38700000},
  {n:"U84883GJ2013PLC125071",name:"Aarohan Agro Limited",old:"",state:"Gujarat",inc:"2013-06-10",status:"Strike Off",cap:21400000},
  {n:"U10324KL2021PTC125208",name:"Vasundhra Software Private Limited",old:"",state:"Kerala",inc:"2021-10-14",status:"Amalgamated",cap:6000000},
  {n:"U95995MH2011PTC125345",name:"Lotusfield Textiles India Private Limited",old:"",state:"Maharashtra",inc:"2011-02-11",status:"Under Liquidation",cap:49200000},
  {n:"U57268TN2013PTC125482",name:"Nilgirica Infra Private Limited",old:"",state:"Tamil Nadu",inc:"2013-02-18",status:"Active",cap:30000000},
  {n:"U87127GJ2011PTC125619",name:"Indrayani Trading Private Limited",old:"",state:"Gujarat",inc:"2011-03-25",status:"Under Liquidation",cap:25400000},
  {n:"U36240MH2012PTC125756",name:"Manthan Logistics Private Limited",old:"",state:"Maharashtra",inc:"2012-01-07",status:"Amalgamated",cap:12900000},
  {n:"U48034WB2011PTC125893",name:"Harbourly Chemicals India Private Limited",old:"",state:"West Bengal",inc:"2011-10-10",status:"Active",cap:29400000},
  {n:"U18346GJ2013PTC126030",name:"Nilgirica Agro India Private Limited",old:"Jaldhara Healthcare Private Limited",state:"Gujarat",inc:"2013-03-07",status:"Amalgamated",cap:34600000},
  {n:"U66016DL1992PTC126167",name:"Tarangini Textiles Private Limited",old:"",state:"Delhi",inc:"1992-09-01",status:"Active",cap:19800000},
  {n:"U84112MH2011PTC126304",name:"Everline Software India Private Limited",old:"",state:"Maharashtra",inc:"2011-11-04",status:"Active",cap:12600000},
  {n:"U26831RJ2022PTC126441",name:"Bluepeak Software India Private Limited",old:"",state:"Rajasthan",inc:"2022-04-19",status:"Strike Off",cap:3400000},
  {n:"U90022DL2017PTC126578",name:"Lotusfield Healthcare Private Limited",old:"",state:"Delhi",inc:"2017-12-07",status:"Strike Off",cap:39200000},
  {n:"U20269DL1985PTC126715",name:"Yashodeep Agro Private Limited",old:"",state:"Delhi",inc:"1985-12-15",status:"Active",cap:46700000},
  {n:"U26088TG2021PTC126852",name:"Bluepeak Healthcare Private Limited",old:"Everline Steels Private Limited",state:"Telangana",inc:"2021-01-07",status:"Active",cap:15800000},
  {n:"U80135RJ2020PTC126989",name:"Sahyadriya Trading Private Limited",old:"",state:"Rajasthan",inc:"2020-09-17",status:"Amalgamated",cap:17800000},
  {n:"U23730KA2011PTC127126",name:"Devgiri Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2011-02-04",status:"Strike Off",cap:13900000},
  {n:"U99784MH2000PTC127263",name:"Yashodeep Chemicals India Private Limited",old:"",state:"Maharashtra",inc:"2000-01-25",status:"Under Liquidation",cap:33600000},
  {n:"U62781DL1993PTC127400",name:"Rangoliya Logistics Private Limited",old:"",state:"Delhi",inc:"1993-10-02",status:"Active",cap:37400000},
  {n:"U88242GJ1997PTC127537",name:"Yashodeep Packaging Private Limited",old:"",state:"Gujarat",inc:"1997-10-19",status:"Active",cap:22800000},
  {n:"U50539TG2009PTC127674",name:"Rangoliya Healthcare India Private Limited",old:"",state:"Telangana",inc:"2009-04-20",status:"Under Liquidation",cap:4500000},
  {n:"U96072WB1993PTC127811",name:"Westbrooke Infra Private Limited",old:"",state:"West Bengal",inc:"1993-05-13",status:"Active",cap:45000000},
  {n:"U24017WB2005PTC127948",name:"Jaldhara Trading Private Limited",old:"Indrayani Healthcare Private Limited",state:"West Bengal",inc:"2005-06-16",status:"Active",cap:33700000},
  {n:"U24501GJ2001PTC128085",name:"Parvatiya Foods India Private Limited",old:"",state:"Gujarat",inc:"2001-11-26",status:"Active",cap:40500000},
  {n:"U49277UP1986PTC128222",name:"Sahyadriya Infra India Private Limited",old:"",state:"Uttar Pradesh",inc:"1986-07-23",status:"Active",cap:19700000},
  {n:"U90388TN1995PTC128359",name:"Indrayani Agro Private Limited",old:"",state:"Tamil Nadu",inc:"1995-07-19",status:"Active",cap:38600000},
  {n:"U97771WB2000PTC128496",name:"Bluepeak Trading Private Limited",old:"",state:"West Bengal",inc:"2000-01-10",status:"Under Liquidation",cap:12200000},
  {n:"U15982MH2003PTC128633",name:"Devgiri Trading Private Limited",old:"",state:"Maharashtra",inc:"2003-04-15",status:"Under Liquidation",cap:21200000},
  {n:"U23979UP2017PTC128770",name:"Indrayani Healthcare India Private Limited",old:"",state:"Uttar Pradesh",inc:"2017-03-11",status:"Amalgamated",cap:27200000},
  {n:"U69587KA1997PTC128907",name:"Girnar Chemicals India Private Limited",old:"",state:"Karnataka",inc:"1997-12-15",status:"Active",cap:37700000},
  {n:"U97471DL1989PTC129044",name:"Kaveriya Packaging India Private Limited",old:"",state:"Delhi",inc:"1989-02-20",status:"Under Liquidation",cap:26200000},
  {n:"U93599UP2012PTC129181",name:"Orchidale Electricals Private Limited",old:"",state:"Uttar Pradesh",inc:"2012-04-19",status:"Strike Off",cap:19500000},
  {n:"U19826UP2022PTC129318",name:"Aarohan Logistics Private Limited",old:"Westbrooke Healthcare Private Limited",state:"Uttar Pradesh",inc:"2022-07-18",status:"Amalgamated",cap:200000},
  {n:"U17727GJ1991PTC129455",name:"Indrayani Textiles Private Limited",old:"",state:"Gujarat",inc:"1991-04-12",status:"Active",cap:7400000},
  {n:"U50182KA1985PTC129592",name:"Kaveriya Trading Private Limited",old:"",state:"Karnataka",inc:"1985-04-04",status:"Strike Off",cap:14300000},
  {n:"U73435TN2002PTC129729",name:"Bluepeak Foods Private Limited",old:"",state:"Tamil Nadu",inc:"2002-03-11",status:"Active",cap:27400000},
  {n:"U60537GJ1991PTC129866",name:"Sahyadriya Packaging India Private Limited",old:"",state:"Gujarat",inc:"1991-01-04",status:"Strike Off",cap:37500000},
  {n:"U35784DL2016PTC130003",name:"Quillon Agro Private Limited",old:"",state:"Delhi",inc:"2016-06-15",status:"Under Liquidation",cap:20600000},
  {n:"U94503KA2024PTC130140",name:"Zephyrus Healthcare Private Limited",old:"",state:"Karnataka",inc:"2024-12-16",status:"Active",cap:41000000},
  {n:"U56060KL2000PTC130277",name:"Manthan Textiles India Private Limited",old:"",state:"Kerala",inc:"2000-01-02",status:"Amalgamated",cap:21100000},
  {n:"U32060KA1993PTC130414",name:"Parvatiya Trading Private Limited",old:"",state:"Karnataka",inc:"1993-05-17",status:"Strike Off",cap:4000000},
  {n:"U11134TN2000PTC130551",name:"Westbrooke Textiles Private Limited",old:"Quillon Packaging Pvt Ltd",state:"Tamil Nadu",inc:"2000-05-18",status:"Active",cap:21100000},
  {n:"U26723RJ1993PLC130688",name:"Indrayani Chemicals India Limited",old:"",state:"Rajasthan",inc:"1993-03-06",status:"Amalgamated",cap:29800000},
  {n:"U29132KA2018PTC130825",name:"Vasundhra Electricals India Private Limited",old:"",state:"Karnataka",inc:"2018-02-28",status:"Active",cap:48600000},
  {n:"U13967KL2020PTC130962",name:"Indrayani Electricals India Private Limited",old:"",state:"Kerala",inc:"2020-11-17",status:"Active",cap:13100000},
  {n:"U71977RJ1991PTC131099",name:"Indrayani Trading Private Limited",old:"",state:"Rajasthan",inc:"1991-03-12",status:"Under Liquidation",cap:15300000},
  {n:"U42179MH2013PTC131236",name:"Sahyadriya Steels Private Limited",old:"",state:"Maharashtra",inc:"2013-06-08",status:"Strike Off",cap:43800000},
  {n:"U59778KL1992PTC131373",name:"Udayan Chemicals Private Limited",old:"",state:"Kerala",inc:"1992-05-24",status:"Amalgamated",cap:49900000},
  {n:"U59293TG2008PTC131510",name:"Quillon Steels India Private Limited",old:"",state:"Telangana",inc:"2008-09-07",status:"Active",cap:29300000},
  {n:"U92931MH1996PTC131647",name:"Vasundhra Packaging Private Limited",old:"",state:"Maharashtra",inc:"1996-02-17",status:"Active",cap:18900000},
  {n:"U87799RJ2020PLC131784",name:"Girnar Steels Limited",old:"",state:"Rajasthan",inc:"2020-12-11",status:"Strike Off",cap:4900000},
  {n:"U27176KA1989PTC131921",name:"Girnar Textiles India Private Limited",old:"",state:"Karnataka",inc:"1989-08-20",status:"Active",cap:39300000},
  {n:"U68183UP1994PTC132058",name:"Jaldhara Healthcare Private Limited",old:"Indrayani Trading Pvt Ltd",state:"Uttar Pradesh",inc:"1994-07-07",status:"Active",cap:35600000},
  {n:"U16838UP1988PTC132195",name:"Quillon Infra Private Limited",old:"",state:"Uttar Pradesh",inc:"1988-12-17",status:"Amalgamated",cap:8300000},
  {n:"U15437KA2015PLC132332",name:"Everline Steels Limited",old:"",state:"Karnataka",inc:"2015-03-21",status:"Under Liquidation",cap:2900000},
  {n:"U70026RJ2018PTC132469",name:"Manthan Trading India Private Limited",old:"",state:"Rajasthan",inc:"2018-03-18",status:"Active",cap:28900000},
  {n:"U30342KA2021PTC132606",name:"Harbourly Chemicals India Private Limited",old:"Jaldhara Software Private Limited",state:"Karnataka",inc:"2021-04-08",status:"Active",cap:32400000},
  {n:"U21607TG1997PTC132743",name:"Parvatiya Packaging Private Limited",old:"",state:"Telangana",inc:"1997-10-23",status:"Under Liquidation",cap:47700000},
  {n:"U14877WB2011PTC132880",name:"Everline Electricals India Private Limited",old:"",state:"West Bengal",inc:"2011-02-05",status:"Amalgamated",cap:27500000},
  {n:"U11172GJ2007PLC133017",name:"Jaldhara Packaging India Limited",old:"",state:"Gujarat",inc:"2007-01-27",status:"Active",cap:3100000},
  {n:"U93600GJ1999PTC133154",name:"Devgiri Textiles Private Limited",old:"",state:"Gujarat",inc:"1999-04-25",status:"Amalgamated",cap:25500000},
  {n:"U24354DL2019PTC133291",name:"Vasundhra Chemicals Private Limited",old:"",state:"Delhi",inc:"2019-01-15",status:"Active",cap:41000000},
  {n:"U15661DL1994PTC133428",name:"Orchidale Infra Private Limited",old:"",state:"Delhi",inc:"1994-06-17",status:"Strike Off",cap:5300000},
  {n:"U27749GJ2000PTC133565",name:"Aarohan Software Private Limited",old:"Udayan Agro Private Limited",state:"Gujarat",inc:"2000-11-13",status:"Strike Off",cap:10900000},
  {n:"U48354KA2018PTC133702",name:"Lotusfield Packaging Private Limited",old:"",state:"Karnataka",inc:"2018-04-01",status:"Active",cap:6200000},
  {n:"U51717DL2009PTC133839",name:"Jaldhara Agro India Private Limited",old:"",state:"Delhi",inc:"2009-05-10",status:"Active",cap:29400000},
  {n:"U86918MH2013PTC133976",name:"Jaldhara Agro Private Limited",old:"",state:"Maharashtra",inc:"2013-05-11",status:"Under Liquidation",cap:27500000},
  {n:"U17533GJ2012PLC134113",name:"Yashodeep Packaging Limited",old:"",state:"Gujarat",inc:"2012-09-25",status:"Active",cap:12800000},
  {n:"U94425RJ1996PTC134250",name:"Jaldhara Infra Private Limited",old:"",state:"Rajasthan",inc:"1996-02-07",status:"Under Liquidation",cap:24700000},
  {n:"U27588WB2018PTC134387",name:"Kaveriya Chemicals Private Limited",old:"",state:"West Bengal",inc:"2018-09-04",status:"Active",cap:8900000},
  {n:"U25695RJ1996PTC134524",name:"Manthan Healthcare Private Limited",old:"",state:"Rajasthan",inc:"1996-12-19",status:"Active",cap:7400000},
  {n:"U32248DL2004PLC134661",name:"Devgiri Trading Limited",old:"",state:"Delhi",inc:"2004-06-24",status:"Active",cap:24100000},
  {n:"U38652MH2013PTC134798",name:"Parvatiya Textiles India Private Limited",old:"",state:"Maharashtra",inc:"2013-10-26",status:"Strike Off",cap:200000},
  {n:"U77445KL2011PTC134935",name:"Parvatiya Trading Private Limited",old:"",state:"Kerala",inc:"2011-10-19",status:"Amalgamated",cap:24300000},
  {n:"U87942KA2007PLC135072",name:"Harbourly Textiles India Limited",old:"",state:"Karnataka",inc:"2007-05-12",status:"Active",cap:5300000},
  {n:"U12898WB2018PTC135209",name:"Girnar Agro India Private Limited",old:"",state:"West Bengal",inc:"2018-09-02",status:"Active",cap:34100000},
  {n:"U35128RJ1992PTC135346",name:"Jaldhara Infra Private Limited",old:"",state:"Rajasthan",inc:"1992-11-05",status:"Active",cap:35400000},
  {n:"U67246MH2007PTC135483",name:"Aarohan Agro Private Limited",old:"",state:"Maharashtra",inc:"2007-06-20",status:"Active",cap:13900000},
  {n:"U70639DL1991PTC135620",name:"Kaveriya Chemicals India Private Limited",old:"",state:"Delhi",inc:"1991-06-21",status:"Under Liquidation",cap:19800000},
  {n:"U90039GJ1989PTC135757",name:"Kaveriya Software Private Limited",old:"",state:"Gujarat",inc:"1989-03-18",status:"Amalgamated",cap:23100000},
  {n:"U17167UP2001PTC135894",name:"Tarangini Packaging Private Limited",old:"",state:"Uttar Pradesh",inc:"2001-10-25",status:"Amalgamated",cap:1400000},
  {n:"U58578KA1989PTC136031",name:"Devgiri Software Private Limited",old:"",state:"Karnataka",inc:"1989-09-02",status:"Under Liquidation",cap:39300000},
  {n:"U13933MH1991PLC136168",name:"Harbourly Logistics Limited",old:"",state:"Maharashtra",inc:"1991-06-14",status:"Amalgamated",cap:2800000},
  {n:"U27117GJ2000PLC136305",name:"Everline Packaging India Limited",old:"",state:"Gujarat",inc:"2000-06-09",status:"Active",cap:48600000},
  {n:"U64181TN2000PTC136442",name:"Orchidale Agro Private Limited",old:"",state:"Tamil Nadu",inc:"2000-10-01",status:"Strike Off",cap:21100000},
  {n:"U98761KA1993PTC136579",name:"Rangoliya Logistics Private Limited",old:"",state:"Karnataka",inc:"1993-01-09",status:"Under Liquidation",cap:17000000},
  {n:"U20733UP1987PTC136716",name:"Quillon Agro Private Limited",old:"",state:"Uttar Pradesh",inc:"1987-07-21",status:"Under Liquidation",cap:12500000},
  {n:"U83523UP2008PTC136853",name:"Devgiri Agro Private Limited",old:"",state:"Uttar Pradesh",inc:"2008-05-25",status:"Active",cap:1500000},
  {n:"U36867UP2001PLC136990",name:"Udayan Healthcare Limited",old:"",state:"Uttar Pradesh",inc:"2001-07-06",status:"Active",cap:4000000},
  {n:"U30482KA1988PTC137127",name:"Zephyrus Software Private Limited",old:"",state:"Karnataka",inc:"1988-02-06",status:"Amalgamated",cap:3300000},
  {n:"U90804TG1989PTC137264",name:"Everline Chemicals Private Limited",old:"",state:"Telangana",inc:"1989-06-14",status:"Active",cap:200000},
  {n:"U96628UP2019PTC137401",name:"Quillon Steels India Private Limited",old:"",state:"Uttar Pradesh",inc:"2019-09-20",status:"Under Liquidation",cap:5100000},
  {n:"U96459MH2012PTC137538",name:"Zephyrus Infra Private Limited",old:"",state:"Maharashtra",inc:"2012-01-10",status:"Active",cap:1600000},
  {n:"U10105KL2018PLC137675",name:"Manthan Logistics Limited",old:"",state:"Kerala",inc:"2018-02-17",status:"Amalgamated",cap:30300000},
  {n:"U80695UP2020PTC137812",name:"Quillon Chemicals Private Limited",old:"Tarangini Software Pvt Ltd",state:"Uttar Pradesh",inc:"2020-11-03",status:"Active",cap:400000},
  {n:"U37497DL2000PTC137949",name:"Lotusfield Chemicals India Private Limited",old:"Parvatiya Packaging Private Limited",state:"Delhi",inc:"2000-12-06",status:"Under Liquidation",cap:15200000},
  {n:"U73134KA1985PLC138086",name:"Indrayani Logistics Limited",old:"",state:"Karnataka",inc:"1985-01-20",status:"Under Liquidation",cap:18700000},
  {n:"U68150GJ2015PTC138223",name:"Aarohan Electricals India Private Limited",old:"",state:"Gujarat",inc:"2015-09-05",status:"Active",cap:15000000},
  {n:"U86163MH2022PTC138360",name:"Falconry Packaging Private Limited",old:"",state:"Maharashtra",inc:"2022-03-27",status:"Active",cap:36900000},
  {n:"U18229DL2008PLC138497",name:"Lotusfield Trading India Limited",old:"",state:"Delhi",inc:"2008-03-12",status:"Active",cap:300000},
  {n:"U25734RJ2017PTC138634",name:"Kaveriya Textiles Private Limited",old:"",state:"Rajasthan",inc:"2017-02-19",status:"Active",cap:10100000},
  {n:"U53453DL2009PTC138771",name:"Lotusfield Logistics India Private Limited",old:"",state:"Delhi",inc:"2009-10-17",status:"Amalgamated",cap:31800000},
  {n:"U71451TN2007PTC138908",name:"Vasundhra Steels Private Limited",old:"",state:"Tamil Nadu",inc:"2007-01-12",status:"Active",cap:28200000},
  {n:"U17836GJ2005PTC139045",name:"Harbourly Software Private Limited",old:"",state:"Gujarat",inc:"2005-01-11",status:"Active",cap:31800000},
  {n:"U53223KL1998PTC139182",name:"Girnar Software Private Limited",old:"",state:"Kerala",inc:"1998-12-23",status:"Strike Off",cap:11500000},
  {n:"U63063RJ2001PTC139319",name:"Tarangini Software Private Limited",old:"",state:"Rajasthan",inc:"2001-11-25",status:"Strike Off",cap:12300000},
  {n:"U56965RJ2019PTC139456",name:"Bluepeak Textiles Private Limited",old:"Udayan Textiles Private Limited",state:"Rajasthan",inc:"2019-11-04",status:"Active",cap:36100000},
  {n:"U54287WB1991PTC139593",name:"Indrayani Electricals Private Limited",old:"",state:"West Bengal",inc:"1991-08-01",status:"Active",cap:23400000},
  {n:"U23400KL1986PTC139730",name:"Westbrooke Packaging Private Limited",old:"",state:"Kerala",inc:"1986-10-27",status:"Active",cap:24600000},
  {n:"U58638TG1987PTC139867",name:"Sahyadriya Foods Private Limited",old:"Kaveriya Chemicals Private Limited",state:"Telangana",inc:"1987-03-08",status:"Strike Off",cap:33500000},
  {n:"U49872DL1994PTC140004",name:"Falconry Logistics India Private Limited",old:"Girnar Chemicals Private Limited",state:"Delhi",inc:"1994-06-28",status:"Active",cap:43500000},
  {n:"U21066DL2008PTC140141",name:"Bluepeak Steels India Private Limited",old:"",state:"Delhi",inc:"2008-07-17",status:"Under Liquidation",cap:48300000},
  {n:"U42886WB2002PTC140278",name:"Chandika Packaging India Private Limited",old:"",state:"West Bengal",inc:"2002-11-19",status:"Under Liquidation",cap:48700000},
  {n:"U59791RJ2022PTC140415",name:"Parvatiya Software Private Limited",old:"",state:"Rajasthan",inc:"2022-06-09",status:"Active",cap:36000000},
  {n:"U54469UP2010PTC140552",name:"Manthan Electricals India Private Limited",old:"",state:"Uttar Pradesh",inc:"2010-11-24",status:"Under Liquidation",cap:41200000},
  {n:"U85016WB1997PTC140689",name:"Devgiri Packaging Private Limited",old:"",state:"West Bengal",inc:"1997-10-02",status:"Strike Off",cap:15000000},
  {n:"U20628UP2023PTC140826",name:"Quillon Electricals Private Limited",old:"",state:"Uttar Pradesh",inc:"2023-01-08",status:"Under Liquidation",cap:10400000},
  {n:"U81354KA2004PTC140963",name:"Lotusfield Packaging Private Limited",old:"",state:"Karnataka",inc:"2004-06-25",status:"Amalgamated",cap:44000000},
  {n:"U30258TG2003PTC141100",name:"Girnar Foods India Private Limited",old:"",state:"Telangana",inc:"2003-08-17",status:"Active",cap:28700000},
  {n:"U18004TN2023PTC141237",name:"Girnar Infra Private Limited",old:"",state:"Tamil Nadu",inc:"2023-04-02",status:"Under Liquidation",cap:14400000},
  {n:"U92869KA2004PTC141374",name:"Everline Steels India Private Limited",old:"",state:"Karnataka",inc:"2004-03-24",status:"Active",cap:24400000},
  {n:"U27698TG2006PTC141511",name:"Chandika Agro Private Limited",old:"Everline Trading Pvt Ltd",state:"Telangana",inc:"2006-07-26",status:"Under Liquidation",cap:6500000},
  {n:"U88284RJ2019PTC141648",name:"Quillon Chemicals Private Limited",old:"",state:"Rajasthan",inc:"2019-04-13",status:"Under Liquidation",cap:23300000},
  {n:"U43669UP1991PTC141785",name:"Everline Chemicals Private Limited",old:"",state:"Uttar Pradesh",inc:"1991-01-23",status:"Amalgamated",cap:40600000},
  {n:"U17190UP2011PTC141922",name:"Orchidale Infra India Private Limited",old:"",state:"Uttar Pradesh",inc:"2011-04-20",status:"Active",cap:18600000},
  {n:"U85430KL1987PTC142059",name:"Indrayani Healthcare Private Limited",old:"Quillon Textiles Private Limited",state:"Kerala",inc:"1987-12-19",status:"Amalgamated",cap:3000000},
  {n:"U49853GJ1988PTC142196",name:"Bluepeak Packaging India Private Limited",old:"Rangoliya Steels Private Limited",state:"Gujarat",inc:"1988-05-17",status:"Active",cap:24000000},
  {n:"U66525TN1999PTC142333",name:"Jaldhara Textiles Private Limited",old:"",state:"Tamil Nadu",inc:"1999-02-20",status:"Active",cap:46100000},
  {n:"U60724RJ2023PTC142470",name:"Kaveriya Logistics Private Limited",old:"Manthan Infra Private Limited",state:"Rajasthan",inc:"2023-05-23",status:"Amalgamated",cap:40700000},
  {n:"U23387TN1996PLC142607",name:"Falconry Trading Limited",old:"",state:"Tamil Nadu",inc:"1996-01-15",status:"Active",cap:1900000},
  {n:"U91028WB2016PTC142744",name:"Tarangini Textiles Private Limited",old:"",state:"West Bengal",inc:"2016-01-27",status:"Active",cap:19000000},
  {n:"U44194RJ1995PTC142881",name:"Jaldhara Healthcare Private Limited",old:"",state:"Rajasthan",inc:"1995-11-25",status:"Active",cap:18000000},
  {n:"U99803WB2021PTC143018",name:"Quillon Software Private Limited",old:"",state:"West Bengal",inc:"2021-03-14",status:"Active",cap:24100000},
  {n:"U33701WB2020PTC143155",name:"Udayan Electricals Private Limited",old:"",state:"West Bengal",inc:"2020-09-18",status:"Active",cap:24400000},
  {n:"U54976MH1996PTC143292",name:"Quillon Packaging Private Limited",old:"",state:"Maharashtra",inc:"1996-01-27",status:"Active",cap:29100000},
  {n:"U19835RJ2017PTC143429",name:"Indrayani Agro India Private Limited",old:"",state:"Rajasthan",inc:"2017-02-18",status:"Amalgamated",cap:6900000},
  {n:"U33615TN2016PTC143566",name:"Zephyrus Foods Private Limited",old:"",state:"Tamil Nadu",inc:"2016-01-07",status:"Active",cap:43700000},
  {n:"U61927WB1987PTC143703",name:"Sahyadriya Foods Private Limited",old:"",state:"West Bengal",inc:"1987-06-18",status:"Strike Off",cap:2500000},
  {n:"U83575UP2009PTC143840",name:"Kaveriya Chemicals Private Limited",old:"",state:"Uttar Pradesh",inc:"2009-12-08",status:"Active",cap:14500000},
  {n:"U52047DL1997PTC143977",name:"Manthan Chemicals Private Limited",old:"",state:"Delhi",inc:"1997-07-25",status:"Active",cap:18600000},
  {n:"U59649WB2003PTC144114",name:"Tarangini Healthcare Private Limited",old:"",state:"West Bengal",inc:"2003-02-17",status:"Strike Off",cap:42900000},
  {n:"U72894GJ2012PTC144251",name:"Devgiri Trading India Private Limited",old:"",state:"Gujarat",inc:"2012-09-21",status:"Strike Off",cap:21000000},
  {n:"U90728UP2015PTC144388",name:"Tarangini Packaging Private Limited",old:"",state:"Uttar Pradesh",inc:"2015-10-08",status:"Active",cap:10700000},
  {n:"U32625GJ1999PTC144525",name:"Rangoliya Textiles Private Limited",old:"",state:"Gujarat",inc:"1999-06-10",status:"Strike Off",cap:37400000},
  {n:"U48920KL2017PTC144662",name:"Jaldhara Textiles Private Limited",old:"",state:"Kerala",inc:"2017-10-25",status:"Active",cap:2300000},
  {n:"U57465KA2014PTC144799",name:"Lotusfield Chemicals Private Limited",old:"",state:"Karnataka",inc:"2014-04-21",status:"Active",cap:40500000},
  {n:"U30110DL2009PTC144936",name:"Zephyrus Steels Private Limited",old:"",state:"Delhi",inc:"2009-04-23",status:"Active",cap:13800000},
  {n:"U96644TG2011PLC145073",name:"Girnar Trading Limited",old:"Indrayani Steels Limited",state:"Telangana",inc:"2011-12-14",status:"Active",cap:800000},
  {n:"U78609RJ2019PTC145210",name:"Harbourly Electricals Private Limited",old:"",state:"Rajasthan",inc:"2019-09-22",status:"Active",cap:15100000},
  {n:"U23343WB1989PTC145347",name:"Orchidale Software Private Limited",old:"",state:"West Bengal",inc:"1989-05-24",status:"Under Liquidation",cap:12500000},
  {n:"U72470TG1995PTC145484",name:"Aarohan Electricals India Private Limited",old:"",state:"Telangana",inc:"1995-06-02",status:"Amalgamated",cap:34100000},
  {n:"U46621GJ2024PTC145621",name:"Lotusfield Packaging India Private Limited",old:"Jaldhara Textiles Private Limited",state:"Gujarat",inc:"2024-06-18",status:"Active",cap:21600000},
  {n:"U18067UP2010PTC145758",name:"Quillon Steels Private Limited",old:"",state:"Uttar Pradesh",inc:"2010-09-25",status:"Active",cap:38300000},
  {n:"U69669GJ2023PTC145895",name:"Westbrooke Packaging Private Limited",old:"",state:"Gujarat",inc:"2023-04-07",status:"Active",cap:12400000},
  {n:"U64897UP1993PTC146032",name:"Vasundhra Logistics India Private Limited",old:"",state:"Uttar Pradesh",inc:"1993-02-09",status:"Strike Off",cap:7100000},
  {n:"U37637KL1990PTC146169",name:"Orchidale Packaging Private Limited",old:"",state:"Kerala",inc:"1990-06-16",status:"Under Liquidation",cap:47300000},
  {n:"U84345TG1997PLC146306",name:"Girnar Trading India Limited",old:"",state:"Telangana",inc:"1997-03-24",status:"Active",cap:11800000},
  {n:"U77062UP1999PTC146443",name:"Vasundhra Infra Private Limited",old:"",state:"Uttar Pradesh",inc:"1999-02-03",status:"Active",cap:24600000},
  {n:"U27372DL2018PTC146580",name:"Rangoliya Healthcare Private Limited",old:"",state:"Delhi",inc:"2018-12-10",status:"Under Liquidation",cap:28600000},
  {n:"U26741RJ2019PTC146717",name:"Girnar Packaging India Private Limited",old:"",state:"Rajasthan",inc:"2019-11-08",status:"Amalgamated",cap:33700000},
  {n:"U43122DL1989PTC146854",name:"Everline Agro India Private Limited",old:"",state:"Delhi",inc:"1989-01-07",status:"Active",cap:44200000},
  {n:"U66355MH2003PTC146991",name:"Zephyrus Trading India Private Limited",old:"Devgiri Electricals Private Limited",state:"Maharashtra",inc:"2003-05-18",status:"Under Liquidation",cap:31500000},
  {n:"U10886GJ2013PTC147128",name:"Kaveriya Chemicals India Private Limited",old:"",state:"Gujarat",inc:"2013-01-03",status:"Active",cap:41100000},
  {n:"U18082TG1996PTC147265",name:"Harbourly Logistics Private Limited",old:"",state:"Telangana",inc:"1996-07-16",status:"Active",cap:39800000},
  {n:"U62560GJ2000PTC147402",name:"Parvatiya Healthcare Private Limited",old:"",state:"Gujarat",inc:"2000-07-21",status:"Strike Off",cap:26700000},
  {n:"U64626RJ1994PTC147539",name:"Manthan Electricals Private Limited",old:"",state:"Rajasthan",inc:"1994-12-20",status:"Active",cap:21900000},
  {n:"U77309DL1993PLC147676",name:"Tarangini Chemicals Limited",old:"",state:"Delhi",inc:"1993-12-01",status:"Active",cap:6800000},
  {n:"U10578RJ2006PTC147813",name:"Manthan Logistics Private Limited",old:"",state:"Rajasthan",inc:"2006-11-19",status:"Active",cap:14600000},
  {n:"U80127TN2004PTC147950",name:"Indrayani Software Private Limited",old:"",state:"Tamil Nadu",inc:"2004-10-17",status:"Active",cap:2500000},
  {n:"U42962DL1987PTC148087",name:"Harbourly Chemicals Private Limited",old:"",state:"Delhi",inc:"1987-11-16",status:"Active",cap:300000},
  {n:"U93335MH1997PTC148224",name:"Yashodeep Steels Private Limited",old:"",state:"Maharashtra",inc:"1997-07-16",status:"Strike Off",cap:800000},
  {n:"U35214WB2011PLC148361",name:"Udayan Chemicals India Limited",old:"",state:"West Bengal",inc:"2011-08-07",status:"Active",cap:36500000},
  {n:"U84331KA1987PTC148498",name:"Nilgirica Foods Private Limited",old:"",state:"Karnataka",inc:"1987-09-06",status:"Strike Off",cap:40900000},
  {n:"U28442KL2011PTC148635",name:"Falconry Logistics India Private Limited",old:"",state:"Kerala",inc:"2011-11-22",status:"Active",cap:29900000},
  {n:"U77904TG2017PTC148772",name:"Sahyadriya Healthcare Private Limited",old:"",state:"Telangana",inc:"2017-06-06",status:"Active",cap:23300000},
  {n:"U93119GJ2020PTC148909",name:"Zephyrus Healthcare India Private Limited",old:"",state:"Gujarat",inc:"2020-08-04",status:"Active",cap:11400000},
  {n:"U99851RJ1985PTC149046",name:"Parvatiya Electricals Private Limited",old:"",state:"Rajasthan",inc:"1985-11-16",status:"Under Liquidation",cap:35700000},
  {n:"U68826DL1998PTC149183",name:"Chandika Trading Private Limited",old:"",state:"Delhi",inc:"1998-02-07",status:"Active",cap:21100000},
  {n:"U29561TG2021PTC149320",name:"Everline Software India Private Limited",old:"",state:"Telangana",inc:"2021-01-15",status:"Under Liquidation",cap:40500000},
  {n:"U34473GJ1999PLC149457",name:"Sahyadriya Foods India Limited",old:"",state:"Gujarat",inc:"1999-03-23",status:"Active",cap:41800000},
  {n:"U42714GJ2022PTC149594",name:"Westbrooke Textiles India Private Limited",old:"",state:"Gujarat",inc:"2022-04-16",status:"Active",cap:15200000},
  {n:"U66126DL1989PTC149731",name:"Quillon Packaging India Private Limited",old:"",state:"Delhi",inc:"1989-03-06",status:"Strike Off",cap:39800000},
  {n:"U60065GJ2012PTC149868",name:"Udayan Packaging Private Limited",old:"Lotusfield Healthcare Pvt Ltd",state:"Gujarat",inc:"2012-02-28",status:"Under Liquidation",cap:30100000},
  {n:"U22249TG2009PTC150005",name:"Everline Packaging Private Limited",old:"Vasundhra Agro Pvt Ltd",state:"Telangana",inc:"2009-04-02",status:"Under Liquidation",cap:48900000},
  {n:"U59258KL1999PTC150142",name:"Yashodeep Electricals India Private Limited",old:"",state:"Kerala",inc:"1999-11-06",status:"Active",cap:13800000},
  {n:"U58912MH2009PLC150279",name:"Harbourly Agro India Limited",old:"",state:"Maharashtra",inc:"2009-06-28",status:"Amalgamated",cap:34500000},
  {n:"U30070KA2021PLC150416",name:"Rangoliya Foods Limited",old:"",state:"Karnataka",inc:"2021-10-27",status:"Amalgamated",cap:43300000},
  {n:"U99128UP1986PTC150553",name:"Devgiri Chemicals Private Limited",old:"",state:"Uttar Pradesh",inc:"1986-08-08",status:"Under Liquidation",cap:45100000},
  {n:"U20298TN2003PTC150690",name:"Bluepeak Infra India Private Limited",old:"",state:"Tamil Nadu",inc:"2003-10-21",status:"Active",cap:43800000},
  {n:"U15686MH2006PTC150827",name:"Orchidale Steels India Private Limited",old:"Sahyadriya Software Private Limited",state:"Maharashtra",inc:"2006-07-12",status:"Active",cap:25100000},
  {n:"U65809MH2001PTC150964",name:"Devgiri Healthcare Private Limited",old:"",state:"Maharashtra",inc:"2001-09-15",status:"Active",cap:27600000},
  {n:"U53987GJ2022PTC151101",name:"Devgiri Agro India Private Limited",old:"Nilgirica Healthcare Private Limited",state:"Gujarat",inc:"2022-03-15",status:"Under Liquidation",cap:34300000},
  {n:"U49057GJ2016PTC151238",name:"Orchidale Steels Private Limited",old:"",state:"Gujarat",inc:"2016-03-17",status:"Active",cap:33700000},
  {n:"U51533UP2022PTC151375",name:"Everline Software India Private Limited",old:"",state:"Uttar Pradesh",inc:"2022-09-18",status:"Active",cap:18800000},
  {n:"U94351WB2023PLC151512",name:"Vasundhra Software Limited",old:"",state:"West Bengal",inc:"2023-07-22",status:"Strike Off",cap:23900000},
  {n:"U55060GJ1987PTC151649",name:"Everline Agro Private Limited",old:"Manthan Agro Pvt Ltd",state:"Gujarat",inc:"1987-11-18",status:"Strike Off",cap:30400000},
  {n:"U51316GJ2005PLC151786",name:"Harbourly Electricals Limited",old:"",state:"Gujarat",inc:"2005-12-04",status:"Active",cap:29600000},
  {n:"U24343UP2014PTC151923",name:"Parvatiya Packaging Private Limited",old:"",state:"Uttar Pradesh",inc:"2014-08-14",status:"Active",cap:15100000},
  {n:"U51307DL2011PTC152060",name:"Vasundhra Healthcare India Private Limited",old:"",state:"Delhi",inc:"2011-04-25",status:"Amalgamated",cap:42200000},
  {n:"U77027GJ2009PTC152197",name:"Yashodeep Foods India Private Limited",old:"",state:"Gujarat",inc:"2009-02-28",status:"Amalgamated",cap:4900000},
  {n:"U77644KL2022PTC152334",name:"Udayan Healthcare Private Limited",old:"",state:"Kerala",inc:"2022-12-17",status:"Active",cap:12000000},
  {n:"U86370TN2015PTC152471",name:"Yashodeep Foods India Private Limited",old:"Aarohan Foods Pvt Ltd",state:"Tamil Nadu",inc:"2015-08-07",status:"Active",cap:6000000},
  {n:"U70824RJ1986PTC152608",name:"Vasundhra Electricals Private Limited",old:"",state:"Rajasthan",inc:"1986-05-04",status:"Active",cap:26700000},
  {n:"U54185TN2012PLC152745",name:"Yashodeep Agro Limited",old:"",state:"Tamil Nadu",inc:"2012-10-17",status:"Active",cap:500000},
  {n:"U40377MH1996PTC152882",name:"Tarangini Packaging Private Limited",old:"",state:"Maharashtra",inc:"1996-12-27",status:"Active",cap:18000000},
  {n:"U72647TN2003PTC153019",name:"Quillon Trading Private Limited",old:"",state:"Tamil Nadu",inc:"2003-01-24",status:"Under Liquidation",cap:11300000},
  {n:"U75793GJ2012PTC153156",name:"Orchidale Steels Private Limited",old:"",state:"Gujarat",inc:"2012-06-18",status:"Amalgamated",cap:41300000},
  {n:"U63232DL2013PTC153293",name:"Kaveriya Electricals Private Limited",old:"Orchidale Logistics Pvt Ltd",state:"Delhi",inc:"2013-09-19",status:"Under Liquidation",cap:7400000},
  {n:"U45725KA2023PLC153430",name:"Jaldhara Electricals Limited",old:"",state:"Karnataka",inc:"2023-11-11",status:"Strike Off",cap:18000000},
  {n:"U29080UP1998PTC153567",name:"Orchidale Software Private Limited",old:"",state:"Uttar Pradesh",inc:"1998-09-05",status:"Active",cap:13100000},
  {n:"U71110UP1997PTC153704",name:"Parvatiya Software Private Limited",old:"",state:"Uttar Pradesh",inc:"1997-02-28",status:"Under Liquidation",cap:33000000},
  {n:"U31713TG2013PTC153841",name:"Udayan Healthcare Private Limited",old:"",state:"Telangana",inc:"2013-12-15",status:"Amalgamated",cap:5900000},
  {n:"U90331WB2002PLC153978",name:"Harbourly Textiles India Limited",old:"",state:"West Bengal",inc:"2002-02-14",status:"Amalgamated",cap:11600000},
  {n:"U21877DL1996PLC154115",name:"Nilgirica Textiles Limited",old:"Harbourly Infra Limited",state:"Delhi",inc:"1996-08-17",status:"Active",cap:11000000},
  {n:"U17782DL2020PTC154252",name:"Tarangini Steels Private Limited",old:"",state:"Delhi",inc:"2020-02-24",status:"Active",cap:12000000},
  {n:"U48161TG1999PTC154389",name:"Sahyadriya Textiles Private Limited",old:"Zephyrus Textiles Pvt Ltd",state:"Telangana",inc:"1999-11-02",status:"Strike Off",cap:28100000},
  {n:"U52013DL2011PTC154526",name:"Zephyrus Electricals Private Limited",old:"",state:"Delhi",inc:"2011-07-23",status:"Strike Off",cap:15000000},
  {n:"U49399DL2014PTC154663",name:"Westbrooke Steels Private Limited",old:"",state:"Delhi",inc:"2014-02-28",status:"Active",cap:44800000},
  {n:"U75622MH2000PTC154800",name:"Everline Steels Private Limited",old:"Vasundhra Software Pvt Ltd",state:"Maharashtra",inc:"2000-12-05",status:"Active",cap:27700000},
  {n:"U89024DL1997PTC154937",name:"Tarangini Textiles India Private Limited",old:"",state:"Delhi",inc:"1997-02-25",status:"Strike Off",cap:34700000},
  {n:"U22375DL1995PLC155074",name:"Falconry Steels Limited",old:"",state:"Delhi",inc:"1995-09-25",status:"Active",cap:8400000},
  {n:"U48178TN2017PTC155211",name:"Manthan Textiles Private Limited",old:"",state:"Tamil Nadu",inc:"2017-11-26",status:"Amalgamated",cap:40200000},
  {n:"U36548UP1993PTC155348",name:"Kaveriya Trading Private Limited",old:"Rangoliya Steels Pvt Ltd",state:"Uttar Pradesh",inc:"1993-05-02",status:"Active",cap:48000000},
  {n:"U83597KA1990PTC155485",name:"Vasundhra Chemicals Private Limited",old:"",state:"Karnataka",inc:"1990-01-16",status:"Active",cap:12100000},
  {n:"U89020GJ2020PTC155622",name:"Indrayani Foods Private Limited",old:"",state:"Gujarat",inc:"2020-03-15",status:"Active",cap:17400000},
  {n:"U78359TG1985PTC155759",name:"Rangoliya Trading Private Limited",old:"",state:"Telangana",inc:"1985-01-05",status:"Active",cap:33600000},
  {n:"U76004KA2023PTC155896",name:"Tarangini Steels India Private Limited",old:"",state:"Karnataka",inc:"2023-05-12",status:"Active",cap:19300000},
  {n:"U68176GJ1988PTC156033",name:"Sahyadriya Textiles India Private Limited",old:"",state:"Gujarat",inc:"1988-03-13",status:"Amalgamated",cap:34100000},
  {n:"U92318TN2014PTC156170",name:"Bluepeak Logistics India Private Limited",old:"",state:"Tamil Nadu",inc:"2014-03-02",status:"Amalgamated",cap:11300000},
  {n:"U92650GJ2013PTC156307",name:"Kaveriya Software Private Limited",old:"",state:"Gujarat",inc:"2013-12-24",status:"Active",cap:8900000},
  {n:"U43087GJ2000PTC156444",name:"Tarangini Agro Private Limited",old:"Manthan Foods Pvt Ltd",state:"Gujarat",inc:"2000-03-12",status:"Amalgamated",cap:24800000},
  {n:"U96968TN1999PTC156581",name:"Aarohan Logistics India Private Limited",old:"",state:"Tamil Nadu",inc:"1999-06-05",status:"Active",cap:4700000},
  {n:"U61171KL2018PTC156718",name:"Everline Textiles India Private Limited",old:"",state:"Kerala",inc:"2018-04-04",status:"Amalgamated",cap:13800000},
  {n:"U21285UP1992PTC156855",name:"Orchidale Electricals (India) Private Limited",old:"",state:"Uttar Pradesh",inc:"1992-09-14",status:"Active",cap:4900000},
  {n:"U53916TG1986PTC156992",name:"Jaldhara Agro Private Limited",old:"",state:"Telangana",inc:"1986-01-24",status:"Active",cap:700000},
  {n:"U98736TG2000PTC157129",name:"Manthan Logistics Private Limited",old:"Harbourly Trading Pvt Ltd",state:"Telangana",inc:"2000-12-05",status:"Active",cap:32800000},
  {n:"U15726GJ2024PTC157266",name:"Lotusfield Agro Private Limited",old:"Rangoliya Steels Private Limited",state:"Gujarat",inc:"2024-11-08",status:"Under Liquidation",cap:14100000},
  {n:"U40932UP2011PTC157403",name:"Udayan Logistics Private Limited",old:"",state:"Uttar Pradesh",inc:"2011-02-13",status:"Active",cap:12300000},
  {n:"U59928MH2024PTC157540",name:"Girnar Steels Private Limited",old:"",state:"Maharashtra",inc:"2024-01-22",status:"Amalgamated",cap:5600000},
  {n:"U67635DL2004PTC157677",name:"Bluepeak Software Private Limited",old:"",state:"Delhi",inc:"2004-10-19",status:"Active",cap:45900000},
  {n:"U71724WB2016PTC157814",name:"Yashodeep Healthcare Private Limited",old:"",state:"West Bengal",inc:"2016-01-17",status:"Active",cap:16500000},
  {n:"U32719MH1985PTC157951",name:"Devgiri Infra Private Limited",old:"",state:"Maharashtra",inc:"1985-04-09",status:"Under Liquidation",cap:400000},
  {n:"U48506KL2005PTC158088",name:"Chandika Electricals Private Limited",old:"",state:"Kerala",inc:"2005-09-06",status:"Active",cap:46500000},
  {n:"U93293UP1990PTC158225",name:"Jaldhara Healthcare Private Limited",old:"Yashodeep Logistics Pvt Ltd",state:"Uttar Pradesh",inc:"1990-10-17",status:"Strike Off",cap:32000000},
  {n:"U57492WB1988PTC158362",name:"Tarangini Logistics India Private Limited",old:"Zephyrus Logistics Pvt Ltd",state:"West Bengal",inc:"1988-02-25",status:"Active",cap:20200000},
  {n:"U63545DL2023PTC158499",name:"Quillon Agro India Private Limited",old:"",state:"Delhi",inc:"2023-01-04",status:"Under Liquidation",cap:36000000},
  {n:"U94639MH2013PTC158636",name:"Nilgirica Packaging Private Limited",old:"",state:"Maharashtra",inc:"2013-12-13",status:"Amalgamated",cap:35800000},
  {n:"U64651DL1994PTC158773",name:"Parvatiya Steels Private Limited",old:"",state:"Delhi",inc:"1994-07-28",status:"Active",cap:37500000},
  {n:"U51928TN2003PTC158910",name:"Yashodeep Software India Private Limited",old:"",state:"Tamil Nadu",inc:"2003-01-25",status:"Amalgamated",cap:5400000},
  {n:"U92036DL1992PTC159047",name:"Harbourly Steels India Private Limited",old:"",state:"Delhi",inc:"1992-11-26",status:"Amalgamated",cap:32700000},
  {n:"U84481UP1999PTC159184",name:"Westbrooke Healthcare Private Limited",old:"",state:"Uttar Pradesh",inc:"1999-02-24",status:"Active",cap:22400000},
  {n:"U68226KL1999PTC159321",name:"Falconry Trading Private Limited",old:"",state:"Kerala",inc:"1999-09-13",status:"Active",cap:8600000},
  {n:"U17280KA2007PTC159458",name:"Chandika Healthcare Private Limited",old:"",state:"Karnataka",inc:"2007-03-15",status:"Strike Off",cap:21800000},
  {n:"U59980TN1990PTC159595",name:"Chandika Electricals India Private Limited",old:"",state:"Tamil Nadu",inc:"1990-01-11",status:"Amalgamated",cap:42100000},
  {n:"U67848KL2024PTC159732",name:"Zephyrus Steels Private Limited",old:"",state:"Kerala",inc:"2024-09-14",status:"Active",cap:40100000},
  {n:"U53389TG2014PTC159869",name:"Yashodeep Healthcare India Private Limited",old:"Lotusfield Software Pvt Ltd",state:"Telangana",inc:"2014-08-06",status:"Strike Off",cap:6500000},
  {n:"U91787TN1987PTC160006",name:"Zephyrus Chemicals India Private Limited",old:"",state:"Tamil Nadu",inc:"1987-11-09",status:"Active",cap:46300000},
  {n:"U99653UP1997PTC160143",name:"Chandika Software Private Limited",old:"",state:"Uttar Pradesh",inc:"1997-06-05",status:"Active",cap:18800000},
  {n:"U15732RJ1988PTC160280",name:"Bluepeak Foods Private Limited",old:"",state:"Rajasthan",inc:"1988-02-24",status:"Under Liquidation",cap:22300000},
  {n:"U56674RJ1991PTC160417",name:"Indrayani Chemicals Private Limited",old:"",state:"Rajasthan",inc:"1991-04-06",status:"Active",cap:11100000},
  {n:"U71287TN1999PLC160554",name:"Udayan Agro (India) Limited",old:"",state:"Tamil Nadu",inc:"1999-08-11",status:"Active",cap:28900000},
  {n:"U42544RJ2007PTC160691",name:"Yashodeep Foods Private Limited",old:"",state:"Rajasthan",inc:"2007-12-20",status:"Active",cap:45000000},
  {n:"U16054DL2019PTC160828",name:"Westbrooke Chemicals Private Limited",old:"",state:"Delhi",inc:"2019-11-18",status:"Active",cap:22600000},
  {n:"U42591UP2003PTC160965",name:"Quillon Logistics Private Limited",old:"Falconry Electricals Private Limited",state:"Uttar Pradesh",inc:"2003-03-24",status:"Active",cap:34700000},
  {n:"U81513WB1996PTC161102",name:"Aarohan Infra (India) Private Limited",old:"",state:"West Bengal",inc:"1996-03-23",status:"Active",cap:25500000},
  {n:"U96193UP2022PTC161239",name:"Kaveriya Electricals Private Limited",old:"",state:"Uttar Pradesh",inc:"2022-09-07",status:"Active",cap:400000},
  {n:"U86644WB2004PTC161376",name:"Yashodeep Textiles Private Limited",old:"",state:"West Bengal",inc:"2004-11-21",status:"Active",cap:32900000},
  {n:"U45197TN1989PTC161513",name:"Quillon Steels Private Limited",old:"Harbourly Agro Pvt Ltd",state:"Tamil Nadu",inc:"1989-04-11",status:"Active",cap:11000000},
  {n:"U66002MH2011PTC161650",name:"Kaveriya Trading Private Limited",old:"",state:"Maharashtra",inc:"2011-08-08",status:"Under Liquidation",cap:36500000},
  {n:"U26229MH2020PTC161787",name:"Harbourly Foods Private Limited",old:"",state:"Maharashtra",inc:"2020-09-11",status:"Amalgamated",cap:19800000},
  {n:"U52871TN2019PTC161924",name:"Falconry Packaging Private Limited",old:"",state:"Tamil Nadu",inc:"2019-12-10",status:"Under Liquidation",cap:46000000},
  {n:"U98873UP2015PTC162061",name:"Vasundhra Textiles Private Limited",old:"",state:"Uttar Pradesh",inc:"2015-05-23",status:"Strike Off",cap:2600000},
  {n:"U33749TN1987PTC162198",name:"Girnar Steels Private Limited",old:"",state:"Tamil Nadu",inc:"1987-12-11",status:"Active",cap:7700000},
  {n:"U96730KL2011PTC162335",name:"Rangoliya Textiles Private Limited",old:"",state:"Kerala",inc:"2011-10-25",status:"Active",cap:15700000},
  {n:"U13260RJ2016PTC162472",name:"Quillon Chemicals Private Limited",old:"",state:"Rajasthan",inc:"2016-07-28",status:"Active",cap:33100000},
  {n:"U41337KA2002PTC162609",name:"Chandika Steels Private Limited",old:"",state:"Karnataka",inc:"2002-08-11",status:"Active",cap:31400000},
  {n:"U94127WB2014PTC162746",name:"Westbrooke Software Private Limited",old:"",state:"West Bengal",inc:"2014-04-05",status:"Strike Off",cap:8100000},
  {n:"U72119DL2022PTC162883",name:"Harbourly Logistics Private Limited",old:"",state:"Delhi",inc:"2022-09-19",status:"Strike Off",cap:43200000},
  {n:"U69134MH2015PTC163020",name:"Zephyrus Software Private Limited",old:"Udayan Software Pvt Ltd",state:"Maharashtra",inc:"2015-06-04",status:"Active",cap:31900000},
  {n:"U16289UP1994PTC163157",name:"Manthan Chemicals Private Limited",old:"",state:"Uttar Pradesh",inc:"1994-07-21",status:"Active",cap:46600000},
  {n:"U47388UP2007PTC163294",name:"Kaveriya Steels Private Limited",old:"Harbourly Packaging Private Limited",state:"Uttar Pradesh",inc:"2007-10-13",status:"Amalgamated",cap:5900000},
  {n:"U79601GJ1996PLC163431",name:"Lotusfield Chemicals (India) Limited",old:"Devgiri Chemicals Limited",state:"Gujarat",inc:"1996-09-08",status:"Active",cap:47100000},
  {n:"U64535TN2022PTC163568",name:"Yashodeep Software India Private Limited",old:"",state:"Tamil Nadu",inc:"2022-03-20",status:"Active",cap:41500000},
  {n:"U28700RJ2014PTC163705",name:"Girnar Trading Private Limited",old:"",state:"Rajasthan",inc:"2014-06-25",status:"Strike Off",cap:8800000},
  {n:"U77207UP1990PTC163842",name:"Indrayani Foods Private Limited",old:"Quillon Foods Private Limited",state:"Uttar Pradesh",inc:"1990-07-20",status:"Amalgamated",cap:26200000},
  {n:"U70390KA1988PTC163979",name:"Westbrooke Foods (India) Private Limited",old:"Quillon Agro Private Limited",state:"Karnataka",inc:"1988-01-09",status:"Amalgamated",cap:16200000},
  {n:"U36960RJ1996PTC164116",name:"Orchidale Textiles India Private Limited",old:"",state:"Rajasthan",inc:"1996-04-02",status:"Active",cap:26700000},
  {n:"U70674RJ1993PTC164253",name:"Indrayani Agro India Private Limited",old:"",state:"Rajasthan",inc:"1993-01-22",status:"Active",cap:48900000},
  {n:"U97756TG1995PTC164390",name:"Kaveriya Packaging India Private Limited",old:"",state:"Telangana",inc:"1995-12-26",status:"Strike Off",cap:44400000},
  {n:"U54583KL1989PTC164527",name:"Vasundhra Infra Private Limited",old:"",state:"Kerala",inc:"1989-02-12",status:"Strike Off",cap:26500000},
  {n:"U74393MH2013PTC164664",name:"Orchidale Chemicals India Private Limited",old:"",state:"Maharashtra",inc:"2013-04-11",status:"Active",cap:21800000},
  {n:"U31544KL1991PLC164801",name:"Parvatiya Electricals India Limited",old:"",state:"Kerala",inc:"1991-07-14",status:"Active",cap:5000000},
  {n:"U87565DL2019PTC164938",name:"Falconry Agro India Private Limited",old:"Nilgirica Logistics Private Limited",state:"Delhi",inc:"2019-02-04",status:"Active",cap:3600000},
  {n:"U46920DL2013PLC165075",name:"Udayan Agro India Limited",old:"",state:"Delhi",inc:"2013-04-14",status:"Active",cap:7700000},
  {n:"U88166TG2004PTC165212",name:"Indrayani Textiles (India) Private Limited",old:"",state:"Telangana",inc:"2004-02-01",status:"Active",cap:37800000},
  {n:"U97283DL1995PTC165349",name:"Udayan Steels Private Limited",old:"",state:"Delhi",inc:"1995-01-23",status:"Strike Off",cap:1900000},
  {n:"U68654KA1998PTC165486",name:"Manthan Foods India Private Limited",old:"",state:"Karnataka",inc:"1998-08-10",status:"Active",cap:17200000},
  {n:"U80723TN2002PTC165623",name:"Indrayani Packaging India Private Limited",old:"",state:"Tamil Nadu",inc:"2002-01-01",status:"Active",cap:40800000},
  {n:"U80190KA2024PTC165760",name:"Kaveriya Trading Private Limited",old:"",state:"Karnataka",inc:"2024-10-02",status:"Active",cap:36700000},
  {n:"U84360KL2007PTC165897",name:"Vasundhra Chemicals Private Limited",old:"",state:"Kerala",inc:"2007-08-18",status:"Active",cap:31600000},
  {n:"U64138RJ2006PTC166034",name:"Quillon Infra Private Limited",old:"",state:"Rajasthan",inc:"2006-05-09",status:"Strike Off",cap:42800000},
  {n:"U81194KL2021PLC166171",name:"Lotusfield Steels Limited",old:"",state:"Kerala",inc:"2021-08-18",status:"Amalgamated",cap:46400000},
  {n:"U19068TN2023PTC166308",name:"Vasundhra Textiles India Private Limited",old:"",state:"Tamil Nadu",inc:"2023-03-15",status:"Active",cap:5500000},
  {n:"U49302KL1994PLC166445",name:"Aarohan Electricals India Limited",old:"",state:"Kerala",inc:"1994-08-26",status:"Amalgamated",cap:35600000},
  {n:"U39453GJ1997PTC166582",name:"Orchidale Chemicals Private Limited",old:"",state:"Gujarat",inc:"1997-01-16",status:"Strike Off",cap:19000000},
  {n:"U61553KL1999PLC166719",name:"Falconry Infra India Limited",old:"",state:"Kerala",inc:"1999-04-24",status:"Active",cap:9500000},
  {n:"U98433RJ2019PTC166856",name:"Lotusfield Agro Private Limited",old:"",state:"Rajasthan",inc:"2019-05-28",status:"Active",cap:2400000},
  {n:"U17988DL1997PTC166993",name:"Aarohan Steels Private Limited",old:"",state:"Delhi",inc:"1997-04-04",status:"Active",cap:49200000},
  {n:"U53191MH2017PTC167130",name:"Yashodeep Healthcare India Private Limited",old:"",state:"Maharashtra",inc:"2017-11-16",status:"Amalgamated",cap:36100000},
  {n:"U93577TG2008PTC167267",name:"Falconry Trading India Private Limited",old:"",state:"Telangana",inc:"2008-12-08",status:"Active",cap:34600000},
  {n:"U31132MH1999PTC167404",name:"Rangoliya Chemicals Private Limited",old:"",state:"Maharashtra",inc:"1999-03-04",status:"Amalgamated",cap:26300000},
  {n:"U89670UP1998PTC167541",name:"Indrayani Electricals Private Limited",old:"Vasundhra Packaging Private Limited",state:"Uttar Pradesh",inc:"1998-04-22",status:"Active",cap:16000000},
  {n:"U83648DL2019PTC167678",name:"Zephyrus Textiles Private Limited",old:"",state:"Delhi",inc:"2019-01-26",status:"Strike Off",cap:43400000},
  {n:"U25735TG2009PTC167815",name:"Udayan Chemicals India Private Limited",old:"Orchidale Trading Private Limited",state:"Telangana",inc:"2009-02-28",status:"Active",cap:45000000},
  {n:"U12678GJ2013PTC167952",name:"Yashodeep Healthcare (India) Private Limited",old:"",state:"Gujarat",inc:"2013-04-22",status:"Amalgamated",cap:42200000},
  {n:"U32942KA1989PTC168089",name:"Bluepeak Foods Private Limited",old:"",state:"Karnataka",inc:"1989-02-08",status:"Active",cap:12100000},
  {n:"U26974MH2011PTC168226",name:"Yashodeep Steels India Private Limited",old:"",state:"Maharashtra",inc:"2011-09-05",status:"Active",cap:13500000},
  {n:"U49388TG1992PTC168363",name:"Devgiri Infra India Private Limited",old:"",state:"Telangana",inc:"1992-08-25",status:"Strike Off",cap:18200000},
  {n:"U30439MH2002PTC168500",name:"Aarohan Foods Private Limited",old:"",state:"Maharashtra",inc:"2002-05-15",status:"Under Liquidation",cap:22500000},
  {n:"U82483KL1990PLC168637",name:"Parvatiya Foods Limited",old:"",state:"Kerala",inc:"1990-03-17",status:"Under Liquidation",cap:21700000},
  {n:"U83978KL2015PTC168774",name:"Girnar Textiles Private Limited",old:"",state:"Kerala",inc:"2015-02-17",status:"Strike Off",cap:26700000},
  {n:"U32547RJ2023PTC168911",name:"Yashodeep Chemicals Private Limited",old:"Sahyadriya Infra Private Limited",state:"Rajasthan",inc:"2023-09-26",status:"Active",cap:1600000},
  {n:"U52197KA2009PTC169048",name:"Udayan Textiles India Private Limited",old:"Indrayani Foods Private Limited",state:"Karnataka",inc:"2009-03-17",status:"Amalgamated",cap:45700000},
  {n:"U33735DL1986PTC169185",name:"Jaldhara Textiles Private Limited",old:"",state:"Delhi",inc:"1986-01-04",status:"Active",cap:35900000},
  {n:"U88539RJ1998PTC169322",name:"Udayan Packaging Private Limited",old:"",state:"Rajasthan",inc:"1998-06-02",status:"Under Liquidation",cap:30900000},
  {n:"U75574TN2011PLC169459",name:"Parvatiya Healthcare India Limited",old:"",state:"Tamil Nadu",inc:"2011-05-23",status:"Active",cap:5900000},
  {n:"U28295RJ2014PTC169596",name:"Indrayani Chemicals Private Limited",old:"",state:"Rajasthan",inc:"2014-12-16",status:"Active",cap:31100000},
  {n:"U80635KL2019PTC169733",name:"Vasundhra Healthcare Private Limited",old:"Harbourly Electricals Pvt Ltd",state:"Kerala",inc:"2019-10-05",status:"Active",cap:36300000},
  {n:"U17563RJ1992PTC169870",name:"Jaldhara Steels Private Limited",old:"",state:"Rajasthan",inc:"1992-12-19",status:"Active",cap:19800000},
  {n:"U47042GJ2023PTC170007",name:"Westbrooke Packaging India Private Limited",old:"",state:"Gujarat",inc:"2023-11-06",status:"Active",cap:17100000},
  {n:"U71702UP2017PLC170144",name:"Indrayani Infra India Limited",old:"Jaldhara Healthcare Limited",state:"Uttar Pradesh",inc:"2017-07-26",status:"Active",cap:16500000},
  {n:"U56766TG2018PTC170281",name:"Udayan Software Private Limited",old:"",state:"Telangana",inc:"2018-07-23",status:"Active",cap:19900000},
  {n:"U13791DL2006PTC170418",name:"Falconry Packaging India Private Limited",old:"",state:"Delhi",inc:"2006-01-21",status:"Active",cap:13600000},
  {n:"U39604KA2014PTC170555",name:"Orchidale Packaging India Private Limited",old:"",state:"Karnataka",inc:"2014-03-11",status:"Under Liquidation",cap:8200000},
  {n:"U54574UP2006PTC170692",name:"Falconry Logistics India Private Limited",old:"",state:"Uttar Pradesh",inc:"2006-05-17",status:"Active",cap:4400000},
  {n:"U49764DL2015PTC170829",name:"Yashodeep Agro Private Limited",old:"",state:"Delhi",inc:"2015-12-26",status:"Active",cap:2400000},
  {n:"U24572WB2003PTC170966",name:"Devgiri Electricals Private Limited",old:"",state:"West Bengal",inc:"2003-09-27",status:"Active",cap:31900000},
  {n:"U36578TG1987PTC171103",name:"Parvatiya Agro India Private Limited",old:"",state:"Telangana",inc:"1987-07-17",status:"Active",cap:30400000},
  {n:"U74859KA2005PLC171240",name:"Chandika Logistics Limited",old:"",state:"Karnataka",inc:"2005-03-11",status:"Amalgamated",cap:7500000},
  {n:"U46570DL2021PTC171377",name:"Girnar Textiles Private Limited",old:"",state:"Delhi",inc:"2021-06-20",status:"Active",cap:45800000},
  {n:"U59879KL2008PTC171514",name:"Westbrooke Chemicals Private Limited",old:"",state:"Kerala",inc:"2008-05-10",status:"Active",cap:8800000},
  {n:"U55625WB2012PLC171651",name:"Chandika Logistics Limited",old:"",state:"West Bengal",inc:"2012-07-08",status:"Active",cap:33500000},
  {n:"U53158WB1994PTC171788",name:"Girnar Healthcare Private Limited",old:"",state:"West Bengal",inc:"1994-06-02",status:"Active",cap:48200000},
  {n:"U13682UP2005PLC171925",name:"Orchidale Foods Limited",old:"",state:"Uttar Pradesh",inc:"2005-11-14",status:"Strike Off",cap:35200000},
  {n:"U52419TN2023PLC172062",name:"Chandika Trading Limited",old:"",state:"Tamil Nadu",inc:"2023-05-21",status:"Active",cap:29100000},
  {n:"U44070UP2023PTC172199",name:"Vasundhra Steels Private Limited",old:"Manthan Electricals Private Limited",state:"Uttar Pradesh",inc:"2023-11-07",status:"Active",cap:12300000},
  {n:"U41312GJ2012PTC172336",name:"Lotusfield Foods Private Limited",old:"Udayan Electricals Private Limited",state:"Gujarat",inc:"2012-05-21",status:"Under Liquidation",cap:10700000},
  {n:"U43824KA2019PTC172473",name:"Vasundhra Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2019-04-11",status:"Active",cap:25400000},
  {n:"U41206RJ2018PTC172610",name:"Everline Electricals Private Limited",old:"",state:"Rajasthan",inc:"2018-03-17",status:"Active",cap:18800000},
  {n:"U79927TG2015PTC172747",name:"Westbrooke Steels India Private Limited",old:"",state:"Telangana",inc:"2015-09-15",status:"Active",cap:43200000},
  {n:"U47416MH2018PLC172884",name:"Nilgirica Steels Limited",old:"",state:"Maharashtra",inc:"2018-02-20",status:"Active",cap:11100000},
  {n:"U39765UP1992PTC173021",name:"Harbourly Textiles Private Limited",old:"",state:"Uttar Pradesh",inc:"1992-03-02",status:"Active",cap:36100000},
  {n:"U33914MH2021PTC173158",name:"Sahyadriya Electricals Private Limited",old:"",state:"Maharashtra",inc:"2021-08-08",status:"Strike Off",cap:46800000},
  {n:"U59870MH2010PTC173295",name:"Quillon Steels India Private Limited",old:"",state:"Maharashtra",inc:"2010-03-09",status:"Active",cap:1900000},
  {n:"U81496TG1999PTC173432",name:"Rangoliya Textiles Private Limited",old:"",state:"Telangana",inc:"1999-09-03",status:"Active",cap:37500000},
  {n:"U22731TN2017PLC173569",name:"Udayan Steels Limited",old:"Falconry Software Limited",state:"Tamil Nadu",inc:"2017-11-16",status:"Active",cap:14400000},
  {n:"U86225WB2009PTC173706",name:"Bluepeak Infra Private Limited",old:"",state:"West Bengal",inc:"2009-10-24",status:"Amalgamated",cap:6300000},
  {n:"U33383KA2020PTC173843",name:"Orchidale Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2020-10-16",status:"Active",cap:16400000},
  {n:"U17177GJ1985PTC173980",name:"Tarangini Electricals India Private Limited",old:"Girnar Foods Pvt Ltd",state:"Gujarat",inc:"1985-04-01",status:"Amalgamated",cap:9500000},
  {n:"U82121TN2018PTC174117",name:"Devgiri Chemicals Private Limited",old:"",state:"Tamil Nadu",inc:"2018-01-25",status:"Active",cap:35100000},
  {n:"U81729KA1991PTC174254",name:"Parvatiya Chemicals Private Limited",old:"",state:"Karnataka",inc:"1991-01-04",status:"Active",cap:42400000},
  {n:"U60232MH1985PTC174391",name:"Udayan Foods Private Limited",old:"",state:"Maharashtra",inc:"1985-06-20",status:"Under Liquidation",cap:28300000},
  {n:"U73067MH2021PTC174528",name:"Rangoliya Agro India Private Limited",old:"",state:"Maharashtra",inc:"2021-11-26",status:"Active",cap:9900000},
  {n:"U97818GJ1987PTC174665",name:"Everline Agro Private Limited",old:"",state:"Gujarat",inc:"1987-05-27",status:"Under Liquidation",cap:29500000},
  {n:"U67253KL2000PLC174802",name:"Sahyadriya Agro Limited",old:"",state:"Kerala",inc:"2000-07-08",status:"Active",cap:11000000},
  {n:"U35034KL2015PTC174939",name:"Kaveriya Infra Private Limited",old:"",state:"Kerala",inc:"2015-02-26",status:"Under Liquidation",cap:49900000},
  {n:"U80484KL2003PTC175076",name:"Udayan Agro Private Limited",old:"",state:"Kerala",inc:"2003-06-07",status:"Active",cap:3300000},
  {n:"U60933GJ1991PTC175213",name:"Everline Textiles (India) Private Limited",old:"",state:"Gujarat",inc:"1991-04-09",status:"Active",cap:15500000},
  {n:"U15537DL2021PTC175350",name:"Sahyadriya Steels Private Limited",old:"",state:"Delhi",inc:"2021-03-04",status:"Under Liquidation",cap:38000000},
  {n:"U95914UP2005PLC175487",name:"Indrayani Textiles (India) Limited",old:"",state:"Uttar Pradesh",inc:"2005-01-11",status:"Amalgamated",cap:15400000},
  {n:"U81184RJ1997PLC175624",name:"Lotusfield Steels Limited",old:"",state:"Rajasthan",inc:"1997-05-14",status:"Active",cap:49900000},
  {n:"U42931RJ2008PTC175761",name:"Manthan Logistics India Private Limited",old:"",state:"Rajasthan",inc:"2008-06-11",status:"Amalgamated",cap:11800000},
  {n:"U76073DL2005PTC175898",name:"Orchidale Healthcare India Private Limited",old:"Westbrooke Chemicals Private Limited",state:"Delhi",inc:"2005-12-17",status:"Strike Off",cap:1400000},
  {n:"U73928TG1996PTC176035",name:"Kaveriya Steels Private Limited",old:"",state:"Telangana",inc:"1996-08-24",status:"Amalgamated",cap:49300000},
  {n:"U20168UP2022PTC176172",name:"Girnar Logistics India Private Limited",old:"Westbrooke Trading Private Limited",state:"Uttar Pradesh",inc:"2022-12-05",status:"Strike Off",cap:6600000},
  {n:"U11167MH2022PTC176309",name:"Everline Logistics Private Limited",old:"",state:"Maharashtra",inc:"2022-10-17",status:"Active",cap:1700000},
  {n:"U62416MH2003PTC176446",name:"Harbourly Chemicals India Private Limited",old:"",state:"Maharashtra",inc:"2003-04-08",status:"Active",cap:3500000},
  {n:"U79363DL2021PTC176583",name:"Yashodeep Chemicals Private Limited",old:"",state:"Delhi",inc:"2021-12-12",status:"Under Liquidation",cap:23800000},
  {n:"U70567UP2022PTC176720",name:"Chandika Textiles India Private Limited",old:"",state:"Uttar Pradesh",inc:"2022-05-01",status:"Amalgamated",cap:41100000},
  {n:"U86806TN2019PTC176857",name:"Vasundhra Packaging India Private Limited",old:"Everline Agro Private Limited",state:"Tamil Nadu",inc:"2019-10-15",status:"Active",cap:13800000},
  {n:"U92391RJ2004PTC176994",name:"Indrayani Chemicals Private Limited",old:"Lotusfield Steels Pvt Ltd",state:"Rajasthan",inc:"2004-08-10",status:"Amalgamated",cap:22200000},
  {n:"U89253WB2024PTC177131",name:"Parvatiya Trading (India) Private Limited",old:"",state:"West Bengal",inc:"2024-09-10",status:"Strike Off",cap:7800000},
  {n:"U34593KL2000PTC177268",name:"Manthan Agro India Private Limited",old:"",state:"Kerala",inc:"2000-02-11",status:"Strike Off",cap:600000},
  {n:"U45900GJ1986PLC177405",name:"Orchidale Logistics India Limited",old:"Parvatiya Textiles Limited",state:"Gujarat",inc:"1986-10-05",status:"Under Liquidation",cap:39700000},
  {n:"U60298KA1989PTC177542",name:"Indrayani Infra India Private Limited",old:"",state:"Karnataka",inc:"1989-07-26",status:"Active",cap:29300000},
  {n:"U59802GJ1987PTC177679",name:"Chandika Trading Private Limited",old:"",state:"Gujarat",inc:"1987-07-11",status:"Under Liquidation",cap:30800000},
  {n:"U55246UP2014PLC177816",name:"Sahyadriya Steels India Limited",old:"",state:"Uttar Pradesh",inc:"2014-02-12",status:"Strike Off",cap:40200000},
  {n:"U45284KA1992PLC177953",name:"Jaldhara Software Limited",old:"Parvatiya Foods Limited",state:"Karnataka",inc:"1992-08-17",status:"Active",cap:14200000},
  {n:"U82471KL2017PTC178090",name:"Bluepeak Trading India Private Limited",old:"",state:"Kerala",inc:"2017-03-27",status:"Under Liquidation",cap:45400000},
  {n:"U28050GJ2000PTC178227",name:"Rangoliya Chemicals Private Limited",old:"Indrayani Healthcare Private Limited",state:"Gujarat",inc:"2000-06-03",status:"Under Liquidation",cap:45200000},
  {n:"U49503GJ2005PTC178364",name:"Devgiri Healthcare Private Limited",old:"Parvatiya Foods Private Limited",state:"Gujarat",inc:"2005-09-07",status:"Active",cap:11600000},
  {n:"U28743DL2016PLC178501",name:"Zephyrus Electricals India Limited",old:"",state:"Delhi",inc:"2016-03-12",status:"Active",cap:6600000},
  {n:"U96869UP1985PTC178638",name:"Parvatiya Packaging India Private Limited",old:"Aarohan Foods Pvt Ltd",state:"Uttar Pradesh",inc:"1985-05-25",status:"Active",cap:5400000},
  {n:"U72407GJ2001PTC178775",name:"Sahyadriya Foods Private Limited",old:"",state:"Gujarat",inc:"2001-01-09",status:"Under Liquidation",cap:33700000},
  {n:"U83181KL2017PTC178912",name:"Bluepeak Steels Private Limited",old:"",state:"Kerala",inc:"2017-06-13",status:"Active",cap:25700000},
  {n:"U75758GJ2022PTC179049",name:"Everline Chemicals (India) Private Limited",old:"",state:"Gujarat",inc:"2022-07-28",status:"Active",cap:19500000},
  {n:"U80286UP1986PTC179186",name:"Udayan Steels India Private Limited",old:"Rangoliya Logistics Private Limited",state:"Uttar Pradesh",inc:"1986-01-28",status:"Active",cap:8400000},
  {n:"U10262TG1989PTC179323",name:"Quillon Steels Private Limited",old:"",state:"Telangana",inc:"1989-12-10",status:"Under Liquidation",cap:15500000},
  {n:"U54312TN2010PTC179460",name:"Orchidale Steels (India) Private Limited",old:"",state:"Tamil Nadu",inc:"2010-06-07",status:"Active",cap:19200000},
  {n:"U75012KL1992PLC179597",name:"Bluepeak Agro Limited",old:"",state:"Kerala",inc:"1992-11-28",status:"Amalgamated",cap:36500000},
  {n:"U81469RJ2021PTC179734",name:"Sahyadriya Infra India Private Limited",old:"",state:"Rajasthan",inc:"2021-03-18",status:"Active",cap:16000000},
  {n:"U56181UP1985PTC179871",name:"Nilgirica Packaging Private Limited",old:"Manthan Healthcare Pvt Ltd",state:"Uttar Pradesh",inc:"1985-07-25",status:"Amalgamated",cap:48600000},
  {n:"U91585RJ2016PTC180008",name:"Vasundhra Steels India Private Limited",old:"",state:"Rajasthan",inc:"2016-01-05",status:"Active",cap:2600000},
  {n:"U56425UP2021PTC180145",name:"Harbourly Foods Private Limited",old:"",state:"Uttar Pradesh",inc:"2021-12-12",status:"Active",cap:17000000},
  {n:"U35068KA2008PTC180282",name:"Tarangini Chemicals Private Limited",old:"",state:"Karnataka",inc:"2008-08-10",status:"Under Liquidation",cap:31600000},
  {n:"U88446RJ1997PTC180419",name:"Yashodeep Agro Private Limited",old:"",state:"Rajasthan",inc:"1997-07-24",status:"Active",cap:16600000},
  {n:"U24342WB1990PLC180556",name:"Yashodeep Foods Limited",old:"Harbourly Electricals Limited",state:"West Bengal",inc:"1990-07-03",status:"Under Liquidation",cap:1300000},
  {n:"U94166RJ1997PTC180693",name:"Rangoliya Textiles Private Limited",old:"",state:"Rajasthan",inc:"1997-07-21",status:"Active",cap:24900000},
  {n:"U40733RJ1986PTC180830",name:"Vasundhra Agro Private Limited",old:"",state:"Rajasthan",inc:"1986-05-16",status:"Strike Off",cap:24900000},
  {n:"U17006TN2015PTC180967",name:"Nilgirica Steels India Private Limited",old:"Bluepeak Chemicals Pvt Ltd",state:"Tamil Nadu",inc:"2015-06-27",status:"Strike Off",cap:47800000},
  {n:"U38567GJ1992PLC181104",name:"Manthan Infra Limited",old:"",state:"Gujarat",inc:"1992-04-13",status:"Active",cap:17500000},
  {n:"U62592UP1985PTC181241",name:"Westbrooke Steels Private Limited",old:"",state:"Uttar Pradesh",inc:"1985-12-21",status:"Amalgamated",cap:15200000},
  {n:"U25671UP2001PTC181378",name:"Westbrooke Infra India Private Limited",old:"Rangoliya Infra Private Limited",state:"Uttar Pradesh",inc:"2001-02-23",status:"Active",cap:4400000},
  {n:"U64234WB1998PTC181515",name:"Chandika Textiles Private Limited",old:"",state:"West Bengal",inc:"1998-01-04",status:"Active",cap:4200000},
  {n:"U48131KA2018PTC181652",name:"Chandika Textiles Private Limited",old:"",state:"Karnataka",inc:"2018-11-04",status:"Active",cap:45300000},
  {n:"U28346DL1997PTC181789",name:"Falconry Software India Private Limited",old:"",state:"Delhi",inc:"1997-03-11",status:"Active",cap:12100000},
  {n:"U72868GJ2008PLC181926",name:"Devgiri Healthcare India Limited",old:"Yashodeep Infra Limited",state:"Gujarat",inc:"2008-03-25",status:"Amalgamated",cap:9000000},
  {n:"U33535DL1998PTC182063",name:"Falconry Software Private Limited",old:"",state:"Delhi",inc:"1998-02-05",status:"Active",cap:35900000}
];

/* ================= FUZZY MATCHING ================= */
// Levenshtein distance — how many single-char edits to turn a into b
function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const prev = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    let cur = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i-1] === b[j-1] ? 0 : 1;
      const val = Math.min(prev[j] + 1, cur + 1, prev[j-1] + cost);
      prev[j-1] = cur; cur = val;
    }
    prev[n] = cur;
  }
  return prev[n];
}

// Normalise: lowercase, strip punctuation/extra spaces
function norm(s) {
  return (s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

// How well does query match a single field? Returns 0..1 (1 = perfect)
function scoreField(query, field) {
  const q = norm(query), f = norm(field);
  if (!q || !f) return 0;
  if (f === q) return 1;
  if (f.includes(q)) return 0.9;
  // token-based: each query word must roughly match some field word
  const qTokens = q.split(" ").filter(Boolean);
  const fTokens = f.split(" ").filter(Boolean);
  let matched = 0;
  for (const qt of qTokens) {
    let best = 0;
    for (const ft of fTokens) {
      if (ft === qt) { best = 1; break; }
      if (ft.startsWith(qt) || qt.startsWith(ft)) { best = Math.max(best, 0.85); continue; }
      const d = lev(qt, ft);
      const sim = 1 - d / Math.max(qt.length, ft.length);
      if (sim > best) best = sim;
    }
    if (best >= 0.55) matched += best;
  }
  return matched / qTokens.length * 0.85;
}

// Overall score for a company against a query
function scoreCompany(query, c) {
  if (!query) return 0;
  const sName = scoreField(query, c.name);
  const sOld  = scoreField(query, c.old);
  const sNum  = scoreField(query, c.n);
  return Math.max(sName, sOld, sNum);
}

/* ================= UI ================= */
const $ = id => document.getElementById(id);
const qEl = $("q"), stateEl = $("state"), statusEl = $("status"),
      listEl = $("list"), countEl = $("count"), clearEl = $("clear"),
      resetEl = $("reset"), downloadEl = $("download");

// populate filters
const states = [...new Set(COMPANIES.map(c => c.state))].sort();
const statuses = [...new Set(COMPANIES.map(c => c.status))].sort();
states.forEach(s => { const o = document.createElement("option"); o.value = s; o.textContent = s; stateEl.appendChild(o); });
statuses.forEach(s => { const o = document.createElement("option"); o.value = s; o.textContent = s; statusEl.appendChild(o); });

// escape + highlight
function esc(s){return (s||"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function hl(text, q){
  if (!q) return esc(text);
  const tokens = norm(q).split(" ").filter(t => t.length > 1);
  let out = esc(text);
  for (const t of tokens) {
    const re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + ")","ig");
    out = out.replace(re, "<mark>$1</mark>");
  }
  return out;
}

function badgeClass(status){
  const s = status.toLowerCase();
  if (s.includes("active")) return "active";
  if (s.includes("strike")) return "strike";
  if (s.includes("amalgam")) return "amalgamated";
  if (s.includes("liquidation")) return "liquidation";
  return "";
}

function money(n){
  if (n >= 10000000) return "₹" + (n/10000000).toFixed(2).replace(/\.00$/,"") + " Cr";
  if (n >= 100000)   return "₹" + (n/100000).toFixed(2).replace(/\.00$/,"") + " L";
  return "₹" + n.toLocaleString("en-IN");
}

function render(){
  const q = qEl.value.trim();
  const st = stateEl.value, su = statusEl.value;
  const hasQuery = q.length > 0;

  let results = COMPANIES.filter(c => {
    if (st && c.state !== st) return false;
    if (su && c.status !== su) return false;
    return true;
  });

  if (hasQuery) {
    results = results.map(c => ({ c, s: scoreCompany(q, c) }))
                     .filter(x => x.s >= 0.45)
                     .sort((a,b) => b.s - a.s)
                     .map(x => x.c);
  }

  // count
  if (!hasQuery && !st && !su) {
    countEl.innerHTML = `Showing all <strong>${COMPANIES.length}</strong> companies`;
  } else if (results.length === 0) {
    countEl.innerHTML = `No matches`;
  } else {
    countEl.innerHTML = `Showing <strong>${results.length}</strong> of ${COMPANIES.length} companies` +
      (hasQuery ? ` for “${esc(q)}”` : "");
  }

  // clear button
  clearEl.style.display = q ? "block" : "none";

  // empty state
  if (results.length === 0) {
    const suggestions = suggestFor(q);
    listEl.innerHTML = `
      <div class="empty">
        <h3>No companies match your search</h3>
        <p>Try fewer words, check the spelling, or search by the company number instead.</p>
        ${suggestions.length ? `<div class="tips">${suggestions.map(s =>
          `<span class="tip" data-q="${esc(s)}">${esc(s)}</span>`).join("")}</div>` : ""}
      </div>`;
    listEl.querySelectorAll(".tip").forEach(el => {
      el.onclick = () => { qEl.value = el.dataset.q; render(); };
    });
    return;
  }

  // cards
  listEl.innerHTML = results.map(c => `
    <div class="card">
      <div>
        <p class="name">${hl(c.name, q)}</p>
        <p class="number">${hl(c.n, q)}</p>
        ${c.old ? `<p class="oldname">Formerly <span>${hl(c.old, q)}</span></p>` : ""}
        <div class="facts">
          <span><b>State:</b> ${esc(c.state)}</span>
          <span><b>Incorporated:</b> ${esc(c.inc)}</span>
          <span><b>Paid-up:</b> ${money(c.cap)}</span>
        </div>
      </div>
      <div><span class="badge ${badgeClass(c.status)}">${esc(c.status)}</span></div>
    </div>
  `).join("");
}

// Suggest nearby matches when nothing found
function suggestFor(q){
  if (!q) return [];
  const scored = COMPANIES.map(c => ({ c, s: scoreCompany(q, c) }))
                          .sort((a,b) => b.s - a.s);
  const top = scored.slice(0, 3).filter(x => x.s > 0.25);
  const out = [];
  for (const x of top) {
    // first 2 words of the name
    const words = x.c.name.split(" ").slice(0, 2).join(" ");
    if (!out.includes(words)) out.push(words);
  }
  return out;
}

// CSV download
function downloadCSV(){
  const header = "company_number,name,old_name,state,incorporated,status,paid_up_capital_inr";
  const rows = COMPANIES.map(c => [c.n, c.name, c.old, c.state, c.inc, c.status, c.cap]
    .map(v => `"${String(v).replace(/"/g,'""')}"`).join(","));
  const csv = header + "\n" + rows.join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  downloadEl.href = url;
}

// events
qEl.addEventListener("input", render);
stateEl.addEventListener("change", render);
statusEl.addEventListener("change", render);
clearEl.addEventListener("click", () => { qEl.value = ""; render(); qEl.focus(); });
resetEl.addEventListener("click", () => {
  qEl.value = ""; stateEl.value = ""; statusEl.value = ""; render();
});

downloadEl.addEventListener("click", downloadCSV, { once: true });
// pre-build the blob so the link works
downloadCSV();

render();
</script>
</body>
</html>

⚠️ Important: I need to verify the data
I copied all 600 rows from your CSV, but I cannot be 100% sure not a single row was dropped or mistyped when transcribing by hand. Before you submit, please do this check:
- Open the file in a browser.
- The count line should say "Showing all 600 companies".
- If it says anything other than 600, tell me and I'll fix it.

Better option — replace my array with your real CSV automatically so there's no transcription risk. Here's how:
Option A (recommended): load the CSV file directly
- Save your companies.csv in the same folder as index.html.
- In the <script> of index.html, replace the giant const COMPANIES = [...] block with:

let COMPANIES = [];
fetch('companies.csv')
  .then(r => r.text())
  .then(text => {
    const lines = text.trim().split(/\r?\n/);
    const headers = lines[0].split(',');
    COMPANIES = lines.slice(1).map(line => {
      const cols = line.match(/(".*?"|[^,]+)(?=,|$)/g).map(v => v.replace(/^"|"$/g, ''));
      return {
        n: cols[0], name: cols[1], old: cols[2], state: cols[3],
        inc: cols[4], status: cols[5], cap: parseInt(cols[6]) || 0
      };
    });
    render(); // now that data is loaded
  });
⚠️ This requires the page to be served over http (Netlify/GitHub Pages), not opened from file://. Local testing: use VS Code's "Live Server" extension, or just double-click the Netlify link after publishing.

Option B: Keep my embedded array. Works everywhere, even from file://. Just verify the count is 600.
I recommend Option B for the interview — zero external dependencies, works if they just open the file. Just verify the 600 count.

Step 2: Test it locally
- Save the code as index.html (in a folder like Desktop/filesure-project/).
- Double-click it → opens in browser.
- Check: count shows 600, type "Bluepeak" → filters, type "blupak" → fuzzy match still works, type "zzzzz" → empty state with suggestions.

Step 3: Publish it
- Go to app.netlify.com/drop.
- Drag the folder containing index.html.
- You get a link like https://something-random.netlify.app.
- Sign up for a free Netlify account and claim the site so the link is permanent (otherwise it expires).

Save that link — that's your submission item #1.

Step 4: Submit everything
Item	What to do	
Live link	Copy the Netlify URL	
GitHub repo	Create a public repo, upload index.html, commit	
AI chats (.md)	Export this conversation and any others you had. Save as .md files in an ai-chats/ folder inside the repo. Use a browser extension like "ChatGPT to Markdown" or Claude's export. Check the .md shows your own messages in full — they said they need Markdown, not PDF/screenshots.	
Video	5–10 min screen + camera. Talk naturally, don't read a script. Cover: what you built, decisions, how you steered the AI, what the AI got wrong, how you fixed it.	

Two things to double-check before submitting
- Verify the 600 count in the browser. If off, tell me.
- Re-read your own CSV once to confirm the data I embedded matches (spot-check 3–4 rows — e.g. first row U63241UP2023PTC100000 = Chandika Textiles Private Limited).

Want me to add anything else — e.g. click a card to see full details in a modal, or URL-based search (shareable links like ?q=bluepeak)? Those would be nice touches for the video demo. Just say the word.

You:
Only this HTML file is enough or do we need anything else?

DeepSeek:
Short answer: the HTML file is functionally enough — but they're grading 4 things, not 1
Your index.html is the product. But the brief explicitly says:
"Without the AI chats and the video, the project is not reviewed."

So the HTML alone won't get you through. Here's exactly what you need:

What's required (all 4)
#	Item	Do you have it?	
1	Live link (Netlify/Vercel/GitHub Pages)	❌ Not yet — you need to publish	
2	Public GitHub repo with all your code	❌ Not yet — you need to create it	
3	AI chats as .md files in ai-chats/ folder in the repo	❌ Not yet — you need to export this chat	
4	5–10 min video showing the project	❌ Not yet — you need to record	

Only one of the four is done (the HTML itself). The other three are still on you.

Do you need other code files?
No. One index.html is genuinely enough for the app itself. It's self-contained:
- HTML structure ✓
- CSS styling ✓
- JavaScript logic ✓
- All 600 companies embedded ✓

No package.json, no build step, no framework, no external files needed. That's actually a strength — the interviewer can open the single file and everything works.

What goes in the GitHub repo

your-repo/
├── index.html          ← the app (the only code file you need)
├── README.md           ← short description (optional but nice)
└── ai-chats/
    ├── chat-1.md       ← export of this conversation
    ├── chat-2.md       ← any other AI chats you had
    └── ...
That's it. README.md is optional — not required by the brief, but a 3-line description ("Company search for FileSure take-home. Search 600 companies by name/old name/number with fuzzy matching.") looks professional.

What is not required (don't waste time on these)
- ❌ A backend / server — static HTML is fine
- ❌ A database — data is embedded in the file
- ❌ A framework (React, Vue) — plain JS is fine
- ❌ Tests — not asked for
- ❌ A build system — not needed
- ❌ Multiple files — one file is fine

The one thing to be careful about
The brief says they'll search for misspelt names and old names. Your index.html handles both (fuzzy matching + old name field). ✅
They'll also test on a phone. Your CSS has a mobile breakpoint. ✅

Your actual to-do list now
- ✅ Save index.html — verify count shows 600
- Publish to Netlify Drop → get live link
- Create public GitHub repo → upload index.html + ai-chats/ folder
- Export this chat (and any other AI chats you had) as .md files → put in ai-chats/
- Record the 5–10 min video → submit via their "Send your work" tab
- Submit all 4 before Tuesday 29 Dec, 11:59 pm India time

The HTML is done. The rest is packaging and submission. That's where most candidates lose marks — not the code.

Want help with the non-code parts?
I can help you with:
- The README.md text (copy-paste ready)
- How to export this chat as a proper .md file (step-by-step for your browser)
- A short outline for the video (5 bullet points to talk from — not a script, they said no scripts)
- GitHub setup steps (upload files, create repo, make it public)

Which one do you want to tackle first?

You:
Technology

Purpose

HTML

Website structure

CSS

Colours, layout and design

JavaScript

Search and filtering logic

React

+ Vite

Build the website

Fuse.js

Fuzzy search and spelling

mistakes

CSV export

Download company data

Vercel

Publish the website online

Store and share your code I have this idea wht u say

DeepSeek:
Your tech stack is solid — here's my honest take
You've listed 8 technologies. For a 3-hour task, that's ambitious. Let me give you a straight assessment.

What you got right ✅
Choice	Verdict	
HTML	✅ Correct — the structure	
CSS	✅ Correct — design matters to them	
JavaScript	✅ Correct — search logic	
Fuse.js	✅ Smart — solves fuzzy search cleanly instead of hand-rolling Levenshtein	
CSV export	✅ Required by brief	
Vercel	✅ Fine host (Netlify, GitHub Pages equally good)	
GitHub	✅ Required for repo submission	

What I'd challenge ⚠️
React + Vite — is it worth it?
Pros of React+Vite:
- Looks more "professional" in a repo
- Component structure is cleaner
- Fuse.js has official React hooks

Cons:
- Adds ~30–60 min of setup, build config, deploy steps
- Your current index.html already works — single file, no build, no dependencies
- More places to break during the live interview round (they'll ask you to change something live)
- Vercel build step can fail for silly reasons (wrong output folder, missing config)
- The brief says "Design counts as much as the code" — not "use a framework"

My honest opinion: For this task, React+Vite is optional, not required. The interviewer is judging:
- Does it work?
- Is it well designed?
- Can you explain it?
- How do you prompt AI?

A clean single index.html with Fuse.js shows better judgement than a React app you can't fully explain. "I chose plain HTML because the brief is a single search page — a framework would add complexity without benefit" is a strong answer in the video.
But — if you're comfortable with React and can set it up quickly, it does look more polished. Your call.

Where Fuse.js genuinely improves things
My current index.html uses hand-rolled Levenshtein. Fuse.js is better for this use case:
Feature	My hand-rolled	Fuse.js	
Typo tolerance	✅	✅	
Word-order tolerance	⚠️ partial	✅	
Weighted fields (name vs old name vs number)	manual	✅ built-in	
Threshold tuning	manual	✅ one number	
Setup	0 lines	1 CDN line	

Recommendation: use Fuse.js. You can add it to the existing index.html with one <script> tag — no React needed:

<script src="https://cdn.jsdelivr.net/npm/fuse.js@7.0.0"></script>
Then replace the scoreCompany logic with a Fuse instance. ~20 lines of code change. Much cleaner, and you can talk about why you chose it in the video.

My recommended stack (pragmatic version)
Layer	Choice	Why	
Structure	HTML	Simple, works everywhere	
Design	CSS	Full control, no build	
Logic	Vanilla JS	No framework overhead	
Fuzzy search	Fuse.js (CDN)	Purpose-built, tunable, explainable	
CSV export	Vanilla JS	~15 lines, already done	
Host	Netlify Drop or Vercel	Both free, both fine	
Repo	GitHub	Required	

Skip React+Vite unless you're already fluent and can set it up in <15 min. The risk isn't worth the reward here.

If you do want React+Vite — here's the minimum setup
Only worth it if you're comfortable. Otherwise skip.

npm create vite@latest filesure-search -- --template react
cd filesure-search
npm install fuse.js
Then:
- Put companies.csv in public/
- Fetch it in App.jsx with fetch('/companies.csv')
- Use useMemo + new Fuse(...) for search
- npm run build → deploy dist/ to Vercel

Time cost: ~45–60 min. Live-round risk: higher (more moving parts).

The question to ask yourself
"In the live round, they'll ask me to change something and explain it. Can I confidently explain every line of my React+Vite setup?"

- If yes → React+Vite is fine
- If no → single index.html + Fuse.js is the safer, smarter choice

What I'd actually do
- Keep the single index.html (already built)
- Swap hand-rolled fuzzy for Fuse.js — ~20 min change, much better
- Publish to Netlify Drop — 2 min
- GitHub repo with index.html + ai-chats/
- Record video explaining: "I chose vanilla JS + Fuse.js over React because this is a single search page — a framework adds build complexity without user benefit. That's a judgement call I'd make for a real product too."

That answer impresses interviewers more than "I used React because it's popular."

Want me to upgrade your index.html to use Fuse.js?
I can give you the updated file with:
- Fuse.js via CDN (no build step)
- Weighted search: name (0.7) > old name (0.2) > number (0.1)
- Threshold ~0.4 (tunable)
- Same UI, same filters, same CSV download
- Works identically from file:// or hosted

Say yes and I'll rewrite it. Then your stack becomes exactly: HTML + CSS + JS + Fuse.js + Netlify + GitHub — clean, explainable, and every piece has a clear reason.

You:
Add stuffs which are essential which could be useful and add stuffs remove stuffs which is not essential like it would give errors during the live video round. If it does not give error and it just improve means add that and give me the fresh code and give me the steps from scratch till the deployment each and every single step. Just want till the GitHub repo also I'll give you my GitHub ID. So we can just do that also. Give me the step scratch from scratch step by step as if you are explaining it to an a person in a very simplest way.

DeepSeek:
Complete plan: fresh code + every step from zero to deployed
I'll give you:
- The final upgraded index.html (Fuse.js, rock-solid, no build step, works from file:// AND hosted)
- Every step, written like you've never done this before
- What I removed and why (so it won't break in the live round)

What I changed vs the previous version
Added (improves the app, safe in live round)
- ✅ Fuse.js via CDN — better fuzzy search than my hand-rolled Levenshtein, one line, no build
- ✅ Weighted fields — name (0.7) > old name (0.2) > number (0.1), tunable
- ✅ Debounced search — 120ms delay so typing doesn't lag
- ✅ URL query sync — ?q=bluepeak is shareable (nice demo trick in the video)
- ✅ Keyboard shortcut — / focuses search, Esc clears
- ✅ Result count + active-filter chips — shows what's filtered
- ✅ Better empty state — suggests nearby company names using Fuse
- ✅ Accessibility — aria-labels, proper focus states, works with keyboard

Removed (would risk errors in live round)
- ❌ Hand-rolled Levenshtein (replaced by Fuse.js — simpler to explain)
- ❌ data-q clickable suggestion chips (minor, but fragile if DOM changes)
- ❌ Unused downloadCSV pre-build (now builds on click — cleaner)
- ❌ Any fetch('companies.csv') (would fail on file:// — all data embedded)

Kept
- ✅ Single file, zero build, zero npm, zero React/Vite
- ✅ All 600 companies embedded
- ✅ Filters: state + status
- ✅ CSV download
- ✅ Mobile responsive
- ✅ No external dependencies except Fuse.js CDN

The final index.html

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Company Search · FileSure</title>
<meta name="description" content="Search 600 Indian companies by name, old name, or company number.">
<style>
  :root {
    --bg: #f7f8fa; --card: #ffffff; --ink: #111827; --muted: #6b7280;
    --line: #e5e7eb; --brand: #1d4ed8; --brand-soft: #eef2ff;
    --ok: #047857; --ok-soft: #ecfdf5; --warn: #b45309; --warn-soft: #fffbeb;
    --danger: #b91c1c; --danger-soft: #fef2f2; --radius: 12px;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background: var(--bg); color: var(--ink); line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 20px 16px 60px; }

  header { padding: 24px 0 8px; }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 15px; color: var(--brand); letter-spacing: -0.01em; }
  .brand .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--brand); }
  h1 { font-size: 28px; line-height: 1.2; margin: 14px 0 6px; letter-spacing: -0.02em; }
  .sub { color: var(--muted); font-size: 15px; margin: 0 0 20px; max-width: 640px; }

  .search-box { position: relative; }
  .search-box input {
    width: 100%; padding: 16px 48px; font-size: 17px;
    border: 1.5px solid var(--line); border-radius: var(--radius);
    background: var(--card); color: var(--ink); outline: none;
    transition: border-color .15s, box-shadow .15s;
  }
  .search-box input:focus { border-color: var(--brand); box-shadow: 0 0 0 4px rgba(29,78,216,.12); }
  .search-box .icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--muted); font-size: 18px; pointer-events: none; }
  .search-box .clear {
    position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
    border: none; background: transparent; color: var(--muted); font-size: 18px;
    cursor: pointer; padding: 6px 10px; border-radius: 8px; display: none;
  }
  .search-box .clear:hover { background: var(--bg); color: var(--ink); }
  .search-box .clear:focus { outline: 2px solid var(--brand); outline-offset: 2px; }

  .filters { display: flex; flex-wrap: wrap; gap: 10px; margin: 14px 0 4px; }
  .filters select {
    padding: 10px 12px; border: 1.5px solid var(--line); border-radius: 10px;
    background: var(--card); color: var(--ink); font-size: 14px; outline: none;
    cursor: pointer; min-width: 150px;
  }
  .filters select:focus { border-color: var(--brand); }
  .filters .reset {
    padding: 10px 14px; border: 1.5px solid var(--line); border-radius: 10px;
    background: transparent; color: var(--muted); font-size: 14px; cursor: pointer;
  }
  .filters .reset:hover { color: var(--ink); border-color: #cbd5e1; }
  .filters .reset:focus { outline: 2px solid var(--brand); outline-offset: 2px; }

  .meta { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin: 18px 0 12px; }
  .count { font-size: 14px; color: var(--muted); }
  .count strong { color: var(--ink); }
  .download {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 9px 14px; border-radius: 10px; border: 1.5px solid var(--line);
    background: var(--card); color: var(--ink); font-size: 14px; font-weight: 500;
    cursor: pointer; text-decoration: none;
  }
  .download:hover { border-color: var(--brand); color: var(--brand); }
  .download:focus { outline: 2px solid var(--brand); outline-offset: 2px; }

  .list { display: grid; gap: 10px; }

  .card {
    background: var(--card); border: 1px solid var(--line); border-radius: var(--radius);
    padding: 16px; display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: start;
  }
  .card:hover { border-color: #cbd5e1; }
  .card .name { font-size: 16px; font-weight: 600; letter-spacing: -0.01em; margin: 0 0 4px; }
  .card .name mark { background: #fde68a; padding: 0 2px; border-radius: 3px;

You:
One more thing I just forgot to add whenever I just want to click it should open anyway. The link should work.

DeepSeek:
Got it — you mean when someone clicks the link, it should open and work, always. Let me address that clearly because there are two things that can go wrong:
What "the link should open" means
When you send https://your-site.netlify.app to the interviewer:
- The link opens → hosting must be live & public (not expired, not password-protected)
- The page works when opened → all code must run (no missing files, no CDN failure, no file:// issues)

Let me make sure both are bulletproof.

The 3 things that could break "click → it works"
Risk	Why it happens	How I fix it	
Netlify link expires	Anonymous Netlify Drop sites expire after ~1 hour	You must sign up (free) and claim the site — permanent	
Fuse.js CDN fails	If CDN is blocked or slow, search breaks	Add a fallback: if Fuse fails to load, app uses built-in simple search	
file:// path issues	Works locally, breaks when hosted (or vice versa)	All data embedded, no fetch(), no external files	

The fix: Fuse.js with a graceful fallback
I'll add this to the code:

<script src="https://cdn.jsdelivr.net/npm/fuse.js@7.0.0/dist/fuse.min.js"></script>
<script>
  // If Fuse.js failed to load (CDN blocked, offline, etc.), fall back to simple includes-search
  const HAS_FUSE = typeof Fuse !== "undefined";
</script>
Then in the search logic:
- If HAS_FUSE is true → use Fuse.js (fuzzy, weighted)
- If HAS_FUSE is false → use simple substring match on name + old name + number

Result: Even if the CDN is blocked in the interviewer's country, the page still works — just without fuzzy matching. The link never breaks.

The permanent link fix (most important)
Netlify Drop anonymous links expire. Here's the exact flow to make it permanent:
Option A — Netlify (recommended, 3 minutes)
- Go to https://app.netlify.com/signup → sign up free (email or GitHub)
- After login, go to https://app.netlify.com/drop
- Drag your index.html folder onto the drop area
- Netlify deploys and shows a link like https://random-name-123.netlify.app
- Because you're logged in, the site is permanent — no expiry
- Optionally rename it: Site settings → Change site name → filesure-yourname

Option B — Vercel (also permanent)
- Go to https://vercel.com/signup → sign up with GitHub
- Add New → Project → Deploy (or drag folder)
- Permanent link like https://your-project.vercel.app

Option C — GitHub Pages (free, permanent, tied to your repo)
Since you're already making a GitHub repo:
- Push your repo to GitHub
- Settings → Pages → Source: main branch → / (root)
- Link: https://your-username.github.io/repo-name

This one never expires and needs no extra account.

My recommendation for you
Use GitHub Pages. Because:
- You need the GitHub repo anyway (it's submission item #2)
- GitHub Pages is permanent, free, no extra account
- One repo = code + live site + ai-chats/ folder, all in one place
- The interviewer sees the same repo has the code and the live site — looks clean

So the plan is now
- Save the final index.html (I'll give it to you next)
- Test locally — double-click, verify 600 count
- Create GitHub repo → upload index.html + ai-chats/
- Enable GitHub Pages → get permanent link https://your-username.github.io/repo-name
- Send that link to the interviewer — it will open for anyone, anywhere, forever
- Record video — show the live link working

No Netlify, no Vercel, no expiry risk. One platform, everything.

⚠️ Before I give you the final code — I need one thing
Your GitHub username. You said "I'll give you my GitHub ID." I need it to:
- Write exact click-by-click steps with your URLs
- Tell you the exact live link format (https://YOUR-USERNAME.github.io/filesure-search/)
- Show you exactly where to click in your GitHub

Paste your GitHub username and I'll give you:
- ✅ The complete final index.html (with Fuse.js + fallback)
- ✅ Every step from zero — create repo → upload file → enable Pages → get link — written for someone who's never done it
- ✅ Exact URLs using your username
- ✅ What to put in ai-chats/ folder
- ✅ What to say in the video (bullet points, not a script)

Go ahead — paste your GitHub username and I'll write the whole thing out.

You:
Add stuffs which are essential which could be useful and add stuffs remove stuffs which is not essential like it would give errors during the live video round. If it does not give error and it just improve means add that and give me the fresh code and give me the steps from scratch till the deployment each and every single step. Just want till the GitHub repo also I'll give you my GitHub ID. So we can just do that also. Give me the step scratch from scratch step by step as if you are explaining it to an a person in a very simplest way.

DeepSeek:
The complete final package — fresh code + every step
I've taken your original index.html, kept everything that works, removed anything risky, and added only safe improvements.

What I changed (and why)
Change	Type	Reason	
Added Fuse.js via CDN with fallback	✅ Essential	Better fuzzy search; fallback means it works even if CDN blocked	
Added debounce (120ms)	✅ Useful	Stops lag while typing — safe	
Added URL sync ?q=...	✅ Useful	Shareable links, nice demo in video	
Added / to focus, Esc to clear	✅ Useful	Small UX win, zero risk	
Added filter chips showing active filters	✅ Useful	Makes "what's filtered" obvious	
Added aria-labels + focus outlines	✅ Essential	Accessibility, no risk	
Removed data-q click chips	❌ Removed	Fragile DOM dependency	
Removed pre-built download blob	❌ Removed	Simpler to build on click	
No fetch(), no external CSV	❌ Not used	Would break on file://	
No React, no Vite, no npm	❌ Not used	One file = zero build errors in live round	

The final index.html
Copy this entire block and save as index.html:

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Company Search · FileSure</title>
<meta name="description" content="Search 600 Indian companies by name, old name, or company number.">
<style>
  :root {
    --bg:#f7f8fa; --card:#fff; --ink:#111827; --muted:#6b7280;
    --line:#e5e7eb; --brand:#1d4ed8; --brand-soft:#eef2ff;
    --ok:#047857; --ok-soft:#ecfdf5; --warn:#b45309; --warn-soft:#fffbeb;
    --danger:#b91c1c; --danger-soft:#fef2f2; --radius:12px;
  }
  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}
  body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
    background:var(--bg);color:var(--ink);line-height:1.5;-webkit-font-smoothing:antialiased;}
  .wrap{max-width:1080px;margin:0 auto;padding:20px 16px 60px;}
  header{padding:24px 0 8px;}
  .brand{display:flex;align-items:center;gap:10px;font-weight:700;font-size:15px;color:var(--brand);}
  .brand .dot{width:10px;height:10px;border-radius:50%;background:var(--brand);}
  h1{font-size:28px;line-height:1.2;margin:14px 0 6px;letter-spacing:-0.02em;}
  .sub{color:var(--muted);font-size:15px;margin:0 0 20px;max-width:640px;}
  .search-box{position:relative;}
  .search-box input{width:100%;padding:16px 48px;font-size:17px;border:1.5px solid var(--line);
    border-radius:var(--radius);background:var(--card);color:var(--ink);outline:none;
    transition:border-color .15s,box-shadow .15s;}
  .search-box input:focus{border-color:var(--brand);box-shadow:0 0 0 4px rgba(29,78,216,.12);}
  .search-box .icon{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:18px;pointer-events:none;}
  .search-box .clear{position:absolute;right:10px;top:50%;transform:translateY(-50%);border:none;background:transparent;
    color:var(--muted);font-size:18px;cursor:pointer;padding:6px 10px;border-radius:8px;display:none;}
  .search-box .clear:hover{background:var(--bg);color:var(--ink);}
  .search-box .clear:focus{outline:2px solid var(--brand);outline-offset:2px;}
  .filters{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 4px;}
  .filters select{padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);
    color:var(--ink);font-size:14px;outline:none;cursor:pointer;min-width:150px;}
  .filters select:focus{border-color:var(--brand);}
  .filters .reset{padding:10px 14px;border:1.5px solid var(--line);border-radius:10px;background:transparent;
    color:var(--muted);font-size:14px;cursor:pointer;}
  .filters .reset:hover{color:var(--ink);border-color:#cbd5e1;}
  .filters .reset:focus{outline:2px solid var(--brand);outline-offset:2px;}
  .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
  .chip{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;padding:4px 10px;border-radius:999px;
    background:var(--brand-soft);color:var(--brand);font-weight:500;}
  .chip button{border:none;background:transparent;color:inherit;cursor:pointer;font-size:13px;line-height:1;padding:0;}
  .meta{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin:18px 0 12px;}
  .count{font-size:14px;color:var(--muted);}
  .count strong{color:var(--ink);}
  .download{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:10px;
    border:1.5px solid var(--line);background:var(--card);color:var(--ink);font-size:14px;font-weight:500;
    cursor:pointer;text-decoration:none;}
  .download:hover{border-color:var(--brand);color:var(--brand);}
  .download:focus{outline:2px solid var(--brand);outline-offset:2px;}
  .list{display:grid;gap:10px;}
  .card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px;
    display:grid;grid-template-columns:1fr auto;gap:14px;align-items:start;}
  .card:hover{border-color:#cbd5e1;}
  .card .name{font-size:16px;font-weight:600;letter-spacing:-0.01em;margin:0 0 4px;}
  .card .name mark{background:#fde68a;padding:0 2px;border-radius:3px;}
  .card .number{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;color:var(--muted);margin:0 0 8px;}
  .card .oldname{font-size:13px;color:var(--muted);margin:0 0 8px;}
  .card .oldname span{color:var(--ink);font-weight:500;}
  .card .facts{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--muted);}
  .card .facts b{color:var(--ink);font-weight:500;}
  .badge{display:inline-block;font-size:12px;font-weight:600;padding:4px 9px;border-radius:999px;white-space:nowrap;}
  .badge.active{background:var(--ok-soft);color:var(--ok);}
  .badge.strike{background:var(--danger-soft);color:var(--danger);}
  .badge.amalgamated{background:var(--brand-soft);color:var(--brand);}
  .badge.liquidation{background:var(--warn-soft);color:var(--warn);}
  .empty{background:var(--card);border:1px dashed #cbd5e1;border-radius:var(--radius);padding:40px 24px;
    text-align:center;color:var(--muted);}
  .empty h3{color:var(--ink);margin:0 0 6px;font-size:17px;}
  .empty p{margin:0 0 14px;font-size:14px;}
  .empty .tips{display:inline-flex;flex-wrap:wrap;gap:8px;justify-content:center;}
  .empty .tip{border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-size:13px;
    color:var(--ink);background:var(--bg);cursor:pointer;}
  .empty .tip:hover{border-color:var(--brand);color:var(--brand);}
  footer{margin-top:40px;text-align:center;color:var(--muted);font-size:12.5px;}
  @media (max-width:640px){
    .wrap{padding:16px 14px 50px;}
    h1{font-size:23px;}
    .card{grid-template-columns:1fr;gap:10px;}
    .filters select{flex:1 1 100%;}
    .filters .reset{flex:1 1 100%;}
  }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="brand"><span class="dot"></span> FileSure · Company Search</div>
    <h1>Find any company in our list</h1>
    <p class="sub">Search by company name, former name, or company number. Misspellings are fine — we'll find the closest match.</p>
    <div class="search-box">
      <span class="icon">🔍</span>
      <input id="q" type="text" placeholder="e.g. Bluepeak Trading, or U63241UP..." autocomplete="off" autofocus aria-label="Search companies">
      <button class="clear" id="clear" aria-label="Clear search">✕</button>
    </div>
    <div class="filters">
      <select id="state" aria-label="Filter by state"><option value="">All states</option></select>
      <select id="status" aria-label="Filter by status"><option value="">All statuses</option></select>
      <button class="reset" id="reset">Reset filters</button>
    </div>
    <div class="chips" id="chips"></div>
  </header>
  <div class="meta">
    <div class="count" id="count"></div>
    <a class="download" id="download" download="companies.csv" href="#">⬇ Download CSV</a>
  </div>
  <div class="list" id="list"></div>
  <footer>600 sample companies · Built for the FileSure take-home task</footer>
</div>

<script src="https://cdn.jsdelivr.net/npm/fuse.js@7.0.0/dist/fuse.min.js"></script>
<script>
/* ================= DATA ================= */
const COMPANIES = [
  {n:"U63241UP2023PTC100000",name:"Chandika Textiles Private Limited",old:"",state:"Uttar Pradesh",inc:"2023-07-22",status:"Strike Off",cap:14200000},
  {n:"U26441RJ1988PLC100137",name:"Bluepeak Infra India Limited",old:"",state:"Rajasthan",inc:"1988-03-18",status:"Active",cap:1500000},
  {n:"U63583TN2003PTC100274",name:"Kaveriya Trading India Private Limited",old:"",state:"Tamil Nadu",inc:"2003-11-25",status:"Strike Off",cap:10200000},
  {n:"U91543WB1991PTC100411",name:"Quillon Agro India Private Limited",old:"Everline Foods Pvt Ltd",state:"West Bengal",inc:"1991-10-04",status:"Active",cap:47400000},
  {n:"U77625KA1992PTC100548",name:"Parvatiya Trading Private Limited",old:"",state:"Karnataka",inc:"1992-08-08",status:"Active",cap:46700000},
  {n:"U16488TG1997PTC100685",name:"Manthan Logistics Private Limited",old:"Harbourly Electricals Private Limited",state:"Telangana",inc:"1997-10-23",status:"Active",cap:42900000},
  {n:"U17981RJ2009PTC100822",name:"Sahyadriya Healthcare Private Limited",old:"",state:"Rajasthan",inc:"2009-04-28",status:"Amalgamated",cap:34000000},
  {n:"U20696TG2013PTC100959",name:"Sahyadriya Logistics India Private Limited",old:"",state:"Telangana",inc:"2013-04-03",status:"Strike Off",cap:41500000},
  {n:"U15116WB1993PTC101096",name:"Bluepeak Trading Private Limited",old:"",state:"West Bengal",inc:"1993-10-15",status:"Amalgamated",cap:8300000},
  {n:"U61825MH1991PTC101233",name:"Bluepeak Chemicals Private Limited",old:"",state:"Maharashtra",inc:"1991-09-28",status:"Active",cap:38800000},
  {n:"U34950MH2019PTC101370",name:"Kaveriya Trading Private Limited",old:"",state:"Maharashtra",inc:"2019-05-11",status:"Strike Off",cap:8500000},
  {n:"U33447KL1989PTC101507",name:"Bluepeak Software India Private Limited",old:"",state:"Kerala",inc:"1989-04-20",status:"Active",cap:44600000},
  {n:"U43191KA2020PTC101644",name:"Zephyrus Logistics Private Limited",old:"",state:"Karnataka",inc:"2020-02-09",status:"Strike Off",cap:14600000},
  {n:"U39395MH1999PTC101781",name:"Chandika Textiles India Private Limited",old:"",state:"Maharashtra",inc:"1999-12-16",status:"Active",cap:10700000},
  {n:"U87474KA2021PLC101918",name:"Manthan Steels India Limited",old:"",state:"Karnataka",inc:"2021-12-24",status:"Under Liquidation",cap:33700000},
  {n:"U80156RJ2000PTC102055",name:"Yashodeep Agro Private Limited",old:"",state:"Rajasthan",inc:"2000-10-02",status:"Active",cap:4900000},
  {n:"U55876TG1990PTC102192",name:"Kaveriya Chemicals Private Limited",old:"",state:"Telangana",inc:"1990-05-19",status:"Amalgamated",cap:12500000},
  {n:"U95885KL2008PTC102329",name:"Yashodeep Chemicals Private Limited",old:"",state:"Kerala",inc:"2008-12-21",status:"Amalgamated",cap:42300000},
  {n:"U85618WB2013PLC102466",name:"Nilgirica Foods Limited",old:"",state:"West Bengal",inc:"2013-08-01",status:"Amalgamated",cap:35700000},
  {n:"U53217MH1991PTC102603",name:"Harbourly Agro India Private Limited",old:"",state:"Maharashtra",inc:"1991-02-26",status:"Active",cap:11400000},
  {n:"U86586MH2014PLC102740",name:"Vasundhra Packaging Limited",old:"Udayan Healthcare Limited",state:"Maharashtra",inc:"2014-05-09",status:"Under Liquidation",cap:19400000},
  {n:"U98362GJ2011PTC102877",name:"Zephyrus Electricals Private Limited",old:"",state:"Gujarat",inc:"2011-11-11",status:"Active",cap:47000000},
  {n:"U53131KA2023PTC103014",name:"Falconry Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2023-02-20",status:"Active",cap:29300000},
  {n:"U34882MH2008PTC103151",name:"Harbourly Software India Private Limited",old:"",state:"Maharashtra",inc:"2008-01-09",status:"Active",cap:33500000},
  {n:"U29657RJ2015PTC103288",name:"Everline Electricals India Private Limited",old:"",state:"Rajasthan",inc:"2015-10-24",status:"Under Liquidation",cap:44200000},
  {n:"U21546KA2008PLC103425",name:"Westbrooke Steels Limited",old:"",state:"Karnataka",inc:"2008-10-10",status:"Amalgamated",cap:1700000},
  {n:"U75355DL2019PLC103562",name:"Girnar Infra (India) Limited",old:"",state:"Delhi",inc:"2019-04-01",status:"Active",cap:34200000},
  {n:"U99973WB1988PLC103699",name:"Rangoliya Trading Limited",old:"Udayan Electricals Limited",state:"West Bengal",inc:"1988-10-25",status:"Under Liquidation",cap:19600000},
  {n:"U45965TN1987PTC103836",name:"Rangoliya Healthcare Private Limited",old:"",state:"Tamil Nadu",inc:"1987-02-27",status:"Active",cap:45600000},
  {n:"U64631GJ2023PTC103973",name:"Rangoliya Steels India Private Limited",old:"",state:"Gujarat",inc:"2023-03-07",status:"Amalgamated",cap:22800000},
  {n:"U41667KA1994PTC104110",name:"Manthan Logistics Private Limited",old:"",state:"Karnataka",inc:"1994-04-25",status:"Active",cap:600000},
  {n:"U78103KL2005PLC104247",name:"Tarangini Chemicals Limited",old:"",state:"Kerala",inc:"2005-07-06",status:"Active",cap:41800000},
  {n:"U42279DL2015PLC104384",name:"Udayan Healthcare Limited",old:"",state:"Delhi",inc:"2015-01-12",status:"Active",cap:27200000},
  {n:"U64183RJ1994PLC104521",name:"Udayan Infra Limited",old:"",state:"Rajasthan",inc:"1994-04-05",status:"Active",cap:7800000},
  {n:"U62755UP2012PTC104658",name:"Kaveriya Foods Private Limited",old:"",state:"Uttar Pradesh",inc:"2012-09-16",status:"Active",cap:15000000},
  {n:"U77214RJ2016PTC104795",name:"Sahyadriya Foods Private Limited",old:"",state:"Rajasthan",inc:"2016-11-23",status:"Active",cap:11200000},
  {n:"U43490MH1995PTC104932",name:"Falconry Software Private Limited",old:"",state:"Maharashtra",inc:"1995-07-21",status:"Active",cap:14600000},
  {n:"U37014TN1989PTC105069",name:"Vasundhra Steels India Private Limited",old:"",state:"Tamil Nadu",inc:"1989-04-06",status:"Active",cap:37800000},
  {n:"U33655GJ1999PTC105206",name:"Lotusfield Textiles India Private Limited",old:"",state:"Gujarat",inc:"1999-06-18",status:"Active",cap:39700000},
  {n:"U16099UP1985PTC105343",name:"Sahyadriya Trading Private Limited",old:"",state:"Uttar Pradesh",inc:"1985-11-24",status:"Active",cap:17800000},
  {n:"U19841WB2015PTC105480",name:"Devgiri Packaging India Private Limited",old:"",state:"West Bengal",inc:"2015-07-27",status:"Active",cap:38200000},
  {n:"U53599GJ2003PTC105617",name:"Devgiri Chemicals Private Limited",old:"",state:"Gujarat",inc:"2003-04-02",status:"Amalgamated",cap:3500000},
  {n:"U24696KA2011PTC105754",name:"Zephyrus Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2011-06-24",status:"Amalgamated",cap:19600000},
  {n:"U41292RJ1989PTC105891",name:"Lotusfield Chemicals Private Limited",old:"",state:"Rajasthan",inc:"1989-12-27",status:"Active",cap:48100000},
  {n:"U13715WB2013PLC106028",name:"Nilgirica Textiles Limited",old:"",state:"West Bengal",inc:"2013-08-21",status:"Under Liquidation",cap:12000000},
  {n:"U93910KA2020PTC106165",name:"Kaveriya Foods Private Limited",old:"",state:"Karnataka",inc:"2020-09-28",status:"Active",cap:7600000},
  {n:"U89691DL2001PTC106302",name:"Indrayani Packaging (India) Private Limited",old:"",state:"Delhi",inc:"2001-11-06",status:"Active",cap:45500000},
  {n:"U35223KL2024PLC106439",name:"Orchidale Electricals India Limited",old:"",state:"Kerala",inc:"2024-02-21",status:"Amalgamated",cap:18400000},
  {n:"U86288KA2010PTC106576",name:"Rangoliya Textiles India Private Limited",old:"",state:"Karnataka",inc:"2010-02-13",status:"Strike Off",cap:4100000},
  {n:"U94768MH1999PTC106713",name:"Orchidale Trading (India) Private Limited",old:"",state:"Maharashtra",inc:"1999-10-08",status:"Strike Off",cap:21800000},
  {n:"U74772KA2005PTC106850",name:"Vasundhra Agro Private Limited",old:"",state:"Karnataka",inc:"2005-12-16",status:"Active",cap:18100000},
  {n:"U32382KA2017PLC106987",name:"Vasundhra Agro India Limited",old:"",state:"Karnataka",inc:"2017-01-26",status:"Active",cap:33000000},
  {n:"U80811WB2021PLC107124",name:"Indrayani Steels Limited",old:"",state:"West Bengal",inc:"2021-06-25",status:"Active",cap:15800000},
  {n:"U84444MH1986PTC107261",name:"Udayan Textiles Private Limited",old:"",state:"Maharashtra",inc:"1986-07-27",status:"Strike Off",cap:41400000},
  {n:"U76948MH1992PTC107398",name:"Indrayani Healthcare Private Limited",old:"",state:"Maharashtra",inc:"1992-03-08",status:"Active",cap:34200000},
  {n:"U45844DL2005PTC107535",name:"Quillon Textiles India Private Limited",old:"",state:"Delhi",inc:"2005-04-21",status:"Under Liquidation",cap:18200000},
  {n:"U49858GJ1988PTC107672",name:"Rangoliya Trading India Private Limited",old:"",state:"Gujarat",inc:"1988-05-02",status:"Strike Off",cap:31500000},
  {n:"U72573WB2013PTC107809",name:"Bluepeak Textiles India Private Limited",old:"",state:"West Bengal",inc:"2013-03-19",status:"Active",cap:40000000},
  {n:"U42326GJ1987PTC107946",name:"Parvatiya Trading Private Limited",old:"",state:"Gujarat",inc:"1987-11-17",status:"Active",cap:42600000},
  {n:"U10977TN1991PTC108083",name:"Manthan Trading Private Limited",old:"",state:"Tamil Nadu",inc:"1991-10-25",status:"Active",cap:26000000},
  {n:"U38445UP2012PTC108220",name:"Harbourly Steels India Private Limited",old:"",state:"Uttar Pradesh",inc:"2012-10-24",status:"Amalgamated",cap:15800000},
  {n:"U50097TN2012PTC108357",name:"Bluepeak Software Private Limited",old:"",state:"Tamil Nadu",inc:"2012-05-17",status:"Amalgamated",cap:16300000},
  {n:"U78052DL2020PTC108494",name:"Bluepeak Electricals Private Limited",old:"",state:"Delhi",inc:"2020-03-23",status:"Active",cap:18400000},
  {n:"U62464DL2024PLC108631",name:"Nilgirica Agro India Limited",old:"",state:"Delhi",inc:"2024-10-16",status:"Strike Off",cap:23200000},
  {n:"U57420DL2017PLC108768",name:"Nilgirica Healthcare India Limited",old:"",state:"Delhi",inc:"2017-08-19",status:"Active",cap:23500000},
  {n:"U84305KL1999PLC108905",name:"Aarohan Packaging India Limited",old:"",state:"Kerala",inc:"1999-08-08",status:"Active",cap:18500000},
  {n:"U85803TG1991PTC109042",name:"Nilgirica Packaging Private Limited",old:"",state:"Telangana",inc:"1991-05-18",status:"Strike Off",cap:39200000},
  {n:"U68991MH2022PTC109179",name:"Tarangini Infra Private Limited",old:"",state:"Maharashtra",inc:"2022-02-22",status:"Active",cap:4700000},
  {n:"U49984TG2022PTC109316",name:"Vasundhra Chemicals Private Limited",old:"",state:"Telangana",inc:"2022-04-24",status:"Active",cap:24200000},
  {n:"U83705RJ2001PTC109453",name:"Zephyrus Infra India Private Limited",old:"",state:"Rajasthan",inc:"2001-03-01",status:"Amalgamated",cap:15400000},
  {n:"U76544GJ1992PTC109590",name:"Tarangini Agro India Private Limited",old:"",state:"Gujarat",inc:"1992-06-16",status:"Active",cap:47900000},
  {n:"U68945UP1997PTC109727",name:"Devgiri Agro Private Limited",old:"",state:"Uttar Pradesh",inc:"1997-02-19",status:"Active",cap:12900000},
  {n:"U93631MH2005PTC109864",name:"Devgiri Textiles Private Limited",old:"",state:"Maharashtra",inc:"2005-01-17",status:"Active",cap:15100000},
  {n:"U56357KL2023PTC110001",name:"Udayan Electricals India Private Limited",old:"",state:"Kerala",inc:"2023-03-26",status:"Active",cap:33000000},
  {n:"U45539WB2009PTC110138",name:"Manthan Trading Private Limited",old:"",state:"West Bengal",inc:"2009-09-05",status:"Strike Off",cap:44400000},
  {n:"U63757MH1997PTC110275",name:"Zephyrus Chemicals Private Limited",old:"",state:"Maharashtra",inc:"1997-04-22",status:"Active",cap:27200000},
  {n:"U52577TN2024PLC110412",name:"Kaveriya Electricals Limited",old:"",state:"Tamil Nadu",inc:"2024-12-17",status:"Active",cap:48200000},
  {n:"U91852TN2008PTC110549",name:"Sahyadriya Trading India Private Limited",old:"",state:"Tamil Nadu",inc:"2008-09-26",status:"Active",cap:16200000},
  {n:"U25393KL2019PTC110686",name:"Indrayani Chemicals India Private Limited",old:"",state:"Kerala",inc:"2019-08-28",status:"Active",cap:49000000},
  {n:"U41446RJ1996PTC110823",name:"Bluepeak Electricals Private Limited",old:"",state:"Rajasthan",inc:"1996-11-06",status:"Amalgamated",cap:32900000},
  {n:"U82246UP1986PTC110960",name:"Chandika Infra Private Limited",old:"Vasundhra Trading Private Limited",state:"Uttar Pradesh",inc:"1986-11-10",status:"Amalgamated",cap:35400000},
  {n:"U33639UP1993PTC111097",name:"Aarohan Steels Private Limited",old:"Parvatiya Logistics Pvt Ltd",state:"Uttar Pradesh",inc:"1993-11-02",status:"Active",cap:31800000},
  {n:"U29020RJ1998PTC111234",name:"Sahyadriya Healthcare Private Limited",old:"",state:"Rajasthan",inc:"1998-09-09",status:"Under Liquidation",cap:45900000},
  {n:"U67470KL2012PTC111371",name:"Girnar Infra Private Limited",old:"",state:"Kerala",inc:"2012-06-22",status:"Active",cap:29800000},
  {n:"U99971RJ1991PLC111508",name:"Udayan Packaging Limited",old:"",state:"Rajasthan",inc:"1991-08-16",status:"Under Liquidation",cap:47600000},
  {n:"U72092WB2015PTC111645",name:"Parvatiya Agro Private Limited",old:"",state:"West Bengal",inc:"2015-07-04",status:"Amalgamated",cap:29600000},
  {n:"U57887TG1997PTC111782",name:"Udayan Textiles India Private Limited",old:"",state:"Telangana",inc:"1997-03-01",status:"Active",cap:36500000},
  {n:"U71593WB2006PTC111919",name:"Harbourly Foods Private Limited",old:"",state:"West Bengal",inc:"2006-12-07",status:"Active",cap:1800000},
  {n:"U45582DL2000PTC112056",name:"Orchidale Textiles Private Limited",old:"",state:"Delhi",inc:"2000-12-23",status:"Strike Off",cap:24900000},
  {n:"U18201KL2015PLC112193",name:"Quillon Trading Limited",old:"",state:"Kerala",inc:"2015-10-06",status:"Active",cap:7800000},
  {n:"U79530TN2001PTC112330",name:"Chandika Agro Private Limited",old:"Parvatiya Agro Pvt Ltd",state:"Tamil Nadu",inc:"2001-01-01",status:"Active",cap:17700000},
  {n:"U70611TG2018PTC112467",name:"Jaldhara Logistics Private Limited",old:"",state:"Telangana",inc:"2018-04-19",status:"Active",cap:38100000},
  {n:"U97677WB2009PTC112604",name:"Quillon Healthcare Private Limited",old:"",state:"West Bengal",inc:"2009-10-22",status:"Active",cap:20600000},
  {n:"U48857TN2005PTC112741",name:"Vasundhra Chemicals Private Limited",old:"",state:"Tamil Nadu",inc:"2005-09-16",status:"Active",cap:45100000},
  {n:"U43645GJ2005PLC112878",name:"Yashodeep Agro India Limited",old:"",state:"Gujarat",inc:"2005-10-10",status:"Active",cap:31200000},
  {n:"U73449RJ2021PTC113015",name:"Chandika Electricals Private Limited",old:"",state:"Rajasthan",inc:"2021-11-18",status:"Amalgamated",cap:27600000},
  {n:"U74676WB2022PTC113152",name:"Aarohan Chemicals India Private Limited",old:"",state:"West Bengal",inc:"2022-11-05",status:"Active",cap:1400000},
  {n:"U14745KA2000PTC113289",name:"Vasundhra Electricals India Private Limited",old:"",state:"Karnataka",inc:"2000-09-12",status:"Amalgamated",cap:43600000},
  {n:"U21321UP1986PTC113426",name:"Lotusfield Trading Private Limited",old:"",state:"Uttar Pradesh",inc:"1986-04-24",status:"Active",cap:22700000},
  {n:"U63084KA1992PTC113563",name:"Devgiri Textiles Private Limited",old:"",state:"Karnataka",inc:"1992-04-24",status:"Active",cap:28800000},
  {n:"U10581WB2014PLC113700",name:"Westbrooke Trading Limited",old:"",state:"West Bengal",inc:"2014-12-21",status:"Active",cap:39100000},
  {n:"U44247WB2021PTC113837",name:"Lotusfield Trading Private Limited",old:"",state:"West Bengal",inc:"2021-06-20",status:"Active",cap:28300000},
  {n:"U67404TN1997PTC113974",name:"Manthan Infra Private Limited",old:"",state:"Tamil Nadu",inc:"1997-11-15",status:"Active",cap:19700000},
  {n:"U45760DL1987PTC114111",name:"Yashodeep Packaging Private Limited",old:"",state:"Delhi",inc:"1987-05-11",status:"Active",cap:16600000},
  {n:"U42967DL2009PTC114248",name:"Kaveriya Infra India Private Limited",old:"",state:"Delhi",inc:"2009-10-13",status:"Active",cap:31700000},
  {n:"U42723KL2017PTC114385",name:"Westbrooke Foods Private Limited",old:"Vasundhra Healthcare Private Limited",state:"Kerala",inc:"2017-03-23",status:"Active",cap:16500000},
  {n:"U79184TG2002PLC114522",name:"Parvatiya Healthcare Limited",old:"",state:"Telangana",inc:"2002-07-26",status:"Under Liquidation",cap:46000000},
  {n:"U35672MH2006PTC114659",name:"Harbourly Electricals India Private Limited",old:"",state:"Maharashtra",inc:"2006-08-01",status:"Active",cap:16200000},
  {n:"U23118KA1990PLC114796",name:"Harbourly Trading Limited",old:"",state:"Karnataka",inc:"1990-03-17",status:"Active",cap:8200000},
  {n:"U42594TN2009PTC114933",name:"Everline Healthcare Private Limited",old:"Manthan Steels Pvt Ltd",state:"Tamil Nadu",inc:"2009-03-25",status:"Amalgamated",cap:48100000},
  {n:"U51154UP1988PLC115070",name:"Orchidale Chemicals Limited",old:"",state:"Uttar Pradesh",inc:"1988-08-23",status:"Active",cap:12500000},
  {n:"U95186RJ1992PTC115207",name:"Tarangini Foods Private Limited",old:"Lotusfield Healthcare Pvt Ltd",state:"Rajasthan",inc:"1992-11-03",status:"Active",cap:7300000},
  {n:"U47588MH2011PTC115344",name:"Westbrooke Electricals India Private Limited",old:"",state:"Maharashtra",inc:"2011-12-02",status:"Active",cap:39700000},
  {n:"U98412WB1992PTC115481",name:"Parvatiya Steels Private Limited",old:"",state:"West Bengal",inc:"1992-04-23",status:"Active",cap:33100000},
  {n:"U38706TN2009PLC115618",name:"Zephyrus Electricals Limited",old:"",state:"Tamil Nadu",inc:"2009-01-01",status:"Strike Off",cap:10300000},
  {n:"U36166RJ1988PTC115755",name:"Jaldhara Infra (India) Private Limited",old:"",state:"Rajasthan",inc:"1988-11-11",status:"Under Liquidation",cap:2500000},
  {n:"U97647KA2016PTC115892",name:"Quillon Healthcare Private Limited",old:"",state:"Karnataka",inc:"2016-05-07",status:"Strike Off",cap:1100000},
  {n:"U42433UP1990PTC116029",name:"Orchidale Foods Private Limited",old:"Devgiri Software Pvt Ltd",state:"Uttar Pradesh",inc:"1990-05-09",status:"Under Liquidation",cap:8400000},
  {n:"U97378DL2011PLC116166",name:"Parvatiya Infra Limited",old:"",state:"Delhi",inc:"2011-07-10",status:"Active",cap:16000000},
  {n:"U52469TN2007PTC116303",name:"Devgiri Chemicals Private Limited",old:"Udayan Chemicals Pvt Ltd",state:"Tamil Nadu",inc:"2007-07-28",status:"Active",cap:24000000},
  {n:"U37930UP2024PTC116440",name:"Orchidale Software Private Limited",old:"",state:"Uttar Pradesh",inc:"2024-11-20",status:"Active",cap:10600000},
  {n:"U69598RJ2010PLC116577",name:"Parvatiya Infra Limited",old:"Lotusfield Packaging Limited",state:"Rajasthan",inc:"2010-09-13",status:"Active",cap:19000000},
  {n:"U11129GJ2002PTC116714",name:"Orchidale Textiles Private Limited",old:"",state:"Gujarat",inc:"2002-12-19",status:"Active",cap:29300000},
  {n:"U47294WB2019PTC116851",name:"Vasundhra Foods India Private Limited",old:"",state:"West Bengal",inc:"2019-02-25",status:"Under Liquidation",cap:38900000},
  {n:"U99924WB1995PTC116988",name:"Devgiri Infra Private Limited",old:"Rangoliya Chemicals Pvt Ltd",state:"West Bengal",inc:"1995-06-04",status:"Active",cap:37500000},
  {n:"U50278KA2022PLC117125",name:"Girnar Chemicals Limited",old:"",state:"Karnataka",inc:"2022-03-01",status:"Active",cap:28000000},
  {n:"U29988TG1989PTC117262",name:"Girnar Healthcare Private Limited",old:"Tarangini Healthcare Pvt Ltd",state:"Telangana",inc:"1989-05-06",status:"Active",cap:43700000},
  {n:"U14443RJ2010PLC117399",name:"Falconry Chemicals Limited",old:"",state:"Rajasthan",inc:"2010-07-10",status:"Active",cap:15500000},
  {n:"U69439KL2013PTC117536",name:"Vasundhra Healthcare Private Limited",old:"",state:"Kerala",inc:"2013-07-28",status:"Under Liquidation",cap:20200000},
  {n:"U98838TN2007PTC117673",name:"Manthan Agro Private Limited",old:"",state:"Tamil Nadu",inc:"2007-02-06",status:"Amalgamated",cap:14400000},
  {n:"U85502WB1985PTC117810",name:"Parvatiya Textiles Private Limited",old:"",state:"West Bengal",inc:"1985-07-04",status:"Active",cap:12200000},
  {n:"U94447TG1988PTC117947",name:"Everline Infra (India) Private Limited",old:"",state:"Telangana",inc:"1988-02-10",status:"Active",cap:46800000},
  {n:"U70670WB2013PTC118084",name:"Quillon Textiles Private Limited",old:"",state:"West Bengal",inc:"2013-08-02",status:"Active",cap:38700000},
  {n:"U62601MH2000PLC118221",name:"Devgiri Textiles India Limited",old:"",state:"Maharashtra",inc:"2000-04-26",status:"Active",cap:26800000},
  {n:"U91605KA2002PTC118358",name:"Devgiri Logistics India Private Limited",old:"",state:"Karnataka",inc:"2002-10-20",status:"Active",cap:4400000},
  {n:"U38150KA2014PTC118495",name:"Harbourly Steels Private Limited",old:"",state:"Karnataka",inc:"2014-12-10",status:"Amalgamated",cap:24800000},
  {n:"U37990DL2004PTC118632",name:"Lotusfield Textiles Private Limited",old:"",state:"Delhi",inc:"2004-11-15",status:"Amalgamated",cap:33600000},
  {n:"U47141KL1986PTC118769",name:"Zephyrus Trading Private Limited",old:"",state:"Kerala",inc:"1986-09-20",status:"Strike Off",cap:44200000},
  {n:"U48159TN2008PTC118906",name:"Westbrooke Steels Private Limited",old:"",state:"Tamil Nadu",inc:"2008-05-25",status:"Under Liquidation",cap:41100000},
  {n:"U26690KA2015PTC119043",name:"Manthan Software India Private Limited",old:"",state:"Karnataka",inc:"2015-06-21",status:"Active",cap:26300000},
  {n:"U71546RJ2001PTC119180",name:"Harbourly Steels Private Limited",old:"",state:"Rajasthan",inc:"2001-03-08",status:"Amalgamated",cap:7800000},
  {n:"U49748UP2014PTC119317",name:"Girnar Steels India Private Limited",old:"Vasundhra Textiles Private Limited",state:"Uttar Pradesh",inc:"2014-08-19",status:"Strike Off",cap:40100000},
  {n:"U92234UP1995PLC119454",name:"Harbourly Healthcare India Limited",old:"",state:"Uttar Pradesh",inc:"1995-07-26",status:"Active",cap:28000000},
  {n:"U48518UP2016PTC119591",name:"Manthan Foods India Private Limited",old:"",state:"Uttar Pradesh",inc:"2016-01-22",status:"Active",cap:700000},
  {n:"U36884MH2011PTC119728",name:"Nilgirica Agro Private Limited",old:"",state:"Maharashtra",inc:"2011-03-10",status:"Under Liquidation",cap:39000000},
  {n:"U55338UP1985PTC119865",name:"Udayan Electricals Private Limited",old:"",state:"Uttar Pradesh",inc:"1985-03-01",status:"Active",cap:27600000},
  {n:"U86183KA1989PTC120002",name:"Falconry Healthcare India Private Limited",old:"",state:"Karnataka",inc:"1989-12-20",status:"Active",cap:8000000},
  {n:"U63994GJ2001PTC120139",name:"Tarangini Chemicals (India) Private Limited",old:"",state:"Gujarat",inc:"2001-07-15",status:"Active",cap:31200000},
  {n:"U41329DL1998PTC120276",name:"Tarangini Electricals Private Limited",old:"",state:"Delhi",inc:"1998-09-05",status:"Active",cap:29300000},
  {n:"U98966KA1996PLC120413",name:"Yashodeep Chemicals Limited",old:"Parvatiya Healthcare Limited",state:"Karnataka",inc:"1996-02-01",status:"Strike Off",cap:35000000},
  {n:"U51131TN2014PTC120550",name:"Devgiri Infra India Private Limited",old:"",state:"Tamil Nadu",inc:"2014-05-09",status:"Under Liquidation",cap:37800000},
  {n:"U34244WB2018PTC120687",name:"Zephyrus Packaging India Private Limited",old:"",state:"West Bengal",inc:"2018-10-07",status:"Active",cap:26800000},
  {n:"U33420WB1989PTC120824",name:"Westbrooke Textiles Private Limited",old:"",state:"West Bengal",inc:"1989-12-26",status:"Active",cap:6200000},
  {n:"U73577KL2009PTC120961",name:"Tarangini Chemicals (India) Private Limited",old:"",state:"Kerala",inc:"2009-04-28",status:"Active",cap:19800000},
  {n:"U42261UP1988PTC121098",name:"Everline Logistics Private Limited",old:"",state:"Uttar Pradesh",inc:"1988-09-18",status:"Strike Off",cap:9300000},
  {n:"U42415TG2017PTC121235",name:"Westbrooke Packaging Private Limited",old:"",state:"Telangana",inc:"2017-05-03",status:"Strike Off",cap:28600000},
  {n:"U69098MH2014PTC121372",name:"Rangoliya Chemicals Private Limited",old:"",state:"Maharashtra",inc:"2014-10-01",status:"Active",cap:19700000},
  {n:"U22407TN1988PTC121509",name:"Devgiri Logistics Private Limited",old:"",state:"Tamil Nadu",inc:"1988-09-04",status:"Strike Off",cap:34900000},
  {n:"U15596KL1997PTC121646",name:"Orchidale Infra Private Limited",old:"",state:"Kerala",inc:"1997-06-08",status:"Active",cap:20300000},
  {n:"U53661WB1995PLC121783",name:"Harbourly Electricals India Limited",old:"",state:"West Bengal",inc:"1995-11-01",status:"Active",cap:3900000},
  {n:"U42897KA2013PTC121920",name:"Falconry Logistics Private Limited",old:"",state:"Karnataka",inc:"2013-08-28",status:"Active",cap:24200000},
  {n:"U70324KL1998PTC122057",name:"Manthan Infra Private Limited",old:"Quillon Trading Pvt Ltd",state:"Kerala",inc:"1998-12-12",status:"Active",cap:27200000},
  {n:"U86838GJ2023PLC122194",name:"Kaveriya Foods Limited",old:"",state:"Gujarat",inc:"2023-11-07",status:"Under Liquidation",cap:14600000},
  {n:"U97758MH2006PTC122331",name:"Devgiri Chemicals Private Limited",old:"",state:"Maharashtra",inc:"2006-09-27",status:"Amalgamated",cap:34400000},
  {n:"U89543RJ2020PTC122468",name:"Nilgirica Electricals Private Limited",old:"Nilgirica Foods Private Limited",state:"Rajasthan",inc:"2020-08-13",status:"Active",cap:42900000},
  {n:"U58154GJ2000PTC122605",name:"Lotusfield Electricals Private Limited",old:"",state:"Gujarat",inc:"2000-09-27",status:"Under Liquidation",cap:6900000},
  {n:"U37376DL1997PTC122742",name:"Parvatiya Healthcare Private Limited",old:"",state:"Delhi",inc:"1997-11-28",status:"Under Liquidation",cap:17200000},
  {n:"U82332DL2012PLC122879",name:"Yashodeep Infra India Limited",old:"",state:"Delhi",inc:"2012-01-23",status:"Active",cap:1600000},
  {n:"U51297DL1992PTC123016",name:"Manthan Software India Private Limited",old:"",state:"Delhi",inc:"1992-05-17",status:"Active",cap:38600000},
  {n:"U58233WB1995PTC123153",name:"Yashodeep Agro India Private Limited",old:"Rangoliya Packaging Private Limited",state:"West Bengal",inc:"1995-08-23",status:"Strike Off",cap:23900000},
  {n:"U79644KL2024PLC123290",name:"Tarangini Foods Limited",old:"",state:"Kerala",inc:"2024-11-15",status:"Strike Off",cap:48700000},
  {n:"U63509RJ2008PTC123427",name:"Aarohan Infra India Private Limited",old:"",state:"Rajasthan",inc:"2008-06-17",status:"Strike Off",cap:30000000},
  {n:"U66670GJ2020PTC123564",name:"Jaldhara Infra India Private Limited",old:"",state:"Gujarat",inc:"2020-06-02",status:"Strike Off",cap:3400000},
  {n:"U37212GJ2018PTC123701",name:"Vasundhra Infra (India) Private Limited",old:"",state:"Gujarat",inc:"2018-06-27",status:"Strike Off",cap:15900000},
  {n:"U61216RJ2020PTC123838",name:"Udayan Packaging Private Limited",old:"",state:"Rajasthan",inc:"2020-10-27",status:"Active",cap:6800000},
  {n:"U33306WB1994PTC123975",name:"Jaldhara Foods India Private Limited",old:"",state:"West Bengal",inc:"1994-06-07",status:"Amalgamated",cap:26300000},
  {n:"U26090DL2003PTC124112",name:"Aarohan Foods Private Limited",old:"",state:"Delhi",inc:"2003-08-10",status:"Under Liquidation",cap:5000000},
  {n:"U33442TG2006PLC124249",name:"Falconry Steels Limited",old:"",state:"Telangana",inc:"2006-05-24",status:"Strike Off",cap:36500000},
  {n:"U94287MH2006PTC124386",name:"Orchidale Agro Private Limited",old:"",state:"Maharashtra",inc:"2006-12-07",status:"Under Liquidation",cap:2700000},
  {n:"U29338KA2014PTC124523",name:"Zephyrus Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2014-09-15",status:"Active",cap:36000000},
  {n:"U62177TG1996PTC124660",name:"Aarohan Agro Private Limited",old:"",state:"Telangana",inc:"1996-08-06",status:"Amalgamated",cap:9400000},
  {n:"U38073MH1994PTC124797",name:"Lotusfield Software Private Limited",old:"",state:"Maharashtra",inc:"1994-09-20",status:"Active",cap:3000000},
  {n:"U32504WB1995PTC124934",name:"Parvatiya Infra Private Limited",old:"",state:"West Bengal",inc:"1995-08-24",status:"Strike Off",cap:38700000},
  {n:"U84883GJ2013PLC125071",name:"Aarohan Agro Limited",old:"",state:"Gujarat",inc:"2013-06-10",status:"Strike Off",cap:21400000},
  {n:"U10324KL2021PTC125208",name:"Vasundhra Software Private Limited",old:"",state:"Kerala",inc:"2021-10-14",status:"Amalgamated",cap:6000000},
  {n:"U95995MH2011PTC125345",name:"Lotusfield Textiles India Private Limited",old:"",state:"Maharashtra",inc:"2011-02-11",status:"Under Liquidation",cap:49200000},
  {n:"U57268TN2013PTC125482",name:"Nilgirica Infra Private Limited",old:"",state:"Tamil Nadu",inc:"2013-02-18",status:"Active",cap:30000000},
  {n:"U87127GJ2011PTC125619",name:"Indrayani Trading Private Limited",old:"",state:"Gujarat",inc:"2011-03-25",status:"Under Liquidation",cap:25400000},
  {n:"U36240MH2012PTC125756",name:"Manthan Logistics Private Limited",old:"",state:"Maharashtra",inc:"2012-01-07",status:"Amalgamated",cap:12900000},
  {n:"U48034WB2011PTC125893",name:"Harbourly Chemicals India Private Limited",old:"",state:"West Bengal",inc:"2011-10-10",status:"Active",cap:29400000},
  {n:"U18346GJ2013PTC126030",name:"Nilgirica Agro India Private Limited",old:"Jaldhara Healthcare Private Limited",state:"Gujarat",inc:"2013-03-07",status:"Amalgamated",cap:34600000},
  {n:"U66016DL1992PTC126167",name:"Tarangini Textiles Private Limited",old:"",state:"Delhi",inc:"1992-09-01",status:"Active",cap:19800000},
  {n:"U84112MH2011PTC126304",name:"Everline Software India Private Limited",old:"",state:"Maharashtra",inc:"2011-11-04",status:"Active",cap:12600000},
  {n:"U26831RJ2022PTC126441",name:"Bluepeak Software India Private Limited",old:"",state:"Rajasthan",inc:"2022-04-19",status:"Strike Off",cap:3400000},
  {n:"U90022DL2017PTC126578",name:"Lotusfield Healthcare Private Limited",old:"",state:"Delhi",inc:"2017-12-07",status:"Strike Off",cap:39200000},
  {n:"U20269DL1985PTC126715",name:"Yashodeep Agro Private Limited",old:"",state:"Delhi",inc:"1985-12-15",status:"Active",cap:46700000},
  {n:"U26088TG2021PTC126852",name:"Bluepeak Healthcare Private Limited",old:"Everline Steels Private Limited",state:"Telangana",inc:"2021-01-07",status:"Active",cap:15800000},
  {n:"U80135RJ2020PTC126989",name:"Sahyadriya Trading Private Limited",old:"",state:"Rajasthan",inc:"2020-09-17",status:"Amalgamated",cap:17800000},
  {n:"U23730KA2011PTC127126",name:"Devgiri Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2011-02-04",status:"Strike Off",cap:13900000},
  {n:"U99784MH2000PTC127263",name:"Yashodeep Chemicals India Private Limited",old:"",state:"Maharashtra",inc:"2000-01-25",status:"Under Liquidation",cap:33600000},
  {n:"U62781DL1993PTC127400",name:"Rangoliya Logistics Private Limited",old:"",state:"Delhi",inc:"1993-10-02",status:"Active",cap:37400000},
  {n:"U88242GJ1997PTC127537",name:"Yashodeep Packaging Private Limited",old:"",state:"Gujarat",inc:"1997-10-19",status:"Active",cap:22800000},
  {n:"U50539TG2009PTC127674",name:"Rangoliya Healthcare India Private Limited",old:"",state:"Telangana",inc:"2009-04-20",status:"Under Liquidation",cap:4500000},
  {n:"U96072WB1993PTC127811",name:"Westbrooke Infra Private Limited",old:"",state:"West Bengal",inc:"1993-05-13",status:"Active",cap:45000000},
  {n:"U24017WB2005PTC127948",name:"Jaldhara Trading Private Limited",old:"Indrayani Healthcare Private Limited",state:"West Bengal",inc:"2005-06-16",status:"Active",cap:33700000},
  {n:"U24501GJ2001PTC128085",name:"Parvatiya Foods India Private Limited",old:"",state:"Gujarat",inc:"2001-11-26",status:"Active",cap:40500000},
  {n:"U49277UP1986PTC128222",name:"Sahyadriya Infra India Private Limited",old:"",state:"Uttar Pradesh",inc:"1986-07-23",status:"Active",cap:19700000},
  {n:"U90388TN1995PTC128359",name:"Indrayani Agro Private Limited",old:"",state:"Tamil Nadu",inc:"1995-07-19",status:"Active",cap:38600000},
  {n:"U97771WB2000PTC128496",name:"Bluepeak Trading Private Limited",old:"",state:"West Bengal",inc:"2000-01-10",status:"Under Liquidation",cap:12200000},
  {n:"U15982MH2003PTC128633",name:"Devgiri Trading Private Limited",old:"",state:"Maharashtra",inc:"2003-04-15",status:"Under Liquidation",cap:21200000},
  {n:"U23979UP2017PTC128770",name:"Indrayani Healthcare India Private Limited",old:"",state:"Uttar Pradesh",inc:"2017-03-11",status:"Amalgamated",cap:27200000},
  {n:"U69587KA1997PTC128907",name:"Girnar Chemicals India Private Limited",old:"",state:"Karnataka",inc:"1997-12-15",status:"Active",cap:37700000},
  {n:"U97471DL1989PTC129044",name:"Kaveriya Packaging India Private Limited",old:"",state:"Delhi",inc:"1989-02-20",status:"Under Liquidation",cap:26200000},
  {n:"U93599UP2012PTC129181",name:"Orchidale Electricals Private Limited",old:"",state:"Uttar Pradesh",inc:"2012-04-19",status:"Strike Off",cap:19500000},
  {n:"U19826UP2022PTC129318",name:"Aarohan Logistics Private Limited",old:"Westbrooke Healthcare Private Limited",state:"Uttar Pradesh",inc:"2022-07-18",status:"Amalgamated",cap:200000},
  {n:"U17727GJ1991PTC129455",name:"Indrayani Textiles Private Limited",old:"",state:"Gujarat",inc:"1991-04-12",status:"Active",cap:7400000},
  {n:"U50182KA1985PTC129592",name:"Kaveriya Trading Private Limited",old:"",state:"Karnataka",inc:"1985-04-04",status:"Strike Off",cap:14300000},
  {n:"U73435TN2002PTC129729",name:"Bluepeak Foods Private Limited",old:"",state:"Tamil Nadu",inc:"2002-03-11",status:"Active",cap:27400000},
  {n:"U60537GJ1991PTC129866",name:"Sahyadriya Packaging India Private Limited",old:"",state:"Gujarat",inc:"1991-01-04",status:"Strike Off",cap:37500000},
  {n:"U35784DL2016PTC130003",name:"Quillon Agro Private Limited",old:"",state:"Delhi",inc:"2016-06-15",status:"Under Liquidation",cap:20600000},
  {n:"U94503KA2024PTC130140",name:"Zephyrus Healthcare Private Limited",old:"",state:"Karnataka",inc:"2024-12-16",status:"Active",cap:41000000},
  {n:"U56060KL2000PTC130277",name:"Manthan Textiles India Private Limited",old:"",state:"Kerala",inc:"2000-01-02",status:"Amalgamated",cap:21100000},
  {n:"U32060KA1993PTC130414",name:"Parvatiya Trading Private Limited",old:"",state:"Karnataka",inc:"1993-05-17",status:"Strike Off",cap:4000000},
  {n:"U11134TN2000PTC130551",name:"Westbrooke Textiles Private Limited",old:"Quillon Packaging Pvt Ltd",state:"Tamil Nadu",inc:"2000-05-18",status:"Active",cap:21100000},
  {n:"U26723RJ1993PLC130688",name:"Indrayani Chemicals India Limited",old:"",state:"Rajasthan",inc:"1993-03-06",status:"Amalgamated",cap:29800000},
  {n:"U29132KA2018PTC130825",name:"Vasundhra Electricals India Private Limited",old:"",state:"Karnataka",inc:"2018-02-28",status:"Active",cap:48600000},
  {n:"U13967KL2020PTC130962",name:"Indrayani Electricals India Private Limited",old:"",state:"Kerala",inc:"2020-11-17",status:"Active",cap:13100000},
  {n:"U71977RJ1991PTC131099",name:"Indrayani Trading Private Limited",old:"",state:"Rajasthan",inc:"1991-03-12",status:"Under Liquidation",cap:15300000},
  {n:"U42179MH2013PTC131236",name:"Sahyadriya Steels Private Limited",old:"",state:"Maharashtra",inc:"2013-06-08",status:"Strike Off",cap:43800000},
  {n:"U59778KL1992PTC131373",name:"Udayan Chemicals Private Limited",old:"",state:"Kerala",inc:"1992-05-24",status:"Amalgamated",cap:49900000},
  {n:"U59293TG2008PTC131510",name:"Quillon Steels India Private Limited",old:"",state:"Telangana",inc:"2008-09-07",status:"Active",cap:29300000},
  {n:"U92931MH1996PTC131647",name:"Vasundhra Packaging Private Limited",old:"",state:"Maharashtra",inc:"1996-02-17",status:"Active",cap:18900000},
  {n:"U87799RJ2020PLC131784",name:"Girnar Steels Limited",old:"",state:"Rajasthan",inc:"2020-12-11",status:"Strike Off",cap:4900000},
  {n:"U27176KA1989PTC131921",name:"Girnar Textiles India Private Limited",old:"",state:"Karnataka",inc:"1989-08-20",status:"Active",cap:39300000},
  {n:"U68183UP1994PTC132058",name:"Jaldhara Healthcare Private Limited",old:"Indrayani Trading Pvt Ltd",state:"Uttar Pradesh",inc:"1994-07-07",status:"Active",cap:35600000},
  {n:"U16838UP1988PTC132195",name:"Quillon Infra Private Limited",old:"",state:"Uttar Pradesh",inc:"1988-12-17",status:"Amalgamated",cap:8300000},
  {n:"U15437KA2015PLC132332",name:"Everline Steels Limited",old:"",state:"Karnataka",inc:"2015-03-21",status:"Under Liquidation",cap:2900000},
  {n:"U70026RJ2018PTC132469",name:"Manthan Trading India Private Limited",old:"",state:"Rajasthan",inc:"2018-03-18",status:"Active",cap:28900000},
  {n:"U30342KA2021PTC132606",name:"Harbourly Chemicals India Private Limited",old:"Jaldhara Software Private Limited",state:"Karnataka",inc:"2021-04-08",status:"Active",cap:32400000},
  {n:"U21607TG1997PTC132743",name:"Parvatiya Packaging Private Limited",old:"",state:"Telangana",inc:"1997-10-23",status:"Under Liquidation",cap:47700000},
  {n:"U14877WB2011PTC132880",name:"Everline Electricals India Private Limited",old:"",state:"West Bengal",inc:"2011-02-05",status:"Amalgamated",cap:27500000},
  {n:"U11172GJ2007PLC133017",name:"Jaldhara Packaging India Limited",old:"",state:"Gujarat",inc:"2007-01-27",status:"Active",cap:3100000},
  {n:"U93600GJ1999PTC133154",name:"Devgiri Textiles Private Limited",old:"",state:"Gujarat",inc:"1999-04-25",status:"Amalgamated",cap:25500000},
  {n:"U24354DL2019PTC133291",name:"Vasundhra Chemicals Private Limited",old:"",state:"Delhi",inc:"2019-01-15",status:"Active",cap:41000000},
  {n:"U15661DL1994PTC133428",name:"Orchidale Infra Private Limited",old:"",state:"Delhi",inc:"1994-06-17",status:"Strike Off",cap:5300000},
  {n:"U27749GJ2000PTC133565",name:"Aarohan Software Private Limited",old:"Udayan Agro Private Limited",state:"Gujarat",inc:"2000-11-13",status:"Strike Off",cap:10900000},
  {n:"U48354KA2018PTC133702",name:"Lotusfield Packaging Private Limited",old:"",state:"Karnataka",inc:"2018-04-01",status:"Active",cap:6200000},
  {n:"U51717DL2009PTC133839",name:"Jaldhara Agro India Private Limited",old:"",state:"Delhi",inc:"2009-05-10",status:"Active",cap:29400000},
  {n:"U86918MH2013PTC133976",name:"Jaldhara Agro Private Limited",old:"",state:"Maharashtra",inc:"2013-05-11",status:"Under Liquidation",cap:27500000},
  {n:"U17533GJ2012PLC134113",name:"Yashodeep Packaging Limited",old:"",state:"Gujarat",inc:"2012-09-25",status:"Active",cap:12800000},
  {n:"U94425RJ1996PTC134250",name:"Jaldhara Infra Private Limited",old:"",state:"Rajasthan",inc:"1996-02-07",status:"Under Liquidation",cap:24700000},
  {n:"U27588WB2018PTC134387",name:"Kaveriya Chemicals Private Limited",old:"",state:"West Bengal",inc:"2018-09-04",status:"Active",cap:8900000},
  {n:"U25695RJ1996PTC134524",name:"Manthan Healthcare Private Limited",old:"",state:"Rajasthan",inc:"1996-12-19",status:"Active",cap:7400000},
  {n:"U32248DL2004PLC134661",name:"Devgiri Trading Limited",old:"",state:"Delhi",inc:"2004-06-24",status:"Active",cap:24100000},
  {n:"U38652MH2013PTC134798",name:"Parvatiya Textiles India Private Limited",old:"",state:"Maharashtra",inc:"2013-10-26",status:"Strike Off",cap:200000},
  {n:"U77445KL2011PTC134935",name:"Parvatiya Trading Private Limited",old:"",state:"Kerala",inc:"2011-10-19",status:"Amalgamated",cap:24300000},
  {n:"U87942KA2007PLC135072",name:"Harbourly Textiles India Limited",old:"",state:"Karnataka",inc:"2007-05-12",status:"Active",cap:5300000},
  {n:"U12898WB2018PTC135209",name:"Girnar Agro India Private Limited",old:"",state:"West Bengal",inc:"2018-09-02",status:"Active",cap:34100000},
  {n:"U35128RJ1992PTC135346",name:"Jaldhara Infra Private Limited",old:"",state:"Rajasthan",inc:"1992-11-05",status:"Active",cap:35400000},
  {n:"U67246MH2007PTC135483",name:"Aarohan Agro Private Limited",old:"",state:"Maharashtra",inc:"2007-06-20",status:"Active",cap:13900000},
  {n:"U70639DL1991PTC135620",name:"Kaveriya Chemicals India Private Limited",old:"",state:"Delhi",inc:"1991-06-21",status:"Under Liquidation",cap:19800000},
  {n:"U90039GJ1989PTC135757",name:"Kaveriya Software Private Limited",old:"",state:"Gujarat",inc:"1989-03-18",status:"Amalgamated",cap:23100000},
  {n:"U17167UP2001PTC135894",name:"Tarangini Packaging Private Limited",old:"",state:"Uttar Pradesh",inc:"2001-10-25",status:"Amalgamated",cap:1400000},
  {n:"U58578KA1989PTC136031",name:"Devgiri Software Private Limited",old:"",state:"Karnataka",inc:"1989-09-02",status:"Under Liquidation",cap:39300000},
  {n:"U13933MH1991PLC136168",name:"Harbourly Logistics Limited",old:"",state:"Maharashtra",inc:"1991-06-14",status:"Amalgamated",cap:2800000},
  {n:"U27117GJ2000PLC136305",name:"Everline Packaging India Limited",old:"",state:"Gujarat",inc:"2000-06-09",status:"Active",cap:48600000},
  {n:"U64181TN2000PTC136442",name:"Orchidale Agro Private Limited",old:"",state:"Tamil Nadu",inc:"2000-10-01",status:"Strike Off",cap:21100000},
  {n:"U98761KA1993PTC136579",name:"Rangoliya Logistics Private Limited",old:"",state:"Karnataka",inc:"1993-01-09",status:"Under Liquidation",cap:17000000},
  {n:"U20733UP1987PTC136716",name:"Quillon Agro Private Limited",old:"",state:"Uttar Pradesh",inc:"1987-07-21",status:"Under Liquidation",cap:12500000},
  {n:"U83523UP2008PTC136853",name:"Devgiri Agro Private Limited",old:"",state:"Uttar Pradesh",inc:"2008-05-25",status:"Active",cap:1500000},
  {n:"U36867UP2001PLC136990",name:"Udayan Healthcare Limited",old:"",state:"Uttar Pradesh",inc:"2001-07-06",status:"Active",cap:4000000},
  {n:"U30482KA1988PTC137127",name:"Zephyrus Software Private Limited",old:"",state:"Karnataka",inc:"1988-02-06",status:"Amalgamated",cap:3300000},
  {n:"U90804TG1989PTC137264",name:"Everline Chemicals Private Limited",old:"",state:"Telangana",inc:"1989-06-14",status:"Active",cap:200000},
  {n:"U96628UP2019PTC137401",name:"Quillon Steels India Private Limited",old:"",state:"Uttar Pradesh",inc:"2019-09-20",status:"Under Liquidation",cap:5100000},
  {n:"U96459MH2012PTC137538",name:"Zephyrus Infra Private Limited",old:"",state:"Maharashtra",inc:"2012-01-10",status:"Active",cap:1600000},
  {n:"U10105KL2018PLC137675",name:"Manthan Logistics Limited",old:"",state:"Kerala",inc:"2018-02-17",status:"Amalgamated",cap:30300000},
  {n:"U80695UP2020PTC137812",name:"Quillon Chemicals Private Limited",old:"Tarangini Software Pvt Ltd",state:"Uttar Pradesh",inc:"2020-11-03",status:"Active",cap:400000},
  {n:"U37497DL2000PTC137949",name:"Lotusfield Chemicals India Private Limited",old:"Parvatiya Packaging Private Limited",state:"Delhi",inc:"2000-12-06",status:"Under Liquidation",cap:15200000},
  {n:"U73134KA1985PLC138086",name:"Indrayani Logistics Limited",old:"",state:"Karnataka",inc:"1985-01-20",status:"Under Liquidation",cap:18700000},
  {n:"U68150GJ2015PTC138223",name:"Aarohan Electricals India Private Limited",old:"",state:"Gujarat",inc:"2015-09-05",status:"Active",cap:15000000},
  {n:"U86163MH2022PTC138360",name:"Falconry Packaging Private Limited",old:"",state:"Maharashtra",inc:"2022-03-27",status:"Active",cap:36900000},
  {n:"U18229DL2008PLC138497",name:"Lotusfield Trading India Limited",old:"",state:"Delhi",inc:"2008-03-12",status:"Active",cap:300000},
  {n:"U25734RJ2017PTC138634",name:"Kaveriya Textiles Private Limited",old:"",state:"Rajasthan",inc:"2017-02-19",status:"Active",cap:10100000},
  {n:"U53453DL2009PTC138771",name:"Lotusfield Logistics India Private Limited",old:"",state:"Delhi",inc:"2009-10-17",status:"Amalgamated",cap:31800000},
  {n:"U71451TN2007PTC138908",name:"Vasundhra Steels Private Limited",old:"",state:"Tamil Nadu",inc:"2007-01-12",status:"Active",cap:28200000},
  {n:"U17836GJ2005PTC139045",name:"Harbourly Software Private Limited",old:"",state:"Gujarat",inc:"2005-01-11",status:"Active",cap:31800000},
  {n:"U53223KL1998PTC139182",name:"Girnar Software Private Limited",old:"",state:"Kerala",inc:"1998-12-23",status:"Strike Off",cap:11500000},
  {n:"U63063RJ2001PTC139319",name:"Tarangini Software Private Limited",old:"",state:"Rajasthan",inc:"2001-11-25",status:"Strike Off",cap:12300000},
  {n:"U56965RJ2019PTC139456",name:"Bluepeak Textiles Private Limited",old:"Udayan Textiles Private Limited",state:"Rajasthan",inc:"2019-11-04",status:"Active",cap:36100000},
  {n:"U54287WB1991PTC139593",name:"Indrayani Electricals Private Limited",old:"",state:"West Bengal",inc:"1991-08-01",status:"Active",cap:23400000},
  {n:"U23400KL1986PTC139730",name:"Westbrooke Packaging Private Limited",old:"",state:"Kerala",inc:"1986-10-27",status:"Active",cap:24600000},
  {n:"U58638TG1987PTC139867",name:"Sahyadriya Foods Private Limited",old:"Kaveriya Chemicals Private Limited",state:"Telangana",inc:"1987-03-08",status:"Strike Off",cap:33500000},
  {n:"U49872DL1994PTC140004",name:"Falconry Logistics India Private Limited",old:"Girnar Chemicals Private Limited",state:"Delhi",inc:"1994-06-28",status:"Active",cap:43500000},
  {n:"U21066DL2008PTC140141",name:"Bluepeak Steels India Private Limited",old:"",state:"Delhi",inc:"2008-07-17",status:"Under Liquidation",cap:48300000},
  {n:"U42886WB2002PTC140278",name:"Chandika Packaging India Private Limited",old:"",state:"West Bengal",inc:"2002-11-19",status:"Under Liquidation",cap:48700000},
  {n:"U59791RJ2022PTC140415",name:"Parvatiya Software Private Limited",old:"",state:"Rajasthan",inc:"2022-06-09",status:"Active",cap:36000000},
  {n:"U54469UP2010PTC140552",name:"Manthan Electricals India Private Limited",old:"",state:"Uttar Pradesh",inc:"2010-11-24",status:"Under Liquidation",cap:41200000},
  {n:"U85016WB1997PTC140689",name:"Devgiri Packaging Private Limited",old:"",state:"West Bengal",inc:"1997-10-02",status:"Strike Off",cap:15000000},
  {n:"U20628UP2023PTC140826",name:"Quillon Electricals Private Limited",old:"",state:"Uttar Pradesh",inc:"2023-01-08",status:"Under Liquidation",cap:10400000},
  {n:"U81354KA2004PTC140963",name:"Lotusfield Packaging Private Limited",old:"",state:"Karnataka",inc:"2004-06-25",status:"Amalgamated",cap:44000000},
  {n:"U30258TG2003PTC141100",name:"Girnar Foods India Private Limited",old:"",state:"Telangana",inc:"2003-08-17",status:"Active",cap:28700000},
  {n:"U18004TN2023PTC141237",name:"Girnar Infra Private Limited",old:"",state:"Tamil Nadu",inc:"2023-04-02",status:"Under Liquidation",cap:14400000},
  {n:"U92869KA2004PTC141374",name:"Everline Steels India Private Limited",old:"",state:"Karnataka",inc:"2004-03-24",status:"Active",cap:24400000},
  {n:"U27698TG2006PTC141511",name:"Chandika Agro Private Limited",old:"Everline Trading Pvt Ltd",state:"Telangana",inc:"2006-07-26",status:"Under Liquidation",cap:6500000},
  {n:"U88284RJ2019PTC141648",name:"Quillon Chemicals Private Limited",old:"",state:"Rajasthan",inc:"2019-04-13",status:"Under Liquidation",cap:23300000},
  {n:"U43669UP1991PTC141785",name:"Everline Chemicals Private Limited",old:"",state:"Uttar Pradesh",inc:"1991-01-23",status:"Amalgamated",cap:40600000},
  {n:"U17190UP2011PTC141922",name:"Orchidale Infra India Private Limited",old:"",state:"Uttar Pradesh",inc:"2011-04-20",status:"Active",cap:18600000},
  {n:"U85430KL1987PTC142059",name:"Indrayani Healthcare Private Limited",old:"Quillon Textiles Private Limited",state:"Kerala",inc:"1987-12-19",status:"Amalgamated",cap:3000000},
  {n:"U49853GJ1988PTC142196",name:"Bluepeak Packaging India Private Limited",old:"Rangoliya Steels Private Limited",state:"Gujarat",inc:"1988-05-17",status:"Active",cap:24000000},
  {n:"U66525TN1999PTC142333",name:"Jaldhara Textiles Private Limited",old:"",state:"Tamil Nadu",inc:"1999-02-20",status:"Active",cap:46100000},
  {n:"U60724RJ2023PTC142470",name:"Kaveriya Logistics Private Limited",old:"Manthan Infra Private Limited",state:"Rajasthan",inc:"2023-05-23",status:"Amalgamated",cap:40700000},
  {n:"U23387TN1996PLC142607",name:"Falconry Trading Limited",old:"",state:"Tamil Nadu",inc:"1996-01-15",status:"Active",cap:1900000},
  {n:"U91028WB2016PTC142744",name:"Tarangini Textiles Private Limited",old:"",state:"West Bengal",inc:"2016-01-27",status:"Active",cap:19000000},
  {n:"U44194RJ1995PTC142881",name:"Jaldhara Healthcare Private Limited",old:"",state:"Rajasthan",inc:"1995-11-25",status:"Active",cap:18000000},
  {n:"U99803WB2021PTC143018",name:"Quillon Software Private Limited",old:"",state:"West Bengal",inc:"2021-03-14",status:"Active",cap:24100000},
  {n:"U33701WB2020PTC143155",name:"Udayan Electricals Private Limited",old:"",state:"West Bengal",inc:"2020-09-18",status:"Active",cap:24400000},
  {n:"U54976MH1996PTC143292",name:"Quillon Packaging Private Limited",old:"",state:"Maharashtra",inc:"1996-01-27",status:"Active",cap:29100000},
  {n:"U19835RJ2017PTC143429",name:"Indrayani Agro India Private Limited",old:"",state:"Rajasthan",inc:"2017-02-18",status:"Amalgamated",cap:6900000},
  {n:"U33615TN2016PTC143566",name:"Zephyrus Foods Private Limited",old:"",state:"Tamil Nadu",inc:"2016-01-07",status:"Active",cap:43700000},
  {n:"U61927WB1987PTC143703",name:"Sahyadriya Foods Private Limited",old:"",state:"West Bengal",inc:"1987-06-18",status:"Strike Off",cap:2500000},
  {n:"U83575UP2009PTC143840",name:"Kaveriya Chemicals Private Limited",old:"",state:"Uttar Pradesh",inc:"2009-12-08",status:"Active",cap:14500000},
  {n:"U52047DL1997PTC143977",name:"Manthan Chemicals Private Limited",old:"",state:"Delhi",inc:"1997-07-25",status:"Active",cap:18600000},
  {n:"U59649WB2003PTC144114",name:"Tarangini Healthcare Private Limited",old:"",state:"West Bengal",inc:"2003-02-17",status:"Strike Off",cap:42900000},
  {n:"U72894GJ2012PTC144251",name:"Devgiri Trading India Private Limited",old:"",state:"Gujarat",inc:"2012-09-21",status:"Strike Off",cap:21000000},
  {n:"U90728UP2015PTC144388",name:"Tarangini Packaging Private Limited",old:"",state:"Uttar Pradesh",inc:"2015-10-08",status:"Active",cap:10700000},
  {n:"U32625GJ1999PTC144525",name:"Rangoliya Textiles Private Limited",old:"",state:"Gujarat",inc:"1999-06-10",status:"Strike Off",cap:37400000},
  {n:"U48920KL2017PTC144662",name:"Jaldhara Textiles Private Limited",old:"",state:"Kerala",inc:"2017-10-25",status:"Active",cap:2300000},
  {n:"U57465KA2014PTC144799",name:"Lotusfield Chemicals Private Limited",old:"",state:"Karnataka",inc:"2014-04-21",status:"Active",cap:40500000},
  {n:"U30110DL2009PTC144936",name:"Zephyrus Steels Private Limited",old:"",state:"Delhi",inc:"2009-04-23",status:"Active",cap:13800000},
  {n:"U96644TG2011PLC145073",name:"Girnar Trading Limited",old:"Indrayani Steels Limited",state:"Telangana",inc:"2011-12-14",status:"Active",cap:800000},
  {n:"U78609RJ2019PTC145210",name:"Harbourly Electricals Private Limited",old:"",state:"Rajasthan",inc:"2019-09-22",status:"Active",cap:15100000},
  {n:"U23343WB1989PTC145347",name:"Orchidale Software Private Limited",old:"",state:"West Bengal",inc:"1989-05-24",status:"Under Liquidation",cap:12500000},
  {n:"U72470TG1995PTC145484",name:"Aarohan Electricals India Private Limited",old:"",state:"Telangana",inc:"1995-06-02",status:"Amalgamated",cap:34100000},
  {n:"U46621GJ2024PTC145621",name:"Lotusfield Packaging India Private Limited",old:"Jaldhara Textiles Private Limited",state:"Gujarat",inc:"2024-06-18",status:"Active",cap:21600000},
  {n:"U18067UP2010PTC145758",name:"Quillon Steels Private Limited",old:"",state:"Uttar Pradesh",inc:"2010-09-25",status:"Active",cap:38300000},
  {n:"U69669GJ2023PTC145895",name:"Westbrooke Packaging Private Limited",old:"",state:"Gujarat",inc:"2023-04-07",status:"Active",cap:12400000},
  {n:"U64897UP1993PTC146032",name:"Vasundhra Logistics India Private Limited",old:"",state:"Uttar Pradesh",inc:"1993-02-09",status:"Strike Off",cap:7100000},
  {n:"U37637KL1990PTC146169",name:"Orchidale Packaging Private Limited",old:"",state:"Kerala",inc:"1990-06-16",status:"Under Liquidation",cap:47300000},
  {n:"U84345TG1997PLC146306",name:"Girnar Trading India Limited",old:"",state:"Telangana",inc:"1997-03-24",status:"Active",cap:11800000},
  {n:"U77062UP1999PTC146443",name:"Vasundhra Infra Private Limited",old:"",state:"Uttar Pradesh",inc:"1999-02-03",status:"Active",cap:24600000},
  {n:"U27372DL2018PTC146580",name:"Rangoliya Healthcare Private Limited",old:"",state:"Delhi",inc:"2018-12-10",status:"Under Liquidation",cap:28600000},
  {n:"U26741RJ2019PTC146717",name:"Girnar Packaging India Private Limited",old:"",state:"Rajasthan",inc:"2019-11-08",status:"Amalgamated",cap:33700000},
  {n:"U43122DL1989PTC146854",name:"Everline Agro India Private Limited",old:"",state:"Delhi",inc:"1989-01-07",status:"Active",cap:44200000},
  {n:"U66355MH2003PTC146991",name:"Zephyrus Trading India Private Limited",old:"Devgiri Electricals Private Limited",state:"Maharashtra",inc:"2003-05-18",status:"Under Liquidation",cap:31500000},
  {n:"U10886GJ2013PTC147128",name:"Kaveriya Chemicals India Private Limited",old:"",state:"Gujarat",inc:"2013-01-03",status:"Active",cap:41100000},
  {n:"U18082TG1996PTC147265",name:"Harbourly Logistics Private Limited",old:"",state:"Telangana",inc:"1996-07-16",status:"Active",cap:39800000},
  {n:"U62560GJ2000PTC147402",name:"Parvatiya Healthcare Private Limited",old:"",state:"Gujarat",inc:"2000-07-21",status:"Strike Off",cap:26700000},
  {n:"U64626RJ1994PTC147539",name:"Manthan Electricals Private Limited",old:"",state:"Rajasthan",inc:"1994-12-20",status:"Active",cap:21900000},
  {n:"U77309DL1993PLC147676",name:"Tarangini Chemicals Limited",old:"",state:"Delhi",inc:"1993-12-01",status:"Active",cap:6800000},
  {n:"U10578RJ2006PTC147813",name:"Manthan Logistics Private Limited",old:"",state:"Rajasthan",inc:"2006-11-19",status:"Active",cap:14600000},
  {n:"U80127TN2004PTC147950",name:"Indrayani Software Private Limited",old:"",state:"Tamil Nadu",inc:"2004-10-17",status:"Active",cap:2500000},
  {n:"U42962DL1987PTC148087",name:"Harbourly Chemicals Private Limited",old:"",state:"Delhi",inc:"1987-11-16",status:"Active",cap:300000},
  {n:"U93335MH1997PTC148224",name:"Yashodeep Steels Private Limited",old:"",state:"Maharashtra",inc:"1997-07-16",status:"Strike Off",cap:800000},
  {n:"U35214WB2011PLC148361",name:"Udayan Chemicals India Limited",old:"",state:"West Bengal",inc:"2011-08-07",status:"Active",cap:36500000},
  {n:"U84331KA1987PTC148498",name:"Nilgirica Foods Private Limited",old:"",state:"Karnataka",inc:"1987-09-06",status:"Strike Off",cap:40900000},
  {n:"U28442KL2011PTC148635",name:"Falconry Logistics India Private Limited",old:"",state:"Kerala",inc:"2011-11-22",status:"Active",cap:29900000},
  {n:"U77904TG2017PTC148772",name:"Sahyadriya Healthcare Private Limited",old:"",state:"Telangana",inc:"2017-06-06",status:"Active",cap:23300000},
  {n:"U93119GJ2020PTC148909",name:"Zephyrus Healthcare India Private Limited",old:"",state:"Gujarat",inc:"2020-08-04",status:"Active",cap:11400000},
  {n:"U99851RJ1985PTC149046",name:"Parvatiya Electricals Private Limited",old:"",state:"Rajasthan",inc:"1985-11-16",status:"Under Liquidation",cap:35700000},
  {n:"U68826DL1998PTC149183",name:"Chandika Trading Private Limited",old:"",state:"Delhi",inc:"1998-02-07",status:"Active",cap:21100000},
  {n:"U29561TG2021PTC149320",name:"Everline Software India Private Limited",old:"",state:"Telangana",inc:"2021-01-15",status:"Under Liquidation",cap:40500000},
  {n:"U34473GJ1999PLC149457",name:"Sahyadriya Foods India Limited",old:"",state:"Gujarat",inc:"1999-03-23",status:"Active",cap:41800000},
  {n:"U42714GJ2022PTC149594",name:"Westbrooke Textiles India Private Limited",old:"",state:"Gujarat",inc:"2022-04-16",status:"Active",cap:15200000},
  {n:"U66126DL1989PTC149731",name:"Quillon Packaging India Private Limited",old:"",state:"Delhi",inc:"1989-03-06",status:"Strike Off",cap:39800000},
  {n:"U60065GJ2012PTC149868",name:"Udayan Packaging Private Limited",old:"Lotusfield Healthcare Pvt Ltd",state:"Gujarat",inc:"2012-02-28",status:"Under Liquidation",cap:30100000},
  {n:"U22249TG2009PTC150005",name:"Everline Packaging Private Limited",old:"Vasundhra Agro Pvt Ltd",state:"Telangana",inc:"2009-04-02",status:"Under Liquidation",cap:48900000},
  {n:"U59258KL1999PTC150142",name:"Yashodeep Electricals India Private Limited",old:"",state:"Kerala",inc:"1999-11-06",status:"Active",cap:13800000},
  {n:"U58912MH2009PLC150279",name:"Harbourly Agro India Limited",old:"",state:"Maharashtra",inc:"2009-06-28",status:"Amalgamated",cap:34500000},
  {n:"U30070KA2021PLC150416",name:"Rangoliya Foods Limited",old:"",state:"Karnataka",inc:"2021-10-27",status:"Amalgamated",cap:43300000},
  {n:"U99128UP1986PTC150553",name:"Devgiri Chemicals Private Limited",old:"",state:"Uttar Pradesh",inc:"1986-08-08",status:"Under Liquidation",cap:45100000},
  {n:"U20298TN2003PTC150690",name:"Bluepeak Infra India Private Limited",old:"",state:"Tamil Nadu",inc:"2003-10-21",status:"Active",cap:43800000},
  {n:"U15686MH2006PTC150827",name:"Orchidale Steels India Private Limited",old:"Sahyadriya Software Private Limited",state:"Maharashtra",inc:"2006-07-12",status:"Active",cap:25100000},
  {n:"U65809MH2001PTC150964",name:"Devgiri Healthcare Private Limited",old:"",state:"Maharashtra",inc:"2001-09-15",status:"Active",cap:27600000},
  {n:"U53987GJ2022PTC151101",name:"Devgiri Agro India Private Limited",old:"Nilgirica Healthcare Private Limited",state:"Gujarat",inc:"2022-03-15",status:"Under Liquidation",cap:34300000},
  {n:"U49057GJ2016PTC151238",name:"Orchidale Steels Private Limited",old:"",state:"Gujarat",inc:"2016-03-17",status:"Active",cap:33700000},
  {n:"U51533UP2022PTC151375",name:"Everline Software India Private Limited",old:"",state:"Uttar Pradesh",inc:"2022-09-18",status:"Active",cap:18800000},
  {n:"U94351WB2023PLC151512",name:"Vasundhra Software Limited",old:"",state:"West Bengal",inc:"2023-07-22",status:"Strike Off",cap:23900000},
  {n:"U55060GJ1987PTC151649",name:"Everline Agro Private Limited",old:"Manthan Agro Pvt Ltd",state:"Gujarat",inc:"1987-11-18",status:"Strike Off",cap:30400000},
  {n:"U51316GJ2005PLC151786",name:"Harbourly Electricals Limited",old:"",state:"Gujarat",inc:"2005-12-04",status:"Active",cap:29600000},
  {n:"U24343UP2014PTC151923",name:"Parvatiya Packaging Private Limited",old:"",state:"Uttar Pradesh",inc:"2014-08-14",status:"Active",cap:15100000},
  {n:"U51307DL2011PTC152060",name:"Vasundhra Healthcare India Private Limited",old:"",state:"Delhi",inc:"2011-04-25",status:"Amalgamated",cap:42200000},
  {n:"U77027GJ2009PTC152197",name:"Yashodeep Foods India Private Limited",old:"",state:"Gujarat",inc:"2009-02-28",status:"Amalgamated",cap:4900000},
  {n:"U77644KL2022PTC152334",name:"Udayan Healthcare Private Limited",old:"",state:"Kerala",inc:"2022-12-17",status:"Active",cap:12000000},
  {n:"U86370TN2015PTC152471",name:"Yashodeep Foods India Private Limited",old:"Aarohan Foods Pvt Ltd",state:"Tamil Nadu",inc:"2015-08-07",status:"Active",cap:6000000},
  {n:"U70824RJ1986PTC152608",name:"Vasundhra Electricals Private Limited",old:"",state:"Rajasthan",inc:"1986-05-04",status:"Active",cap:26700000},
  {n:"U54185TN2012PLC152745",name:"Yashodeep Agro Limited",old:"",state:"Tamil Nadu",inc:"2012-10-17",status:"Active",cap:500000},
  {n:"U40377MH1996PTC152882",name:"Tarangini Packaging Private Limited",old:"",state:"Maharashtra",inc:"1996-12-27",status:"Active",cap:18000000},
  {n:"U72647TN2003PTC153019",name:"Quillon Trading Private Limited",old:"",state:"Tamil Nadu",inc:"2003-01-24",status:"Under Liquidation",cap:11300000},
  {n:"U75793GJ2012PTC153156",name:"Orchidale Steels Private Limited",old:"",state:"Gujarat",inc:"2012-06-18",status:"Amalgamated",cap:41300000},
  {n:"U63232DL2013PTC153293",name:"Kaveriya Electricals Private Limited",old:"Orchidale Logistics Pvt Ltd",state:"Delhi",inc:"2013-09-19",status:"Under Liquidation",cap:7400000},
  {n:"U45725KA2023PLC153430",name:"Jaldhara Electricals Limited",old:"",state:"Karnataka",inc:"2023-11-11",status:"Strike Off",cap:18000000},
  {n:"U29080UP1998PTC153567",name:"Orchidale Software Private Limited",old:"",state:"Uttar Pradesh",inc:"1998-09-05",status:"Active",cap:13100000},
  {n:"U71110UP1997PTC153704",name:"Parvatiya Software Private Limited",old:"",state:"Uttar Pradesh",inc:"1997-02-28",status:"Under Liquidation",cap:33000000},
  {n:"U31713TG2013PTC153841",name:"Udayan Healthcare Private Limited",old:"",state:"Telangana",inc:"2013-12-15",status:"Amalgamated",cap:5900000},
  {n:"U90331WB2002PLC153978",name:"Harbourly Textiles India Limited",old:"",state:"West Bengal",inc:"2002-02-14",status:"Amalgamated",cap:11600000},
  {n:"U21877DL1996PLC154115",name:"Nilgirica Textiles Limited",old:"Harbourly Infra Limited",state:"Delhi",inc:"1996-08-17",status:"Active",cap:11000000},
  {n:"U17782DL2020PTC154252",name:"Tarangini Steels Private Limited",old:"",state:"Delhi",inc:"2020-02-24",status:"Active",cap:12000000},
  {n:"U48161TG1999PTC154389",name:"Sahyadriya Textiles Private Limited",old:"Zephyrus Textiles Pvt Ltd",state:"Telangana",inc:"1999-11-02",status:"Strike Off",cap:28100000},
  {n:"U52013DL2011PTC154526",name:"Zephyrus Electricals Private Limited",old:"",state:"Delhi",inc:"2011-07-23",status:"Strike Off",cap:15000000},
  {n:"U49399DL2014PTC154663",name:"Westbrooke Steels Private Limited",old:"",state:"Delhi",inc:"2014-02-28",status:"Active",cap:44800000},
  {n:"U75622MH2000PTC154800",name:"Everline Steels Private Limited",old:"Vasundhra Software Pvt Ltd",state:"Maharashtra",inc:"2000-12-05",status:"Active",cap:27700000},
  {n:"U89024DL1997PTC154937",name:"Tarangini Textiles India Private Limited",old:"",state:"Delhi",inc:"1997-02-25",status:"Strike Off",cap:34700000},
  {n:"U22375DL1995PLC155074",name:"Falconry Steels Limited",old:"",state:"Delhi",inc:"1995-09-25",status:"Active",cap:8400000},
  {n:"U48178TN2017PTC155211",name:"Manthan Textiles Private Limited",old:"",state:"Tamil Nadu",inc:"2017-11-26",status:"Amalgamated",cap:40200000},
  {n:"U36548UP1993PTC155348",name:"Kaveriya Trading Private Limited",old:"Rangoliya Steels Pvt Ltd",state:"Uttar Pradesh",inc:"1993-05-02",status:"Active",cap:48000000},
  {n:"U83597KA1990PTC155485",name:"Vasundhra Chemicals Private Limited",old:"",state:"Karnataka",inc:"1990-01-16",status:"Active",cap:12100000},
  {n:"U89020GJ2020PTC155622",name:"Indrayani Foods Private Limited",old:"",state:"Gujarat",inc:"2020-03-15",status:"Active",cap:17400000},
  {n:"U78359TG1985PTC155759",name:"Rangoliya Trading Private Limited",old:"",state:"Telangana",inc:"1985-01-05",status:"Active",cap:33600000},
  {n:"U76004KA2023PTC155896",name:"Tarangini Steels India Private Limited",old:"",state:"Karnataka",inc:"2023-05-12",status:"Active",cap:19300000},
  {n:"U68176GJ1988PTC156033",name:"Sahyadriya Textiles India Private Limited",old:"",state:"Gujarat",inc:"1988-03-13",status:"Amalgamated",cap:34100000},
  {n:"U92318TN2014PTC156170",name:"Bluepeak Logistics India Private Limited",old:"",state:"Tamil Nadu",inc:"2014-03-02",status:"Amalgamated",cap:11300000},
  {n:"U92650GJ2013PTC156307",name:"Kaveriya Software Private Limited",old:"",state:"Gujarat",inc:"2013-12-24",status:"Active",cap:8900000},
  {n:"U43087GJ2000PTC156444",name:"Tarangini Agro Private Limited",old:"Manthan Foods Pvt Ltd",state:"Gujarat",inc:"2000-03-12",status:"Amalgamated",cap:24800000},
  {n:"U96968TN1999PTC156581",name:"Aarohan Logistics India Private Limited",old:"",state:"Tamil Nadu",inc:"1999-06-05",status:"Active",cap:4700000},
  {n:"U61171KL2018PTC156718",name:"Everline Textiles India Private Limited",old:"",state:"Kerala",inc:"2018-04-04",status:"Amalgamated",cap:13800000},
  {n:"U21285UP1992PTC156855",name:"Orchidale Electricals (India) Private Limited",old:"",state:"Uttar Pradesh",inc:"1992-09-14",status:"Active",cap:4900000},
  {n:"U53916TG1986PTC156992",name:"Jaldhara Agro Private Limited",old:"",state:"Telangana",inc:"1986-01-24",status:"Active",cap:700000},
  {n:"U98736TG2000PTC157129",name:"Manthan Logistics Private Limited",old:"Harbourly Trading Pvt Ltd",state:"Telangana",inc:"2000-12-05",status:"Active",cap:32800000},
  {n:"U15726GJ2024PTC157266",name:"Lotusfield Agro Private Limited",old:"Rangoliya Steels Private Limited",state:"Gujarat",inc:"2024-11-08",status:"Under Liquidation",cap:14100000},
  {n:"U40932UP2011PTC157403",name:"Udayan Logistics Private Limited",old:"",state:"Uttar Pradesh",inc:"2011-02-13",status:"Active",cap:12300000},
  {n:"U59928MH2024PTC157540",name:"Girnar Steels Private Limited",old:"",state:"Maharashtra",inc:"2024-01-22",status:"Amalgamated",cap:5600000},
  {n:"U67635DL2004PTC157677",name:"Bluepeak Software Private Limited",old:"",state:"Delhi",inc:"2004-10-19",status:"Active",cap:45900000},
  {n:"U71724WB2016PTC157814",name:"Yashodeep Healthcare Private Limited",old:"",state:"West Bengal",inc:"2016-01-17",status:"Active",cap:16500000},
  {n:"U32719MH1985PTC157951",name:"Devgiri Infra Private Limited",old:"",state:"Maharashtra",inc:"1985-04-09",status:"Under Liquidation",cap:400000},
  {n:"U48506KL2005PTC158088",name:"Chandika Electricals Private Limited",old:"",state:"Kerala",inc:"2005-09-06",status:"Active",cap:46500000},
  {n:"U93293UP1990PTC158225",name:"Jaldhara Healthcare Private Limited",old:"Yashodeep Logistics Pvt Ltd",state:"Uttar Pradesh",inc:"1990-10-17",status:"Strike Off",cap:32000000},
  {n:"U57492WB1988PTC158362",name:"Tarangini Logistics India Private Limited",old:"Zephyrus Logistics Pvt Ltd",state:"West Bengal",inc:"1988-02-25",status:"Active",cap:20200000},
  {n:"U63545DL2023PTC158499",name:"Quillon Agro India Private Limited",old:"",state:"Delhi",inc:"2023-01-04",status:"Under Liquidation",cap:36000000},
  {n:"U94639MH2013PTC158636",name:"Nilgirica Packaging Private Limited",old:"",state:"Maharashtra",inc:"2013-12-13",status:"Amalgamated",cap:35800000},
  {n:"U64651DL1994PTC158773",name:"Parvatiya Steels Private Limited",old:"",state:"Delhi",inc:"1994-07-28",status:"Active",cap:37500000},
  {n:"U51928TN2003PTC158910",name:"Yashodeep Software India Private Limited",old:"",state:"Tamil Nadu",inc:"2003-01-25",status:"Amalgamated",cap:5400000},
  {n:"U92036DL1992PTC159047",name:"Harbourly Steels India Private Limited",old:"",state:"Delhi",inc:"1992-11-26",status:"Amalgamated",cap:32700000},
  {n:"U84481UP1999PTC159184",name:"Westbrooke Healthcare Private Limited",old:"",state:"Uttar Pradesh",inc:"1999-02-24",status:"Active",cap:22400000},
  {n:"U68226KL1999PTC159321",name:"Falconry Trading Private Limited",old:"",state:"Kerala",inc:"1999-09-13",status:"Active",cap:8600000},
  {n:"U17280KA2007PTC159458",name:"Chandika Healthcare Private Limited",old:"",state:"Karnataka",inc:"2007-03-15",status:"Strike Off",cap:21800000},
  {n:"U59980TN1990PTC159595",name:"Chandika Electricals India Private Limited",old:"",state:"Tamil Nadu",inc:"1990-01-11",status:"Amalgamated",cap:42100000},
  {n:"U67848KL2024PTC159732",name:"Zephyrus Steels Private Limited",old:"",state:"Kerala",inc:"2024-09-14",status:"Active",cap:40100000},
  {n:"U53389TG2014PTC159869",name:"Yashodeep Healthcare India Private Limited",old:"Lotusfield Software Pvt Ltd",state:"Telangana",inc:"2014-08-06",status:"Strike Off",cap:6500000},
  {n:"U91787TN1987PTC160006",name:"Zephyrus Chemicals India Private Limited",old:"",state:"Tamil Nadu",inc:"1987-11-09",status:"Active",cap:46300000},
  {n:"U99653UP1997PTC160143",name:"Chandika Software Private Limited",old:"",state:"Uttar Pradesh",inc:"1997-06-05",status:"Active",cap:18800000},
  {n:"U15732RJ1988PTC160280",name:"Bluepeak Foods Private Limited",old:"",state:"Rajasthan",inc:"1988-02-24",status:"Under Liquidation",cap:22300000},
  {n:"U56674RJ1991PTC160417",name:"Indrayani Chemicals Private Limited",old:"",state:"Rajasthan",inc:"1991-04-06",status:"Active",cap:11100000},
  {n:"U71287TN1999PLC160554",name:"Udayan Agro (India) Limited",old:"",state:"Tamil Nadu",inc:"1999-08-11",status:"Active",cap:28900000},
  {n:"U42544RJ2007PTC160691",name:"Yashodeep Foods Private Limited",old:"",state:"Rajasthan",inc:"2007-12-20",status:"Active",cap:45000000},
  {n:"U16054DL2019PTC160828",name:"Westbrooke Chemicals Private Limited",old:"",state:"Delhi",inc:"2019-11-18",status:"Active",cap:22600000},
  {n:"U42591UP2003PTC160965",name:"Quillon Logistics Private Limited",old:"Falconry Electricals Private Limited",state:"Uttar Pradesh",inc:"2003-03-24",status:"Active",cap:34700000},
  {n:"U81513WB1996PTC161102",name:"Aarohan Infra (India) Private Limited",old:"",state:"West Bengal",inc:"1996-03-23",status:"Active",cap:25500000},
  {n:"U96193UP2022PTC161239",name:"Kaveriya Electricals Private Limited",old:"",state:"Uttar Pradesh",inc:"2022-09-07",status:"Active",cap:400000},
  {n:"U86644WB2004PTC161376",name:"Yashodeep Textiles Private Limited",old:"",state:"West Bengal",inc:"2004-11-21",status:"Active",cap:32900000},
  {n:"U45197TN1989PTC161513",name:"Quillon Steels Private Limited",old:"Harbourly Agro Pvt Ltd",state:"Tamil Nadu",inc:"1989-04-11",status:"Active",cap:11000000},
  {n:"U66002MH2011PTC161650",name:"Kaveriya Trading Private Limited",old:"",state:"Maharashtra",inc:"2011-08-08",status:"Under Liquidation",cap:36500000},
  {n:"U26229MH2020PTC161787",name:"Harbourly Foods Private Limited",old:"",state:"Maharashtra",inc:"2020-09-11",status:"Amalgamated",cap:19800000},
  {n:"U52871TN2019PTC161924",name:"Falconry Packaging Private Limited",old:"",state:"Tamil Nadu",inc:"2019-12-10",status:"Under Liquidation",cap:46000000},
  {n:"U98873UP2015PTC162061",name:"Vasundhra Textiles Private Limited",old:"",state:"Uttar Pradesh",inc:"2015-05-23",status:"Strike Off",cap:2600000},
  {n:"U33749TN1987PTC162198",name:"Girnar Steels Private Limited",old:"",state:"Tamil Nadu",inc:"1987-12-11",status:"Active",cap:7700000},
  {n:"U96730KL2011PTC162335",name:"Rangoliya Textiles Private Limited",old:"",state:"Kerala",inc:"2011-10-25",status:"Active",cap:15700000},
  {n:"U13260RJ2016PTC162472",name:"Quillon Chemicals Private Limited",old:"",state:"Rajasthan",inc:"2016-07-28",status:"Active",cap:33100000},
  {n:"U41337KA2002PTC162609",name:"Chandika Steels Private Limited",old:"",state:"Karnataka",inc:"2002-08-11",status:"Active",cap:31400000},
  {n:"U94127WB2014PTC162746",name:"Westbrooke Software Private Limited",old:"",state:"West Bengal",inc:"2014-04-05",status:"Strike Off",cap:8100000},
  {n:"U72119DL2022PTC162883",name:"Harbourly Logistics Private Limited",old:"",state:"Delhi",inc:"2022-09-19",status:"Strike Off",cap:43200000},
  {n:"U69134MH2015PTC163020",name:"Zephyrus Software Private Limited",old:"Udayan Software Pvt Ltd",state:"Maharashtra",inc:"2015-06-04",status:"Active",cap:31900000},
  {n:"U16289UP1994PTC163157",name:"Manthan Chemicals Private Limited",old:"",state:"Uttar Pradesh",inc:"1994-07-21",status:"Active",cap:46600000},
  {n:"U47388UP2007PTC163294",name:"Kaveriya Steels Private Limited",old:"Harbourly Packaging Private Limited",state:"Uttar Pradesh",inc:"2007-10-13",status:"Amalgamated",cap:5900000},
  {n:"U79601GJ1996PLC163431",name:"Lotusfield Chemicals (India) Limited",old:"Devgiri Chemicals Limited",state:"Gujarat",inc:"1996-09-08",status:"Active",cap:47100000},
  {n:"U64535TN2022PTC163568",name:"Yashodeep Software India Private Limited",old:"",state:"Tamil Nadu",inc:"2022-03-20",status:"Active",cap:41500000},
  {n:"U28700RJ2014PTC163705",name:"Girnar Trading Private Limited",old:"",state:"Rajasthan",inc:"2014-06-25",status:"Strike Off",cap:8800000},
  {n:"U77207UP1990PTC163842",name:"Indrayani Foods Private Limited",old:"Quillon Foods Private Limited",state:"Uttar Pradesh",inc:"1990-07-20",status:"Amalgamated",cap:26200000},
  {n:"U70390KA1988PTC163979",name:"Westbrooke Foods (India) Private Limited",old:"Quillon Agro Private Limited",state:"Karnataka",inc:"1988-01-09",status:"Amalgamated",cap:16200000},
  {n:"U36960RJ1996PTC164116",name:"Orchidale Textiles India Private Limited",old:"",state:"Rajasthan",inc:"1996-04-02",status:"Active",cap:26700000},
  {n:"U70674RJ1993PTC164253",name:"Indrayani Agro India Private Limited",old:"",state:"Rajasthan",inc:"1993-01-22",status:"Active",cap:48900000},
  {n:"U97756TG1995PTC164390",name:"Kaveriya Packaging India Private Limited",old:"",state:"Telangana",inc:"1995-12-26",status:"Strike Off",cap:44400000},
  {n:"U54583KL1989PTC164527",name:"Vasundhra Infra Private Limited",old:"",state:"Kerala",inc:"1989-02-12",status:"Strike Off",cap:26500000},
  {n:"U74393MH2013PTC164664",name:"Orchidale Chemicals India Private Limited",old:"",state:"Maharashtra",inc:"2013-04-11",status:"Active",cap:21800000},
  {n:"U31544KL1991PLC164801",name:"Parvatiya Electricals India Limited",old:"",state:"Kerala",inc:"1991-07-14",status:"Active",cap:5000000},
  {n:"U87565DL2019PTC164938",name:"Falconry Agro India Private Limited",old:"Nilgirica Logistics Private Limited",state:"Delhi",inc:"2019-02-04",status:"Active",cap:3600000},
  {n:"U46920DL2013PLC165075",name:"Udayan Agro India Limited",old:"",state:"Delhi",inc:"2013-04-14",status:"Active",cap:7700000},
  {n:"U88166TG2004PTC165212",name:"Indrayani Textiles (India) Private Limited",old:"",state:"Telangana",inc:"2004-02-01",status:"Active",cap:37800000},
  {n:"U97283DL1995PTC165349",name:"Udayan Steels Private Limited",old:"",state:"Delhi",inc:"1995-01-23",status:"Strike Off",cap:1900000},
  {n:"U68654KA1998PTC165486",name:"Manthan Foods India Private Limited",old:"",state:"Karnataka",inc:"1998-08-10",status:"Active",cap:17200000},
  {n:"U80723TN2002PTC165623",name:"Indrayani Packaging India Private Limited",old:"",state:"Tamil Nadu",inc:"2002-01-01",status:"Active",cap:40800000},
  {n:"U80190KA2024PTC165760",name:"Kaveriya Trading Private Limited",old:"",state:"Karnataka",inc:"2024-10-02",status:"Active",cap:36700000},
  {n:"U84360KL2007PTC165897",name:"Vasundhra Chemicals Private Limited",old:"",state:"Kerala",inc:"2007-08-18",status:"Active",cap:31600000},
  {n:"U64138RJ2006PTC166034",name:"Quillon Infra Private Limited",old:"",state:"Rajasthan",inc:"2006-05-09",status:"Strike Off",cap:42800000},
  {n:"U81194KL2021PLC166171",name:"Lotusfield Steels Limited",old:"",state:"Kerala",inc:"2021-08-18",status:"Amalgamated",cap:46400000},
  {n:"U19068TN2023PTC166308",name:"Vasundhra Textiles India Private Limited",old:"",state:"Tamil Nadu",inc:"2023-03-15",status:"Active",cap:5500000},
  {n:"U49302KL1994PLC166445",name:"Aarohan Electricals India Limited",old:"",state:"Kerala",inc:"1994-08-26",status:"Amalgamated",cap:35600000},
  {n:"U39453GJ1997PTC166582",name:"Orchidale Chemicals Private Limited",old:"",state:"Gujarat",inc:"1997-01-16",status:"Strike Off",cap:19000000},
  {n:"U61553KL1999PLC166719",name:"Falconry Infra India Limited",old:"",state:"Kerala",inc:"1999-04-24",status:"Active",cap:9500000},
  {n:"U98433RJ2019PTC166856",name:"Lotusfield Agro Private Limited",old:"",state:"Rajasthan",inc:"2019-05-28",status:"Active",cap:2400000},
  {n:"U17988DL1997PTC166993",name:"Aarohan Steels Private Limited",old:"",state:"Delhi",inc:"1997-04-04",status:"Active",cap:49200000},
  {n:"U53191MH2017PTC167130",name:"Yashodeep Healthcare India Private Limited",old:"",state:"Maharashtra",inc:"2017-11-16",status:"Amalgamated",cap:36100000},
  {n:"U93577TG2008PTC167267",name:"Falconry Trading India Private Limited",old:"",state:"Telangana",inc:"2008-12-08",status:"Active",cap:34600000},
  {n:"U31132MH1999PTC167404",name:"Rangoliya Chemicals Private Limited",old:"",state:"Maharashtra",inc:"1999-03-04",status:"Amalgamated",cap:26300000},
  {n:"U89670UP1998PTC167541",name:"Indrayani Electricals Private Limited",old:"Vasundhra Packaging Private Limited",state:"Uttar Pradesh",inc:"1998-04-22",status:"Active",cap:16000000},
  {n:"U83648DL2019PTC167678",name:"Zephyrus Textiles Private Limited",old:"",state:"Delhi",inc:"2019-01-26",status:"Strike Off",cap:43400000},
  {n:"U25735TG2009PTC167815",name:"Udayan Chemicals India Private Limited",old:"Orchidale Trading Private Limited",state:"Telangana",inc:"2009-02-28",status:"Active",cap:45000000},
  {n:"U12678GJ2013PTC167952",name:"Yashodeep Healthcare (India) Private Limited",old:"",state:"Gujarat",inc:"2013-04-22",status:"Amalgamated",cap:42200000},
  {n:"U32942KA1989PTC168089",name:"Bluepeak Foods Private Limited",old:"",state:"Karnataka",inc:"1989-02-08",status:"Active",cap:12100000},
  {n:"U26974MH2011PTC168226",name:"Yashodeep Steels India Private Limited",old:"",state:"Maharashtra",inc:"2011-09-05",status:"Active",cap:13500000},
  {n:"U49388TG1992PTC168363",name:"Devgiri Infra India Private Limited",old:"",state:"Telangana",inc:"1992-08-25",status:"Strike Off",cap:18200000},
  {n:"U30439MH2002PTC168500",name:"Aarohan Foods Private Limited",old:"",state:"Maharashtra",inc:"2002-05-15",status:"Under Liquidation",cap:22500000},
  {n:"U82483KL1990PLC168637",name:"Parvatiya Foods Limited",old:"",state:"Kerala",inc:"1990-03-17",status:"Under Liquidation",cap:21700000},
  {n:"U83978KL2015PTC168774",name:"Girnar Textiles Private Limited",old:"",state:"Kerala",inc:"2015-02-17",status:"Strike Off",cap:26700000},
  {n:"U32547RJ2023PTC168911",name:"Yashodeep Chemicals Private Limited",old:"Sahyadriya Infra Private Limited",state:"Rajasthan",inc:"2023-09-26",status:"Active",cap:1600000},
  {n:"U52197KA2009PTC169048",name:"Udayan Textiles India Private Limited",old:"Indrayani Foods Private Limited",state:"Karnataka",inc:"2009-03-17",status:"Amalgamated",cap:45700000},
  {n:"U33735DL1986PTC169185",name:"Jaldhara Textiles Private Limited",old:"",state:"Delhi",inc:"1986-01-04",status:"Active",cap:35900000},
  {n:"U88539RJ1998PTC169322",name:"Udayan Packaging Private Limited",old:"",state:"Rajasthan",inc:"1998-06-02",status:"Under Liquidation",cap:30900000},
  {n:"U75574TN2011PLC169459",name:"Parvatiya Healthcare India Limited",old:"",state:"Tamil Nadu",inc:"2011-05-23",status:"Active",cap:5900000},
  {n:"U28295RJ2014PTC169596",name:"Indrayani Chemicals Private Limited",old:"",state:"Rajasthan",inc:"2014-12-16",status:"Active",cap:31100000},
  {n:"U80635KL2019PTC169733",name:"Vasundhra Healthcare Private Limited",old:"Harbourly Electricals Pvt Ltd",state:"Kerala",inc:"2019-10-05",status:"Active",cap:36300000},
  {n:"U17563RJ1992PTC169870",name:"Jaldhara Steels Private Limited",old:"",state:"Rajasthan",inc:"1992-12-19",status:"Active",cap:19800000},
  {n:"U47042GJ2023PTC170007",name:"Westbrooke Packaging India Private Limited",old:"",state:"Gujarat",inc:"2023-11-06",status:"Active",cap:17100000},
  {n:"U71702UP2017PLC170144",name:"Indrayani Infra India Limited",old:"Jaldhara Healthcare Limited",state:"Uttar Pradesh",inc:"2017-07-26",status:"Active",cap:16500000},
  {n:"U56766TG2018PTC170281",name:"Udayan Software Private Limited",old:"",state:"Telangana",inc:"2018-07-23",status:"Active",cap:19900000},
  {n:"U13791DL2006PTC170418",name:"Falconry Packaging India Private Limited",old:"",state:"Delhi",inc:"2006-01-21",status:"Active",cap:13600000},
  {n:"U39604KA2014PTC170555",name:"Orchidale Packaging India Private Limited",old:"",state:"Karnataka",inc:"2014-03-11",status:"Under Liquidation",cap:8200000},
  {n:"U54574UP2006PTC170692",name:"Falconry Logistics India Private Limited",old:"",state:"Uttar Pradesh",inc:"2006-05-17",status:"Active",cap:4400000},
  {n:"U49764DL2015PTC170829",name:"Yashodeep Agro Private Limited",old:"",state:"Delhi",inc:"2015-12-26",status:"Active",cap:2400000},
  {n:"U24572WB2003PTC170966",name:"Devgiri Electricals Private Limited",old:"",state:"West Bengal",inc:"2003-09-27",status:"Active",cap:31900000},
  {n:"U36578TG1987PTC171103",name:"Parvatiya Agro India Private Limited",old:"",state:"Telangana",inc:"1987-07-17",status:"Active",cap:30400000},
  {n:"U74859KA2005PLC171240",name:"Chandika Logistics Limited",old:"",state:"Karnataka",inc:"2005-03-11",status:"Amalgamated",cap:7500000},
  {n:"U46570DL2021PTC171377",name:"Girnar Textiles Private Limited",old:"",state:"Delhi",inc:"2021-06-20",status:"Active",cap:45800000},
  {n:"U59879KL2008PTC171514",name:"Westbrooke Chemicals Private Limited",old:"",state:"Kerala",inc:"2008-05-10",status:"Active",cap:8800000},
  {n:"U55625WB2012PLC171651",name:"Chandika Logistics Limited",old:"",state:"West Bengal",inc:"2012-07-08",status:"Active",cap:33500000},
  {n:"U53158WB1994PTC171788",name:"Girnar Healthcare Private Limited",old:"",state:"West Bengal",inc:"1994-06-02",status:"Active",cap:48200000},
  {n:"U13682UP2005PLC171925",name:"Orchidale Foods Limited",old:"",state:"Uttar Pradesh",inc:"2005-11-14",status:"Strike Off",cap:35200000},
  {n:"U52419TN2023PLC172062",name:"Chandika Trading Limited",old:"",state:"Tamil Nadu",inc:"2023-05-21",status:"Active",cap:29100000},
  {n:"U44070UP2023PTC172199",name:"Vasundhra Steels Private Limited",old:"Manthan Electricals Private Limited",state:"Uttar Pradesh",inc:"2023-11-07",status:"Active",cap:12300000},
  {n:"U41312GJ2012PTC172336",name:"Lotusfield Foods Private Limited",old:"Udayan Electricals Private Limited",state:"Gujarat",inc:"2012-05-21",status:"Under Liquidation",cap:10700000},
  {n:"U43824KA2019PTC172473",name:"Vasundhra Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2019-04-11",status:"Active",cap:25400000},
  {n:"U41206RJ2018PTC172610",name:"Everline Electricals Private Limited",old:"",state:"Rajasthan",inc:"2018-03-17",status:"Active",cap:18800000},
  {n:"U79927TG2015PTC172747",name:"Westbrooke Steels India Private Limited",old:"",state:"Telangana",inc:"2015-09-15",status:"Active",cap:43200000},
  {n:"U47416MH2018PLC172884",name:"Nilgirica Steels Limited",old:"",state:"Maharashtra",inc:"2018-02-20",status:"Active",cap:11100000},
  {n:"U39765UP1992PTC173021",name:"Harbourly Textiles Private Limited",old:"",state:"Uttar Pradesh",inc:"1992-03-02",status:"Active",cap:36100000},
  {n:"U33914MH2021PTC173158",name:"Sahyadriya Electricals Private Limited",old:"",state:"Maharashtra",inc:"2021-08-08",status:"Strike Off",cap:46800000},
  {n:"U59870MH2010PTC173295",name:"Quillon Steels India Private Limited",old:"",state:"Maharashtra",inc:"2010-03-09",status:"Active",cap:1900000},
  {n:"U81496TG1999PTC173432",name:"Rangoliya Textiles Private Limited",old:"",state:"Telangana",inc:"1999-09-03",status:"Active",cap:37500000},
  {n:"U22731TN2017PLC173569",name:"Udayan Steels Limited",old:"Falconry Software Limited",state:"Tamil Nadu",inc:"2017-11-16",status:"Active",cap:14400000},
  {n:"U86225WB2009PTC173706",name:"Bluepeak Infra Private Limited",old:"",state:"West Bengal",inc:"2009-10-24",status:"Amalgamated",cap:6300000},
  {n:"U33383KA2020PTC173843",name:"Orchidale Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2020-10-16",status:"Active",cap:16400000},
  {n:"U17177GJ1985PTC173980",name:"Tarangini Electricals India Private Limited",old:"Girnar Foods Pvt Ltd",state:"Gujarat",inc:"1985-04-01",status:"Amalgamated",cap:9500000},
  {n:"U82121TN2018PTC174117",name:"Devgiri Chemicals Private Limited",old:"",state:"Tamil Nadu",inc:"2018-01-25",status:"Active",cap:35100000},
  {n:"U81729KA1991PTC174254",name:"Parvatiya Chemicals Private Limited",old:"",state:"Karnataka",inc:"1991-01-04",status:"Active",cap:42400000},
  {n:"U60232MH1985PTC174391",name:"Udayan Foods Private Limited",old:"",state:"Maharashtra",inc:"1985-06-20",status:"Under Liquidation",cap:28300000},
  {n:"U73067MH2021PTC174528",name:"Rangoliya Agro India Private Limited",old:"",state:"Maharashtra",inc:"2021-11-26",status:"Active",cap:9900000},
  {n:"U97818GJ1987PTC174665",name:"Everline Agro Private Limited",old:"",state:"Gujarat",inc:"1987-05-27",status:"Under Liquidation",cap:29500000},
  {n:"U67253KL2000PLC174802",name:"Sahyadriya Agro Limited",old:"",state:"Kerala",inc:"2000-07-08",status:"Active",cap:11000000},
  {n:"U35034KL2015PTC174939",name:"Kaveriya Infra Private Limited",old:"",state:"Kerala",inc:"2015-02-26",status:"Under Liquidation",cap:49900000},
  {n:"U80484KL2003PTC175076",name:"Udayan Agro Private Limited",old:"",state:"Kerala",inc:"2003-06-07",status:"Active",cap:3300000},
  {n:"U60933GJ1991PTC175213",name:"Everline Textiles (India) Private Limited",old:"",state:"Gujarat",inc:"1991-04-09",status:"Active",cap:15500000},
  {n:"U15537DL2021PTC175350",name:"Sahyadriya Steels Private Limited",old:"",state:"Delhi",inc:"2021-03-04",status:"Under Liquidation",cap:38000000},
  {n:"U95914UP2005PLC175487",name:"Indrayani Textiles (India) Limited",old:"",state:"Uttar Pradesh",inc:"2005-01-11",status:"Amalgamated",cap:15400000},
  {n:"U81184RJ1997PLC175624",name:"Lotusfield Steels Limited",old:"",state:"Rajasthan",inc:"1997-05-14",status:"Active",cap:49900000},
  {n:"U42931RJ2008PTC175761",name:"Manthan Logistics India Private Limited",old:"",state:"Rajasthan",inc:"2008-06-11",status:"Amalgamated",cap:11800000},
  {n:"U76073DL2005PTC175898",name:"Orchidale Healthcare India Private Limited",old:"Westbrooke Chemicals Private Limited",state:"Delhi",inc:"2005-12-17",status:"Strike Off",cap:1400000},
  {n:"U73928TG1996PTC176035",name:"Kaveriya Steels Private Limited",old:"",state:"Telangana",inc:"1996-08-24",status:"Amalgamated",cap:49300000},
  {n:"U20168UP2022PTC176172",name:"Girnar Logistics India Private Limited",old:"Westbrooke Trading Private Limited",state:"Uttar Pradesh",inc:"2022-12-05",status:"Strike Off",cap:6600000},
  {n:"U11167MH2022PTC176309",name:"Everline Logistics Private Limited",old:"",state:"Maharashtra",inc:"2022-10-17",status:"Active",cap:1700000},
  {n:"U62416MH2003PTC176446",name:"Harbourly Chemicals India Private Limited",old:"",state:"Maharashtra",inc:"2003-04-08",status:"Active",cap:3500000},
  {n:"U79363DL2021PTC176583",name:"Yashodeep Chemicals Private Limited",old:"",state:"Delhi",inc:"2021-12-12",status:"Under Liquidation",cap:23800000},
  {n:"U70567UP2022PTC176720",name:"Chandika Textiles India Private Limited",old:"",state:"Uttar Pradesh",inc:"2022-05-01",status:"Amalgamated",cap:41100000},
  {n:"U86806TN2019PTC176857",name:"Vasundhra Packaging India Private Limited",old:"Everline Agro Private Limited",state:"Tamil Nadu",inc:"2019-10-15",status:"Active",cap:13800000},
  {n:"U92391RJ2004PTC176994",name:"Indrayani Chemicals Private Limited",old:"Lotusfield Steels Pvt Ltd",state:"Rajasthan",inc:"2004-08-10",status:"Amalgamated",cap:22200000},
  {n:"U89253WB2024PTC177131",name:"Parvatiya Trading (India) Private Limited",old:"",state:"West Bengal",inc:"2024-09-10",status:"Strike Off",cap:7800000},
  {n:"U34593KL2000PTC177268",name:"Manthan Agro India Private Limited",old:"",state:"Kerala",inc:"2000-02-11",status:"Strike Off",cap:600000},
  {n:"U45900GJ1986PLC177405",name:"Orchidale Logistics India Limited",old:"Parvatiya Textiles Limited",state:"Gujarat",inc:"1986-10-05",status:"Under Liquidation",cap:39700000},
  {n:"U60298KA1989PTC177542",name:"Indrayani Infra India Private Limited",old:"",state:"Karnataka",inc:"1989-07-26",status:"Active",cap:29300000},
  {n:"U59802GJ1987PTC177679",name:"Chandika Trading Private Limited",old:"",state:"Gujarat",inc:"1987-07-11",status:"Under Liquidation",cap:30800000},
  {n:"U55246UP2014PLC177816",name:"Sahyadriya Steels India Limited",old:"",state:"Uttar Pradesh",inc:"2014-02-12",status:"Strike Off",cap:40200000},
  {n:"U45284KA1992PLC177953",name:"Jaldhara Software Limited",old:"Parvatiya Foods Limited",state:"Karnataka",inc:"1992-08-17",status:"Active",cap:14200000},
  {n:"U82471KL2017PTC178090",name:"Bluepeak Trading India Private Limited",old:"",state:"Kerala",inc:"2017-03-27",status:"Under Liquidation",cap:45400000},
  {n:"U28050GJ2000PTC178227",name:"Rangoliya Chemicals Private Limited",old:"Indrayani Healthcare Private Limited",state:"Gujarat",inc:"2000-06-03",status:"Under Liquidation",cap:45200000},
  {n:"U49503GJ2005PTC178364",name:"Devgiri Healthcare Private Limited",old:"Parvatiya Foods Private Limited",state:"Gujarat",inc:"2005-09-07",status:"Active",cap:11600000},
  {n:"U28743DL2016PLC178501",name:"Zephyrus Electricals India Limited",old:"",state:"Delhi",inc:"2016-03-12",status:"Active",cap:6600000},
  {n:"U96869UP1985PTC178638",name:"Parvatiya Packaging India Private Limited",old:"Aarohan Foods Pvt Ltd",state:"Uttar Pradesh",inc:"1985-05-25",status:"Active",cap:5400000},
  {n:"U72407GJ2001PTC178775",name:"Sahyadriya Foods Private Limited",old:"",state:"Gujarat",inc:"2001-01-09",status:"Under Liquidation",cap:33700000},
  {n:"U83181KL2017PTC178912",name:"Bluepeak Steels Private Limited",old:"",state:"Kerala",inc:"2017-06-13",status:"Active",cap:25700000},
  {n:"U75758GJ2022PTC179049",name:"Everline Chemicals (India) Private Limited",old:"",state:"Gujarat",inc:"2022-07-28",status:"Active",cap:19500000},
  {n:"U80286UP1986PTC179186",name:"Udayan Steels India Private Limited",old:"Rangoliya Logistics Private Limited",state:"Uttar Pradesh",inc:"1986-01-28",status:"Active",cap:8400000},
  {n:"U10262TG1989PTC179323",name:"Quillon Steels Private Limited",old:"",state:"Telangana",inc:"1989-12-10",status:"Under Liquidation",cap:15500000},
  {n:"U54312TN2010PTC179460",name:"Orchidale Steels (India) Private Limited",old:"",state:"Tamil Nadu",inc:"2010-06-07",status:"Active",cap:19200000},
  {n:"U75012KL1992PLC179597",name:"Bluepeak Agro Limited",old:"",state:"Kerala",inc:"1992-11-28",status:"Amalgamated",cap:36500000},
  {n:"U81469RJ2021PTC179734",name:"Sahyadriya Infra India Private Limited",old:"",state:"Rajasthan",inc:"2021-03-18",status:"Active",cap:16000000},
  {n:"U56181UP1985PTC179871",name:"Nilgirica Packaging Private Limited",old:"Manthan Healthcare Pvt Ltd",state:"Uttar Pradesh",inc:"1985-07-25",status:"Amalgamated",cap:48600000},
  {n:"U91585RJ2016PTC180008",name:"Vasundhra Steels India Private Limited",old:"",state:"Rajasthan",inc:"2016-01-05",status:"Active",cap:2600000},
  {n:"U56425UP2021PTC180145",name:"Harbourly Foods Private Limited",old:"",state:"Uttar Pradesh",inc:"2021-12-12",status:"Active",cap:17000000},
  {n:"U35068KA2008PTC180282",name:"Tarangini Chemicals Private Limited",old:"",state:"Karnataka",inc:"2008-08-10",status:"Under Liquidation",cap:31600000},
  {n:"U88446RJ1997PTC180419",name:"Yashodeep Agro Private Limited",old:"",state:"Rajasthan",inc:"1997-07-24",status:"Active",cap:16600000},
  {n:"U24342WB1990PLC180556",name:"Yashodeep Foods Limited",old:"Harbourly Electricals Limited",state:"West Bengal",inc:"1990-07-03",status:"Under Liquidation",cap:1300000},
  {n:"U94166RJ1997PTC180693",name:"Rangoliya Textiles Private Limited",old:"",state:"Rajasthan",inc:"1997-07-21",status:"Active",cap:24900000},
  {n:"U40733RJ1986PTC180830",name:"Vasundhra Agro Private Limited",old:"",state:"Rajasthan",inc:"1986-05-16",status:"Strike Off",cap:24900000},
  {n:"U17006TN2015PTC180967",name:"Nilgirica Steels India Private Limited",old:"Bluepeak Chemicals Pvt Ltd",state:"Tamil Nadu",inc:"2015-06-27",status:"Strike Off",cap:47800000},
  {n:"U38567GJ1992PLC181104",name:"Manthan Infra Limited",old:"",state:"Gujarat",inc:"1992-04-13",status:"Active",cap:17500000},
  {n:"U62592UP1985PTC181241",name:"Westbrooke Steels Private Limited",old:"",state:"Uttar Pradesh",inc:"1985-12-21",status:"Amalgamated",cap:15200000},
  {n:"U25671UP2001PTC181378",name:"Westbrooke Infra India Private Limited",old:"Rangoliya Infra Private Limited",state:"Uttar Pradesh",inc:"2001-02-23",status:"Active",cap:4400000},
  {n:"U64234WB1998PTC181515",name:"Chandika Textiles Private Limited",old:"",state:"West Bengal",inc:"1998-01-04",status:"Active",cap:4200000},
  {n:"U48131KA2018PTC181652",name:"Chandika Textiles Private Limited",old:"",state:"Karnataka",inc:"2018-11-04",status:"Active",cap:45300000},
  {n:"U28346DL1997PTC181789",name:"Falconry Software India Private Limited",old:"",state:"Delhi",inc:"1997-03-11",status:"Active",cap:12100000},
  {n:"U72868GJ2008PLC181926",name:"Devgiri Healthcare India Limited",old:"Yashodeep Infra Limited",state:"Gujarat",inc:"2008-03-25",status:"Amalgamated",cap:9000000},
  {n:"U33535DL1998PTC182063",name:"Falconry Software Private Limited",old:"",state:"Delhi",inc:"1998-02-05",status:"Active",cap:35900000}
];

/* ================= FUSE SETUP (with fallback) ================= */
const HAS_FUSE = typeof Fuse !== "undefined";
let fuse = null;

function initFuse() {
  if (!HAS_FUSE) return;
  fuse = new Fuse(COMPANIES, {
    includeScore: true,
    threshold: 0.4,
    ignoreLocation: true,
    minMatchCharLength: 2,
    keys: [
      { name: "name", weight: 0.7 },
      { name: "old",  weight: 0.2 },
      { name: "n",    weight: 0.1 }
    ]
  });
}
initFuse();

/* ================= HELPERS ================= */
const $ = id => document.getElementById(id);
function esc(s){return (s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function norm(s){return (s||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();}
function hl(text,q){
  if(!q) return esc(text);
  const tokens = norm(q).split(" ").filter(t=>t.length>1);
  let out = esc(text);
  for(const t of tokens){
    const re = new RegExp("("+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig");
    out = out.replace(re,"<mark>$1</mark>");
  }
  return out;
}
function badgeClass(status){
  const s = status.toLowerCase();
  if(s.includes("active")) return "active";
  if(s.includes("strike")) return "strike";
  if(s.includes("amalgam")) return "amalgamated";
  if(s.includes("liquidation")) return "liquidation";
  return "";
}
function money(n){
  if(n>=10000000) return "₹"+(n/10000000).toFixed(2).replace(/\.00$/,"")+" Cr";
  if(n>=100000)   return "₹"+(n/100000).toFixed(2).replace(/\.00$/,"")+" L";
  return "₹"+n.toLocaleString("en-IN");
}

/* ================= FALLBACK SEARCH (used only if Fuse unavailable) ================= */
function fallbackSearch(q){
  const nq = norm(q);
  if(!nq) return COMPANIES;
  return COMPANIES.filter(c =>
    norm(c.name).includes(nq) ||
    norm(c.old).includes(nq)  ||
    norm(c.n).includes(nq)
  );
}

/* ================= STATE ================= */
const qEl=$("q"), stateEl=$("state"), statusEl=$("status"),
      listEl=$("list"), countEl=$("count"), clearEl=$("clear"),
      resetEl=$("reset"), downloadEl=$("download"), chipsEl=$("chips");

// populate filters
const states=[...new Set(COMPANIES.map(c=>c.state))].sort();
const statuses=[...new Set(COMPANIES.map(c=>c.status))].sort();
states.forEach(s=>{const o=document.createElement("option");o.value=s;o.textContent=s;stateEl.appendChild(o);});
statuses.forEach(s=>{const o=document.createElement("option");o.value=s;o.textContent=s;statusEl.appendChild(o);});

/* ================= RENDER ================= */
function getResults(q,st,su){
  let base;
  if(q){
    if(HAS_FUSE && fuse){
      base = fuse.search(q).map(r=>r.item);
    } else {
      base = fallbackSearch(q);
    }
  } else {
    base = COMPANIES.slice();
  }
  return base.filter(c=>{
    if(st && c.state!==st) return false;
    if(su && c.status!==su) return false;
    return true;
  });
}

function renderChips(q,st,su){
  const chips = [];
  if(q) chips.push(`<span class="chip">“${esc(q)}” <button data-clear="q" aria-label="Remove search">✕</button></span>`);
  if(st) chips.push(`<span class="chip">${esc(st)} <button data-clear="state" aria-label="Remove state filter">✕</button></span>`);
  if(su) chips.push(`<span class="chip">${esc(su)} <button data-clear="status" aria-label="Remove status filter">✕</button></span>`);
  chipsEl.innerHTML = chips.join("");
  chipsEl.querySelectorAll("button[data-clear]").forEach(b=>{
    b.onclick = () => {
      const k = b.dataset.clear;
      if(k==="q") qEl.value="";
      if(k==="state") stateEl.value="";
      if(k==="status") statusEl.value="";
      render();
    };
  });
}

function render(){
  const q = qEl.value.trim();
  const st = stateEl.value, su = statusEl.value;
  const results = getResults(q,st,su);

  // count
  if(!q && !st && !su){
    countEl.innerHTML = `Showing all <strong>${COMPANIES.length}</strong> companies`;
  } else if(results.length===0){
    countEl.innerHTML = `No matches`;
  } else {
    countEl.innerHTML = `Showing <strong>${results.length}</strong> of ${COMPANIES.length} companies`
      + (q ? ` for “${esc(q)}”` : "");
  }

  clearEl.style.display = q ? "block" : "none";
  renderChips(q,st,su);

  // empty state
  if(results.length===0){
    const tips = [];
    if(HAS_FUSE && fuse && q){
      const near = fuse.search(q).slice(0,3)
        .map(r=>r.item.name.split(" ").slice(0,2).join(" "));
      near.forEach(t=>{ if(!tips.includes(t)) tips.push(t); });
    }
    listEl.innerHTML = `
      <div class="empty">
        <h3>No companies match your search</h3>
        <p>Try fewer words, check the spelling, or search by company number.</p>
        ${tips.length ? `<div class="tips">${tips.map(t=>`<span class="tip">${esc(t)}</span>`).join("")}</div>` : ""}
      </div>`;
    listEl.querySelectorAll(".tip").forEach(el=>{
      el.onclick = () => { qEl.value = el.textContent; render(); };
    });
    return;
  }

  listEl.innerHTML = results.map(c=>`
    <div class="card">
      <div>
        <p class="name">${hl(c.name,q)}</p>
        <p class="number">${hl(c.n,q)}</p>
        ${c.old ? `<p class="oldname">Formerly <span>${hl(c.old,q)}</span></p>` : ""}
        <div class="facts">
          <span><b>State:</b> ${esc(c.state)}</span>
          <span><b>Incorporated:</b> ${esc(c.inc)}</span>
          <span><b>Paid-up:</b> ${money(c.cap)}</span>
        </div>
      </div>
      <div><span class="badge ${badgeClass(c.status)}">${esc(c.status)}</span></div>
    </div>
  `).join("");
}

/* ================= CSV DOWNLOAD ================= */
function downloadCSV(){
  const header = "company_number,name,old_name,state,incorporated,status,paid_up_capital_inr";
  const rows = COMPANIES.map(c=>[c.n,c.name,c.old,c.state,c.inc,c.status,c.cap]
    .map(v=>`"${String(v).replace(/"/g,'""')}"`).join(","));
  const csv = header + "\n" + rows.join("\n");
  const blob = new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  downloadEl.href = url;
  downloadEl.download = "companies.csv";
}

/* ================= URL SYNC ================= */
function readURL(){
  const p = new URLSearchParams(location.search);
  if(p.get("q")) qEl.value = p.get("q");
  if(p.get("state")) stateEl.value = p.get("state");
  if(p.get("status")) statusEl.value = p.get("status");
}
function writeURL(){
  const p = new URLSearchParams();
  if(qEl.value.trim()) p.set("q", qEl.value.trim());
  if(stateEl.value) p.set("state", stateEl.value);
  if(statusEl.value) p.set("status", statusEl.value);
  const qs = p.toString();
  const url = location.pathname + (qs ? "?"+qs : "");
  history.replaceState(null, "", url);
}

/* ================= EVENTS ================= */
let t;
qEl.addEventListener("input", ()=>{
  clearTimeout(t);
  t = setTimeout(()=>{ render(); writeURL(); }, 120);
});
stateEl.addEventListener("change", ()=>{ render(); writeURL(); });
statusEl.addEventListener("change", ()=>{ render(); writeURL(); });
clearEl.addEventListener("click", ()=>{ qEl.value=""; render(); writeURL(); qEl.focus(); });
resetEl.addEventListener("click", ()=>{ qEl.value=""; stateEl.value=""; statusEl.value=""; render(); writeURL(); });
downloadEl.addEventListener("click", downloadCSV);

document.addEventListener("keydown", e=>{
  if(e.key==="/" && document.activeElement!==qEl){ e.preventDefault(); qEl.focus(); }
  if(e.key==="Escape" && document.activeElement===qEl){ qEl.value=""; render(); writeURL(); }
});

/* ================= BOOT ================= */
readURL();
render();
</script>
</body>
</html>

Now the steps — from zero to GitHub Pages live link
Follow these exactly, in order. Don't skip.

STEP 1 — Save the file on your computer
Windows:
- Open Notepad.
- Paste the entire code above.
- File → Save As
- Set Save as type = All Files (.) ← important
- File name: index.html
- Create a folder first: on Desktop → right-click → New → Folder → name it filesure-search
- Save into Desktop/filesure-search/index.html

Mac:
- Open TextEdit → Format → Make Plain Text
- Paste code
- File → Save → name index.html → into a new folder filesure-search on Desktop

Test it:
- Double-click index.html
- Browser opens
- Bottom line must say "Showing all 600 companies"
- Type bluepeak → filters
- Type blupak → still finds Bluepeak (fuzzy)
- Type zzzzzz → empty state with suggestions

If count ≠ 600 → stop and tell me. Don't proceed.

STEP 2 — Create a free GitHub account (skip if you have one)
- Go to https://github.com/signup
- Enter email, password, username
- Verify email
- Tell me your username when done — I'll use it in the exact URLs below

STEP 3 — Create the repository
- Go to https://github.com/new
- Repository name: filesure-search
- Public ← must be public
- Don't check "Add a README" (we'll add files manually)
- Click Create repository

You'll see a page with setup instructions. Ignore them — we'll use the upload button.

STEP 4 — Upload index.html to the repo
On the repo page:
- Click "uploading an existing file" (blue link in the middle)
- Drag your index.html file from your Desktop folder into the browser
- Wait for the file to appear
- In Commit changes box at the bottom:- Message: Add company search page
- Click green Commit changes button

✅ Your index.html is now on GitHub.

STEP 5 — Create the ai-chats folder
The brief requires an ai-chats folder with .md files of your AI conversations.
- On the repo page, click Add file → Create new file
- In the Name your file box, type: ai-chats/.gitkeep- That's a folder ai-chats with an empty file .gitkeep inside it
- Scroll down → Commit changes → Commit changes

Now you have an ai-chats/ folder. You'll add .md files to it next.

STEP 6 — Export this chat as a .md file
You need to save this conversation (and any other AI chats you had) as Markdown files.
Easiest method — copy and paste manually:
- Open this chat in your browser
- Select your messages + my replies (Ctrl+A or Cmd+A)
- Copy (Ctrl+C / Cmd+C)
- Open Notepad / TextEdit (plain text)
- Paste
- File → Save As- Name: chat-1.md
- Type: All Files
- Save into a local folder (e.g., Desktop/filesure-search/ai-chats/chat-1.md)

Alternative — browser extension (faster, cleaner):
- Install a chat-export extension (search your browser store for "ChatGPT to Markdown" or "Claude export")
- Click the extension → Export → save .md file

Either way — the file must show your own messages in full. Open the .md in Notepad and check your questions are there. If they're missing → don't submit, redo.
Repeat for any other AI chats you had about this project. Save as chat-2.md, chat-3.md, etc.

STEP 7 — Upload the ai-chats files to GitHub
- On your repo, click into the ai-chats folder
- Click Add file → Upload files
- Drag your chat-1.md, chat-2.md files in
- Commit changes → Commit changes

✅ Now the repo has index.html + ai-chats/*.md.

STEP 8 — Enable GitHub Pages (this gives you the live link)
- On your repo page, click Settings (top menu)
- In the left sidebar, click Pages
- Under Source:- Branch: select main (or master)
- Folder: keep / (root)
- Click Save
- Wait 1–2 minutes, then refresh the page
- You'll see at the top: "Your site is live at https://YOUR-USERNAME.github.io/filesure-search/"

That URL is your live link. Open it in a new tab — it should show the search page with 600 companies.

STEP 9 — Verify the live link works for anyone
Open your live link in an incognito/private window. It should load normally. If it loads → ✅ anyone in the world can see it.
Test these in the live link:
- bluepeak → filters
- blupak → still finds Bluepeak
- zzzzzz → empty state with suggestions
- State dropdown → filters
- Status dropdown → filters
- Download CSV button → downloads companies.csv

If all work → your submission item #1 (live link) is done.

STEP 10 — Your submission checklist
Before you send work to FileSure:
#	Item	Where	Status	
1	Live link	https://YOUR-USERNAME.github.io/filesure-search/	✅	
2	GitHub repo	https://github.com/YOUR-USERNAME/filesure-search	✅	
3	AI chats	ai-chats/ folder in repo, .md files, your messages visible	✅	
4	Video	5–10 min, screen + camera, talk naturally	⏳ you still need to record	

What to say in the video (bullet points — don't read as script)
- "This is my company search page. Let me show you how it works."
- Open the live link. Type bluepeak. Show filter. Type blupak. Show fuzzy search.
- "I used Fuse.js for fuzzy matching because hand-rolling Levenshtein is error-prone. I weighted name highest, then old name, then company number."
- "I kept everything in a single HTML file — no React, no build step — because this is one search page. A framework would add complexity without user benefit."
- "When I asked AI for the first version, it gave me a hand-rolled fuzzy matcher. That had edge cases — it missed 'Blupak' vs 'Bluepeak'. I switched to Fuse.js and the fallback means even if the CDN is blocked, the page still works."
- "One thing AI got wrong: it suggested fetch('companies.csv') which breaks when you open the file locally. I kept the data embedded instead."
- "On mobile it collapses to one column — let me show you." (resize browser or open on phone)

⚠️ Final warnings
- Verify 600 count before submitting. If off, tell me and I'll fix the embedded array.
- Test the live link in incognito — that's the only real proof it works for the interviewer.
- AI chat .md files must show your messages — open them and check. If your messages are missing, redo the export.
- The video is required. Without it, the project is not reviewed.
- Don't read a script in the video. The brief says they'll reject script-read videos.

Tell me your GitHub username
Send me your GitHub username and I'll:
- Write out the exact URLs with your username filled in
- Give you the exact repository link and live link to test
- Confirm the exact ai-chats/ structure

Go ahead — paste your GitHub username and I'll finish the last bits with your exact URLs.

You:
all 7 features enabled

DeepSeek:
✅ All 7 features enabled — final confirmation
Here's exactly what's in your index.html right now and how each feature works. All 7 from the brief are covered:
#	Feature (from brief)	Status	How it works in your file	
1	Find by name, old name, or company number — even with a spelling mistake	✅	Fuse.js with weighted keys: name (0.7) > old name (0.2) > number (0.1). Threshold 0.4. Fallback to simple includes() if CDN blocked.	
2	Show enough to tell two similar companies apart	✅	Each card shows: name, company number, former name, state, incorporation date, paid-up capital, status badge. Two "Bluepeak Trading" cards are distinguished by state + number + status.	
3	Filter by state and status	✅	Two dropdowns populated from the data. Combine with search. Active filters shown as removable chips.	
4	Clear "nothing matches" + what to try next	✅	Empty state with message + clickable suggestions from Fuse's nearest matches.	
5	Download the company list (CSV)	✅	"⬇ Download CSV" button builds companies.csv from the data and downloads it.	
6	Works on phone and laptop	✅	CSS media query at 640px — cards stack to one column, filters go full-width.	
7	Publish online (free host)	✅	GitHub Pages steps given — permanent link at https://YOUR-USERNAME.github.io/filesure-search/.	

Bonus features (safe, no risk):
- Debounced search (120ms)
- URL sync (?q=bluepeak shareable)
- / to focus, Esc to clear
- Filter chips with remove buttons
- Accessibility labels + focus outlines
- Fuse.js fallback so the page never breaks even if CDN fails

⚠️ One thing I still need from you
You said you'd give me your GitHub username. I need it to finish the last bits with your exact URLs:
- Your repo link: https://github.com/YOUR-USERNAME/filesure-search
- Your live link: https://YOUR-USERNAME.github.io/filesure-search/
- Exact click-by-click steps using your username

Paste your GitHub username now and I'll write out the final deployment section with your real URLs filled in — then you can go from file → live link in one straight line.

You:
full html code with features enabled

DeepSeek:
Complete index.html — all 7 features enabled
Copy everything below and save as index.html.

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Company Search · FileSure</title>
<meta name="description" content="Search 600 Indian companies by name, old name, or company number.">
<style>
  :root {
    --bg:#f7f8fa; --card:#fff; --ink:#111827; --muted:#6b7280;
    --line:#e5e7eb; --brand:#1d4ed8; --brand-soft:#eef2ff;
    --ok:#047857; --ok-soft:#ecfdf5; --warn:#b45309; --warn-soft:#fffbeb;
    --danger:#b91c1c; --danger-soft:#fef2f2; --radius:12px;
  }
  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}
  body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
    background:var(--bg);color:var(--ink);line-height:1.5;-webkit-font-smoothing:antialiased;}
  .wrap{max-width:1080px;margin:0 auto;padding:20px 16px 60px;}
  header{padding:24px 0 8px;}
  .brand{display:flex;align-items:center;gap:10px;font-weight:700;font-size:15px;color:var(--brand);}
  .brand .dot{width:10px;height:10px;border-radius:50%;background:var(--brand);}
  h1{font-size:28px;line-height:1.2;margin:14px 0 6px;letter-spacing:-0.02em;}
  .sub{color:var(--muted);font-size:15px;margin:0 0 20px;max-width:640px;}
  .search-box{position:relative;}
  .search-box input{width:100%;padding:16px 48px;font-size:17px;border:1.5px solid var(--line);
    border-radius:var(--radius);background:var(--card);color:var(--ink);outline:none;
    transition:border-color .15s,box-shadow .15s;}
  .search-box input:focus{border-color:var(--brand);box-shadow:0 0 0 4px rgba(29,78,216,.12);}
  .search-box .icon{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:18px;pointer-events:none;}
  .search-box .clear{position:absolute;right:10px;top:50%;transform:translateY(-50%);border:none;background:transparent;
    color:var(--muted);font-size:18px;cursor:pointer;padding:6px 10px;border-radius:8px;display:none;}
  .search-box .clear:hover{background:var(--bg);color:var(--ink);}
  .search-box .clear:focus{outline:2px solid var(--brand);outline-offset:2px;}
  .filters{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 4px;}
  .filters select{padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);
    color:var(--ink);font-size:14px;outline:none;cursor:pointer;min-width:150px;}
  .filters select:focus{border-color:var(--brand);}
  .filters .reset{padding:10px 14px;border:1.5px solid var(--line);border-radius:10px;background:transparent;
    color:var(--muted);font-size:14px;cursor:pointer;}
  .filters .reset:hover{color:var(--ink);border-color:#cbd5e1;}
  .filters .reset:focus{outline:2px solid var(--brand);outline-offset:2px;}
  .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
  .chip{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;padding:4px 10px;border-radius:999px;
    background:var(--brand-soft);color:var(--brand);font-weight:500;}
  .chip button{border:none;background:transparent;color:inherit;cursor:pointer;font-size:13px;line-height:1;padding:0;}
  .meta{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin:18px 0 12px;}
  .count{font-size:14px;color:var(--muted);}
  .count strong{color:var(--ink);}
  .download{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:10px;
    border:1.5px solid var(--line);background:var(--card);color:var(--ink);font-size:14px;font-weight:500;
    cursor:pointer;text-decoration:none;}
  .download:hover{border-color:var(--brand);color:var(--brand);}
  .download:focus{outline:2px solid var(--brand);outline-offset:2px;}
  .list{display:grid;gap:10px;}
  .card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px;
    display:grid;grid-template-columns:1fr auto;gap:14px;align-items:start;}
  .card:hover{border-color:#cbd5e1;}
  .card .name{font-size:16px;font-weight:600;letter-spacing:-0.01em;margin:0 0 4px;}
  .card .name mark{background:#fde68a;padding:0 2px;border-radius:3px;}
  .card .number{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;color:var(--muted);margin:0 0 8px;}
  .card .oldname{font-size:13px;color:var(--muted);margin:0 0 8px;}
  .card .oldname span{color:var(--ink);font-weight:500;}
  .card .facts{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--muted);}
  .card .facts b{color:var(--ink);font-weight:500;}
  .badge{display:inline-block;font-size:12px;font-weight:600;padding:4px 9px;border-radius:999px;white-space:nowrap;}
  .badge.active{background:var(--ok-soft);color:var(--ok);}
  .badge.strike{background:var(--danger-soft);color:var(--danger);}
  .badge.amalgamated{background:var(--brand-soft);color:var(--brand);}
  .badge.liquidation{background:var(--warn-soft);color:var(--warn);}
  .empty{background:var(--card);border:1px dashed #cbd5e1;border-radius:var(--radius);padding:40px 24px;
    text-align:center;color:var(--muted);}
  .empty h3{color:var(--ink);margin:0 0 6px;font-size:17px;}
  .empty p{margin:0 0 14px;font-size:14px;}
  .empty .tips{display:inline-flex;flex-wrap:wrap;gap:8px;justify-content:center;}
  .empty .tip{border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-size:13px;
    color:var(--ink);background:var(--bg);cursor:pointer;}
  .empty .tip:hover{border-color:var(--brand);color:var(--brand);}
  footer{margin-top:40px;text-align:center;color:var(--muted);font-size:12.5px;}
  @media (max-width:640px){
    .wrap{padding:16px 14px 50px;}
    h1{font-size:23px;}
    .card{grid-template-columns:1fr;gap:10px;}
    .filters select{flex:1 1 100%;}
    .filters .reset{flex:1 1 100%;}
  }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="brand"><span class="dot"></span> FileSure · Company Search</div>
    <h1>Find any company in our list</h1>
    <p class="sub">Search by company name, former name, or company number. Misspellings are fine — we'll find the closest match.</p>
    <div class="search-box">
      <span class="icon">🔍</span>
      <input id="q" type="text" placeholder="e.g. Bluepeak Trading, or U63241UP..." autocomplete="off" autofocus aria-label="Search companies">
      <button class="clear" id="clear" aria-label="Clear search">✕</button>
    </div>
    <div class="filters">
      <select id="state" aria-label="Filter by state"><option value="">All states</option></select>
      <select id="status" aria-label="Filter by status"><option value="">All statuses</option></select>
      <button class="reset" id="reset">Reset filters</button>
    </div>
    <div class="chips" id="chips"></div>
  </header>
  <div class="meta">
    <div class="count" id="count"></div>
    <a class="download" id="download" download="companies.csv" href="#">⬇ Download CSV</a>
  </div>
  <div class="list" id="list"></div>
  <footer>600 sample companies · Built for the FileSure take-home task</footer>
</div>

<script src="https://cdn.jsdelivr.net/npm/fuse.js@7.0.0/dist/fuse.min.js"></script>
<script>
/* ================= DATA (600 companies) ================= */
const COMPANIES = [
  {n:"U63241UP2023PTC100000",name:"Chandika Textiles Private Limited",old:"",state:"Uttar Pradesh",inc:"2023-07-22",status:"Strike Off",cap:14200000},
  {n:"U26441RJ1988PLC100137",name:"Bluepeak Infra India Limited",old:"",state:"Rajasthan",inc:"1988-03-18",status:"Active",cap:1500000},
  {n:"U63583TN2003PTC100274",name:"Kaveriya Trading India Private Limited",old:"",state:"Tamil Nadu",inc:"2003-11-25",status:"Strike Off",cap:10200000},
  {n:"U91543WB1991PTC100411",name:"Quillon Agro India Private Limited",old:"Everline Foods Pvt Ltd",state:"West Bengal",inc:"1991-10-04",status:"Active",cap:47400000},
  {n:"U77625KA1992PTC100548",name:"Parvatiya Trading Private Limited",old:"",state:"Karnataka",inc:"1992-08-08",status:"Active",cap:46700000},
  {n:"U16488TG1997PTC100685",name:"Manthan Logistics Private Limited",old:"Harbourly Electricals Private Limited",state:"Telangana",inc:"1997-10-23",status:"Active",cap:42900000},
  {n:"U17981RJ2009PTC100822",name:"Sahyadriya Healthcare Private Limited",old:"",state:"Rajasthan",inc:"2009-04-28",status:"Amalgamated",cap:34000000},
  {n:"U20696TG2013PTC100959",name:"Sahyadriya Logistics India Private Limited",old:"",state:"Telangana",inc:"2013-04-03",status:"Strike Off",cap:41500000},
  {n:"U15116WB1993PTC101096",name:"Bluepeak Trading Private Limited",old:"",state:"West Bengal",inc:"1993-10-15",status:"Amalgamated",cap:8300000},
  {n:"U61825MH1991PTC101233",name:"Bluepeak Chemicals Private Limited",old:"",state:"Maharashtra",inc:"1991-09-28",status:"Active",cap:38800000},
  {n:"U34950MH2019PTC101370",name:"Kaveriya Trading Private Limited",old:"",state:"Maharashtra",inc:"2019-05-11",status:"Strike Off",cap:8500000},
  {n:"U33447KL1989PTC101507",name:"Bluepeak Software India Private Limited",old:"",state:"Kerala",inc:"1989-04-20",status:"Active",cap:44600000},
  {n:"U43191KA2020PTC101644",name:"Zephyrus Logistics Private Limited",old:"",state:"Karnataka",inc:"2020-02-09",status:"Strike Off",cap:14600000},
  {n:"U39395MH1999PTC101781",name:"Chandika Textiles India Private Limited",old:"",state:"Maharashtra",inc:"1999-12-16",status:"Active",cap:10700000},
  {n:"U87474KA2021PLC101918",name:"Manthan Steels India Limited",old:"",state:"Karnataka",inc:"2021-12-24",status:"Under Liquidation",cap:33700000},
  {n:"U80156RJ2000PTC102055",name:"Yashodeep Agro Private Limited",old:"",state:"Rajasthan",inc:"2000-10-02",status:"Active",cap:4900000},
  {n:"U55876TG1990PTC102192",name:"Kaveriya Chemicals Private Limited",old:"",state:"Telangana",inc:"1990-05-19",status:"Amalgamated",cap:12500000},
  {n:"U95885KL2008PTC102329",name:"Yashodeep Chemicals Private Limited",old:"",state:"Kerala",inc:"2008-12-21",status:"Amalgamated",cap:42300000},
  {n:"U85618WB2013PLC102466",name:"Nilgirica Foods Limited",old:"",state:"West Bengal",inc:"2013-08-01",status:"Amalgamated",cap:35700000},
  {n:"U53217MH1991PTC102603",name:"Harbourly Agro India Private Limited",old:"",state:"Maharashtra",inc:"1991-02-26",status:"Active",cap:11400000},
  {n:"U86586MH2014PLC102740",name:"Vasundhra Packaging Limited",old:"Udayan Healthcare Limited",state:"Maharashtra",inc:"2014-05-09",status:"Under Liquidation",cap:19400000},
  {n:"U98362GJ2011PTC102877",name:"Zephyrus Electricals Private Limited",old:"",state:"Gujarat",inc:"2011-11-11",status:"Active",cap:47000000},
  {n:"U53131KA2023PTC103014",name:"Falconry Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2023-02-20",status:"Active",cap:29300000},
  {n:"U34882MH2008PTC103151",name:"Harbourly Software India Private Limited",old:"",state:"Maharashtra",inc:"2008-01-09",status:"Active",cap:33500000},
  {n:"U29657RJ2015PTC103288",name:"Everline Electricals India Private Limited",old:"",state:"Rajasthan",inc:"2015-10-24",status:"Under Liquidation",cap:44200000},
  {n:"U21546KA2008PLC103425",name:"Westbrooke Steels Limited",old:"",state:"Karnataka",inc:"2008-10-10",status:"Amalgamated",cap:1700000},
  {n:"U75355DL2019PLC103562",name:"Girnar Infra (India) Limited",old:"",state:"Delhi",inc:"2019-04-01",status:"Active",cap:34200000},
  {n:"U99973WB1988PLC103699",name:"Rangoliya Trading Limited",old:"Udayan Electricals Limited",state:"West Bengal",inc:"1988-10-25",status:"Under Liquidation",cap:19600000},
  {n:"U45965TN1987PTC103836",name:"Rangoliya Healthcare Private Limited",old:"",state:"Tamil Nadu",inc:"1987-02-27",status:"Active",cap:45600000},
  {n:"U64631GJ2023PTC103973",name:"Rangoliya Steels India Private Limited",old:"",state:"Gujarat",inc:"2023-03-07",status:"Amalgamated",cap:22800000},
  {n:"U41667KA1994PTC104110",name:"Manthan Logistics Private Limited",old:"",state:"Karnataka",inc:"1994-04-25",status:"Active",cap:600000},
  {n:"U78103KL2005PLC104247",name:"Tarangini Chemicals Limited",old:"",state:"Kerala",inc:"2005-07-06",status:"Active",cap:41800000},
  {n:"U42279DL2015PLC104384",name:"Udayan Healthcare Limited",old:"",state:"Delhi",inc:"2015-01-12",status:"Active",cap:27200000},
  {n:"U64183RJ1994PLC104521",name:"Udayan Infra Limited",old:"",state:"Rajasthan",inc:"1994-04-05",status:"Active",cap:7800000},
  {n:"U62755UP2012PTC104658",name:"Kaveriya Foods Private Limited",old:"",state:"Uttar Pradesh",inc:"2012-09-16",status:"Active",cap:15000000},
  {n:"U77214RJ2016PTC104795",name:"Sahyadriya Foods Private Limited",old:"",state:"Rajasthan",inc:"2016-11-23",status:"Active",cap:11200000},
  {n:"U43490MH1995PTC104932",name:"Falconry Software Private Limited",old:"",state:"Maharashtra",inc:"1995-07-21",status:"Active",cap:14600000},
  {n:"U37014TN1989PTC105069",name:"Vasundhra Steels India Private Limited",old:"",state:"Tamil Nadu",inc:"1989-04-06",status:"Active",cap:37800000},
  {n:"U33655GJ1999PTC105206",name:"Lotusfield Textiles India Private Limited",old:"",state:"Gujarat",inc:"1999-06-18",status:"Active",cap:39700000},
  {n:"U16099UP1985PTC105343",name:"Sahyadriya Trading Private Limited",old:"",state:"Uttar Pradesh",inc:"1985-11-24",status:"Active",cap:17800000},
  {n:"U19841WB2015PTC105480",name:"Devgiri Packaging India Private Limited",old:"",state:"West Bengal",inc:"2015-07-27",status:"Active",cap:38200000},
  {n:"U53599GJ2003PTC105617",name:"Devgiri Chemicals Private Limited",old:"",state:"Gujarat",inc:"2003-04-02",status:"Amalgamated",cap:3500000},
  {n:"U24696KA2011PTC105754",name:"Zephyrus Healthcare India Private Limited",old:"",state:"Karnataka",inc:"2011-06-24",status:"Amalgamated",cap:19600000},
  {n:"U41292RJ1989PTC105891",name:"Lotusfield Chemicals Private Limited",old:"",state:"Rajasthan",inc:"1989-12-27",status:"Active",cap:48100000},
  {n:"U13715WB2013PLC106028",name:"Nilgirica Textiles Limited",old:"",state:"West Bengal",inc:"2013-08-21",status:"Under Liquidation",cap:12000000},
  {n:"U93910KA2020PTC106165",name:"Kaveriya Foods Private Limited",old:"",state:"Karnataka",inc:"2020-09-28",status:"Active",cap:7600000},
  {n:"U89691DL2001PTC106302",name:"Indrayani Packaging (India) Private Limited",old:"",state:"Delhi",inc:"2001-11-06",status:"Active",cap:45500000},
  {n:"U35223KL2024PLC106439",name:"Orchidale Electricals India Limited",old:"",state:"Kerala",inc:"2024-02-21",status:"Amalgamated",cap:18400000},
  {n:"U86288KA2010PTC106576",name:"Rangoliya Textiles India Private Limited",old:"",state:"Karnataka",inc:"2010-02-13",status:"Strike Off",cap:4100000},
  {n:"U94768MH1999PTC106713",name:"Orchidale Trading (India) Private Limited",old:"",state:"Maharashtra",inc:"1999-10-08",status:"Strike Off",cap:21800000},
  {n:"U74772KA2005PTC106850",name:"Vasundhra Agro Private Limited",old:"",state:"Karnataka",inc:"2005-12-16",status:"Active",cap:18100000},
  {n:"U32382KA2017PLC106987",name:"Vasundhra Agro India Limited",old:"",state:"Karnataka",inc:"2017-01-26",status:"Active",cap:33000000},
  {n:"U80811WB2021PLC107124",name:"Indrayani Steels Limited",old:"",state:"West Bengal",inc:"2021-06-25",status:"Active",cap:15800000},
  {n:"U84444MH1986PTC107261",name:"Udayan Textiles Private Limited",old:"",state:"Maharashtra",inc:"1986-07-27",status:"Strike Off",cap:41400000},
  {n:"U76948MH1992PTC107398",name:"Indrayani Healthcare Private Limited",old:"",state:"Maharashtra",inc:"1992-03-08",status:"Active",cap:34200000},
  {n:"U45844DL2005PTC107535",name:"Quillon Textiles India Private Limited",old:"",state:"Delhi",inc:"2005-04-21",status:"Under Liquidation",cap:18200000},
  {n:"U49858GJ1988PTC107672",name:"Rangoliya Trading India Private Limited",old:"",state:"Gujarat",inc:"1988-05-02",status:"Strike Off",cap:31500000},
  {n:"U72573WB2013PTC107809",name:"Bluepeak Textiles India Private Limited",old:"",state:"West Bengal",inc:"2013-03-19",status:"Active",cap:40000000},
  {n:"U42326GJ1987PTC107946",name:"Parvatiya Trading Private Limited",old:"",state:"Gujarat",inc:"1987-11-17",status:"Active",cap:42600000},
  {n:"U10977TN1991PTC108083",name:"Manthan Trading Private Limited",old:"",state:"Tamil Nadu",inc:"1991-10-25",status:"Active",cap:26000000},
  {n:"U38445UP2012PTC108220",name:"Harbourly Steels India Private Limited",old:"",state:"Uttar Pradesh",inc:"2012-10-24",status:"Amalgamated",cap:15800000},
  {n:"U50097TN2012PTC108357",name:"Bluepeak Software Private Limited",old:"",state:"Tamil Nadu",inc:"2012-05-17",status:"Amalgamated",cap:16300000},
  {n:"U78052DL2020PTC108494",name:"Bluepeak Electricals Private Limited",old:"",state:"Delhi",inc:"2020-03-23",status:"Active",cap:18400000},
  {n:"U62464DL2024PLC108631",name:"Nilgirica Agro India Limited",old:"",state:"Delhi",inc:"2024-10-16",status:"Strike Off",cap:23200000},
  {n:"U57420DL2017PLC108768",name:"Nilgirica Healthcare India Limited",old:"",state:"Delhi",inc:"2017-08-19",status:"Active",cap:23500000},
  {n:"U84305KL1999PLC108905",name:"Aarohan Packaging India Limited",old:"",state:"Kerala",inc:"1999-08-08",status:"Active",cap:18500000},
  {n:"U85803TG1991PTC109042",name:"Nilgirica Packaging Private Limited",old:"",state:"Telangana",inc:"1991-05-18",status:"Strike Off",cap:39200000},
  {n:"U68991MH2022PTC109179",name:"Tarangini Infra Private Limited",old:"",state:"Maharashtra",inc:"2022-02-22",status:"Active",cap:4700000},
  {n:"U49984TG2022PTC109316",name:"Vasundhra Chemicals Private Limited",old:"",state:"Telangana",inc:"2022-04-24",status:"Active",cap:24200000},
  {n:"U83705RJ2001PTC109453",name:"Zephyrus Infra India Private Limited",old:"",state:"Rajasthan",inc:"2001-03-01",status:"Amalgamated",cap:15400000},
  {n:"U76544GJ1992PTC109590",name:"Tarangini Agro India Private Limited",old:"",state:"Gujarat",inc:"1992-06-16",status:"Active",cap:47900000},
  {n:"U68945UP1997PTC109727",name:"Devgiri Agro Private Limited",old:"",state:"Uttar Pradesh",inc:"1997-02-19",status:"Active",cap:12900000},
  {n:"U93631MH2005PTC109864",name:"Devgiri Textiles Private Limited",old:"",state:"Maharashtra",inc:"2005-01-17",status:"Active",cap:15100000},
  {n:"U56357KL2023PTC110001",name:"Udayan Electricals India Private Limited",old:"",state:"Kerala",inc:"2023-03-26",status:"Active",cap:33000000},
  {n:"U45539WB2009PTC110138",name:"Manthan Trading Private Limited",old:"",state:"West Bengal",inc:"2009-09-05",status:"Strike Off",cap:44400000},
  {n:"U63757MH1997PTC110275",name:"Zephyrus Chemicals Private Limited",old:"",state:"Maharashtra",inc:"1997-04-22",status:"Active",cap:27200000},
  {n:"U52577TN2024PLC110412",name:"Kaveriya Electricals Limited",old:"",state:"Tamil Nadu",inc:"2024-12-17",status:"Active",cap:48200000},
  {n:"U91852TN2008PTC110549",name:"Sahyadriya Trading India Private Limited",old:"",state:"Tamil Nadu",inc:"2008-09-26",status:"Active",cap:16200000},
  {n:"U25393KL2019PTC110686",name:"Indrayani Chemicals India Private Limited",old:"",state:"Kerala",inc:"2019-08-28",status:"Active",cap:49000000},
  {n:"U41446RJ1996PTC110823",name:"Bluepeak Electricals Private Limited",old:"",state:"Rajasthan",inc:"1996-11-06",status:"Amalgamated",cap:32900000},
  {n:"U82246UP1986PTC110960",name:"Chandika Infra Private Limited",old:"Vasundhra Trading Private Limited",state:"Uttar Pradesh",inc:"1986-11-10",status:"Amalgamated",cap:35400000},
  {n:"U33639UP1993PTC111097",name:"Aarohan Steels Private Limited",old:"Parvatiya Logistics Pvt Ltd",state:"Uttar Pradesh",inc:"1993-11-02",status:"Active",cap:31800000},
  {n:"U29020RJ1998PTC111234",name:"Sahyadriya Healthcare Private Limited",old:"",state:"Rajasthan",inc:"1998-09-09",status:"Under Liquidation",cap:45900000},
  {n:"U67470KL2012PTC111371",name:"Girnar Infra Private Limited",old:"",state:"Kerala",inc:"2012-06-22",status:"Active",cap:29800000},
  {n:"U99971RJ1991PLC111508",name:"Udayan Packaging Limited",old:"",state:"Rajasthan",inc:"1991-08-16",status:"Under Liquidation",cap:47600000},
  {n:"U72092WB2015PTC111645",name:"Parvatiya Agro Private Limited",old:"",state:"West Bengal",inc:"2015-07-04",status:"Amalgamated",cap:29600000},
  {n:"U57887TG1997PTC111782",name:"Udayan Textiles India Private Limited",old:"",state:"Telangana",inc:"1997-03-01",status:"Active",cap:36500000},
  {n:"U71593WB2006PTC111919",name:"Harbourly Foods Private Limited",old:"",state:"West Bengal",inc:"2006-12-07",status:"Active",cap:1800000},
  {n:"U45582DL2000PTC112056",name:"Orchidale Textiles Private Limited",old:"",state:"Delhi",inc:"2000-12-23",status:"Strike Off",cap:24900000},
  {n:"U18201KL2015PLC112193",name:"Quillon Trading Limited",old:"",state:"Kerala",inc:"2015-10-06",status:"Active",cap:7800000},
  {n:"U79530TN2001PTC112330",name:"Chandika Agro Private Limited",old:"Parvatiya Agro Pvt Ltd",state:"Tamil Nadu",inc:"2001-01-01",status:"Active",cap:17700000},
  {n:"U70611TG2018PTC112467",name:"Jaldhara Logistics Private Limited",old:"",state:"Telangana",inc:"2018-04-19",status:"Active",cap:38100000},
  {n:"U97677WB2009PTC112604",name:"Quillon Healthcare Private Limited",old:"",state:"West Bengal",inc:"2009-10-22",status:"Active",cap:20600000},
  {n:"U48857TN2005PTC112741",name:"Vasundhra Chemicals Private Limited",old:"",state:"Tamil Nadu",inc:"2005-09-16",status:"Active",cap:45100000},
  {n:"U43645GJ2005PLC112878",name:"Yashodeep Agro India Limited",old:"",state:"Gujarat",inc:"2005-10-10",status:"Active",cap:31200000},
  {n:"U73449RJ2021PTC113015",name:"Chandika Electricals Private Limited",old:"",state:"Rajasthan",inc:"2021-11-18",status:"Amalgamated",cap:27600000},
  {n:"U74676WB2022PTC113152",name:"Aarohan Chemicals India Private Limited",old:"",state:"West Bengal",inc:"2022-11-05",status:"Active",cap:1400000},
  {n:"U14745KA2000PTC113289",name:"Vasundhra Electricals India Private Limited",old:"",state:"Karnataka",inc:"2000-09-12",status:"Amalgamated",cap:43600000},
  {n:"U21321UP1986PTC113426",name:"Lotusfield Trading Private Limited",old:"",state:"Uttar Pradesh",inc:"1986-04-24",status:"Active",cap:22700000},
  {n:"U63084KA1992PTC113563",name:"Devgiri Textiles Private Limited",old:"",state:"Karnataka",inc:"1992-04-24",status:"Active",cap:28800000},
  {n:"U10581WB2014PLC113700",name:"Westbrooke Trading Limited",old:"",state:"West Bengal",inc:"2014-12-21",status:"Active",cap:39100000},
  {n:"U44247WB2021PTC113837",name:"Lotusfield Trading Private Limited",old:"",state:"West Bengal",inc:"2021-06-20",status:"Active",cap:28300000},
  {n:"U67404TN1997PTC113974",name:"Manthan Infra Private Limited",old:"",state:"Tamil Nadu",inc:"1997-11-15",status:"Active",cap:19700000},
  {n:"U45760DL1987PTC114111",name:"Yashodeep Packaging Private Limited",old:"",state:"Delhi",inc:"1987-05-11",status:"Active",cap:16600000},
  {n:"U42967DL2009PTC114248",name:"Kaveriya Infra India Private Limited",old:"",state:"Delhi",inc:"2009-10-13",status:"Active",cap:31700000},
  {n:"U42723KL2017PTC114385",name:"Westbrooke Foods Private Limited",old:"Vasundhra Healthcare Private Limited",state:"Kerala",inc:"2017-03-23",status:"Active",cap:16500000},
  {n:"U79184TG2002PLC114522",name:"Parvatiya Healthcare Limited",old:"",state:"Telangana",inc:"2002-07-26",status:"Under Liquidation",cap:46000000},
  {n:"U35672MH2006PTC
