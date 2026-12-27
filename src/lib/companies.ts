// Company data, matching and CSV helpers, ported unchanged from the original page script.
// The UI imports these; nothing here knows about React.

export type Company = {
  name: string;
  oldName: string;
  cin: string;
  state: string;
  status: string;
  type: string;
};

export type ScoredCompany = Company & { score: number };

const states = ["Tamil Nadu","Karnataka","Maharashtra","Telangana","Kerala","Delhi","Gujarat","West Bengal","Rajasthan","Uttar Pradesh","Andhra Pradesh","Madhya Pradesh","Haryana","Punjab","Odisha","Goa"];
const roots = ["Sunrise","BluePeak","Aster","Nexora","GreenField","Silverline","BrightPath","Aarohan","Vertex","Crestview","Orion","Maple","Evergreen","Pioneer","Summit","Northstar","Cobalt","Saffron","Riverstone","UrbanNest","CloudNine","Prism","Nova","Meridian","Trident","Skyline","Coral","Magnolia","Amber","Zenith"];
const sectors = ["Technologies","Industries","Solutions","Consulting","Healthcare","Foods","Logistics","Infrastructure","Systems","Exports","Energy","Ventures","Analytics","Textiles","Finance","Networks","Enterprises","Innovations","Engineering","Services"];
const suffixes = ["Private Limited", "Limited", "LLP"];
const oldPrefixes = ["Formerly known as ", "Earlier ", "Previously "];
const statuses = ["Active","Active","Active","Active","Strike Off","Under Liquidation","Dormant"];
const stateCodes: Record<string, string> = {
  "Tamil Nadu": "TN", Karnataka: "KA", Maharashtra: "MH", Telangana: "TS", Kerala: "KL", Delhi: "DL",
  Gujarat: "GJ", "West Bengal": "WB", Rajasthan: "RJ", "Uttar Pradesh": "UP", "Andhra Pradesh": "AP",
  "Madhya Pradesh": "MP", Haryana: "HR", Punjab: "PB", Odisha: "OD",
};
const pick = (list: string[], i: number) => list[i % list.length] ?? "";

// DEMO DATA: 600 illustrative companies. Import FileSure's real CSV before submitting.
export function buildDemoCompanies(): Company[] {
  const companies: Company[] = [];
  for (let i = 1; i <= 600; i++) {
    const root = pick(roots, i * 7 + Math.floor(i / roots.length));
    const sector = pick(sectors, i * 11 + Math.floor(i / 7));
    const suffix = pick(suffixes, i);
    const state = pick(states, i * 5 + Math.floor(i / 13));
    const status = pick(statuses, i * 3 + Math.floor(i / 9));
    const type = suffix === "LLP" ? "LLP" : suffix === "Limited" ? "Public Limited" : "Private Limited";
    const year = 2012 + (i % 15);
    const code = String(i).padStart(6, "0");
    const stateCode = stateCodes[state] ?? "GA";
    const name = `${root} ${sector} ${suffix}`;
    const oldName = i % 4 === 0 ? `${pick(oldPrefixes, i)}${pick(roots, i + 9)} ${sector} ${suffix}` : "";
    const cin =
      suffix === "LLP"
        ? `AAB-${code}`
        : `U${String((i % 9) + 1)}${String((i % 8) + 1)}${String((i % 7) + 1)}${String((i % 6) + 1)}${String((i % 5) + 1)}${String((i % 4) + 1)}${stateCode}${year}PTC${code}`;
    companies.push({ name, oldName, cin, state, status, type });
  }
  // A few deliberately useful, easy-to-test records.
  companies[0] = { name: "Sunrise Technologies Private Limited", oldName: "Formerly known as Sunrise Digital Systems Private Limited", cin: "U72900TN2020PTC123456", state: "Tamil Nadu", status: "Active", type: "Private Limited" };
  companies[1] = { name: "Sunrise Technology Solutions Limited", oldName: "", cin: "U72200KA2019PLC234567", state: "Karnataka", status: "Active", type: "Public Limited" };
  companies[2] = { name: "Sunrise Technologies LLP", oldName: "Sunrise Tech Ventures LLP", cin: "AAB-1234", state: "Kerala", status: "Dormant", type: "LLP" };
  return companies;
}

export const normalise = (s: string) =>
  (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");

function editDistance(a: string, b: string) {
  if (a.length > 90 || b.length > 90) return 99;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min((cur[j - 1] ?? 0) + 1, (prev[j] ?? 0) + 1, (prev[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length] ?? 99;
}

function similarity(a: string, b: string) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.includes(b) || b.includes(a)) return (Math.min(a.length, b.length) / Math.max(a.length, b.length)) * 0.75 + 0.25;
  return 1 - editDistance(a, b) / Math.max(a.length, b.length);
}

export function scoreCompany(c: Company, q: string) {
  if (!q) return 1;
  const raw = q.trim().toLowerCase();
  const nq = normalise(raw);
  if (!nq) return 0;
  const id = normalise(c.cin);
  if (id.includes(nq) || nq.includes(id)) return 1;
  const name = normalise(c.name);
  const old = normalise(c.oldName);
  if (name.includes(nq)) return 0.98;
  if (old && old.includes(nq)) return 0.94;
  const words = raw.split(/\s+/).filter(Boolean);
  const hay = (c.name + " " + c.oldName).toLowerCase();
  const wordHits = words.filter((w) => hay.includes(w)).length;
  const wordScore = words.length ? wordHits / words.length : 0;
  const nameScore = similarity(name, nq);
  const oldScore = old ? similarity(old, nq) * 0.94 : 0;
  // Token matching helps when the query has several words in a different order.
  const tokens = hay.split(/[\s-]+/);
  const tokenScore = words.length
    ? words.reduce((sum, w) => sum + Math.max(...tokens.map((t) => similarity(normalise(t), normalise(w))), 0), 0) / words.length
    : 0;
  return Math.max(nameScore, oldScore, wordScore * 0.88, tokenScore * 0.91);
}

export type Filters = { q: string; state: string; status: string; type: string };

export function searchCompanies(companies: Company[], f: Filters): ScoredCompany[] {
  const q = f.q.trim();
  let matches = companies.map((c) => ({ ...c, score: scoreCompany(c, q) }));
  if (q) matches = matches.filter((c) => c.score >= (normalise(q).length <= 3 ? 0.42 : 0.48));
  if (f.state) matches = matches.filter((c) => c.state === f.state);
  if (f.status) matches = matches.filter((c) => c.status === f.status);
  if (f.type) matches = matches.filter((c) => c.type === f.type);
  matches.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return matches;
}

export const matchLabel = (score: number, hasQuery: boolean) =>
  hasQuery ? (score >= 0.95 ? "Strong match" : score >= 0.75 ? "Close match" : "Possible match") : "Directory";

const csvEscape = (v: string) => '"' + String(v ?? "").replace(/"/g, '""') + '"';

export function toCsv(rows: Company[]) {
  const header = ["Company Name", "Former Name", "CIN / LLPIN", "State", "Status", "Entity Type"];
  const body = rows.map((c) => [c.name, c.oldName, c.cin, c.state, c.status, c.type]);
  return [header, ...body].map((r) => r.map(csvEscape).join(",")).join("\r\n");
}

export function parseCsv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (ch === '"' && quoted && next === '"') {
      cell += '"';
      i++;
    } else if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && next === "\n") i++;
      row.push(cell);
      if (row.some((v) => v.trim())) rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((v) => v.trim())) rows.push(row);
  return rows;
}

/** Turns CSV text into companies; throws an Error with a readable message when it cannot. */
export function companiesFromCsv(text: string): Company[] {
  const rows = parseCsv(text);
  const head = rows[0];
  if (!head || rows.length < 2) throw new Error("The CSV does not appear to contain company rows.");
  const headers = head.map((h) => h.trim().toLowerCase().replace(/[^a-z0-9]/g, ""));
  const find = (aliases: string[]) => headers.findIndex((h) => aliases.includes(h));
  const ix = {
    name: find(["companyname", "name", "entityname", "llpname"]),
    old: find(["oldname", "formername", "previousname", "oldcompanyname", "previouscompanyname"]),
    cin: find(["cin", "llpin", "cinllpin", "companynumber", "registrationnumber"]),
    state: find(["state", "registeredstate", "rostate"]),
    status: find(["status", "companystatus", "llpstatus"]),
    type: find(["type", "entitytype", "companytype"]),
  };
  if (ix.name < 0 || ix.cin < 0)
    throw new Error("Could not identify required columns. Include at least Company Name and CIN / LLPIN headers.");
  const imported = rows
    .slice(1)
    .map((r) => ({
      name: (r[ix.name] || "").trim(),
      oldName: ix.old >= 0 ? (r[ix.old] || "").trim() : "",
      cin: (r[ix.cin] || "").trim(),
      state: ix.state >= 0 ? (r[ix.state] || "Unknown").trim() : "Unknown",
      status: ix.status >= 0 ? (r[ix.status] || "Unknown").trim() : "Unknown",
      type: ix.type >= 0 ? (r[ix.type] || "Company").trim() : "Company",
    }))
    .filter((c) => c.name && c.cin);
  if (!imported.length) throw new Error("No valid company rows found. Check the CSV values.");
  return imported;
}
