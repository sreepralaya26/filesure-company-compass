import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download, RotateCcw, Search, ShieldCheck, Sparkles, Upload, X } from "lucide-react";
import { lazy, Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { Magnetic, trackSpotlight } from "@/components/fx/Magnetic";
import { MarketBackdrop } from "@/components/fx/MarketBackdrop";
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
const SUGGEST_COUNT = 6;
const ALL = "all";
const STATUSES = ["Active", "Strike Off", "Under Liquidation", "Dormant"];
const TYPES = ["Private Limited", "Public Limited", "LLP"];

const statusTone = (s: string) =>
  s === "Active"
    ? "bg-bill/12 text-bill"
    : s === "Strike Off"
      ? "bg-bear/15 text-bear"
      : s === "Under Liquidation"
        ? "bg-gold/15 text-gold"
        : "bg-muted text-muted-foreground";

const ghostBtn =
  "inline-flex h-10 items-center whitespace-nowrap justify-center gap-2 rounded-full border border-border bg-secondary/60 px-4 text-xs font-bold text-foreground transition-colors hover:border-bill/60 hover:text-bill focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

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
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const typed = useDeferredValue(draft.trim());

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

  // Live suggestions while typing: the same matching and filters as the results, top few only.
  const suggestions = useMemo(
    () =>
      typed
        ? searchCompanies(companies, { q: typed, state: search.state ?? "", status: search.status ?? "", type: search.type ?? "" }).slice(0, SUGGEST_COUNT)
        : [],
    [companies, typed, search.state, search.status, search.type],
  );
  const showSuggest = suggestOpen && typed.length > 0;
  const pickSuggestion = (name: string) => {
    setDraft(name);
    setSuggestOpen(false);
    setActiveIdx(-1);
    update({ q: name });
  };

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
        <SelectTrigger id={id} className="glass h-11 rounded-xl px-4 text-sm font-semibold hover:border-ink/70 focus:ring-2">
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
      <MarketBackdrop />

      <header className="glass sticky top-0 z-30 flex h-[72px] items-center justify-between border-x-0 border-t-0 px-5 sm:px-10 lg:px-16">
        <div className="flex items-center gap-3">
          <Magnetic strength={0.5}>
            <span className="shader-ring grid size-10 place-items-center rounded-[13px] p-[2px] shadow-(--shadow-glow-bill)">
              <span className="grid size-full place-items-center rounded-[11px] bg-background font-display text-lg font-extrabold text-bill">F</span>
            </span>
          </Magnetic>
          <span className="font-display text-xl font-extrabold tracking-tight">
            filesure
            <small className="block font-sans text-[10px] font-bold tracking-[0.2em] text-muted-foreground">COMPANY INTELLIGENCE</small>
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="hidden md:inline">Indian company &amp; LLP directory</span>
          <span className="hidden items-center gap-1.5 rounded-full border border-bill/30 bg-bill/10 px-3 py-2 text-xs font-bold text-bill sm:inline-flex">
            <ShieldCheck className="size-3.5" /> Secure search
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1220px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <section className="note-frame relative isolate overflow-hidden rounded-[2rem] border border-border bg-background/40 px-6 pb-24 pt-12 shadow-(--shadow-deep) sm:px-12 sm:pt-16 lg:min-h-[520px]">
          <div aria-hidden className="shader-ring absolute -right-40 -top-40 -z-10 size-[520px] rounded-full opacity-25 blur-3xl" />
          <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full opacity-40 lg:w-[50%] lg:opacity-100">
            <ClientOnly fallback={null}>
              <Suspense fallback={null}>
                <HeroScene />
              </Suspense>
            </ClientOnly>
          </div>
          <span aria-hidden className="absolute right-8 top-7 hidden font-mono text-[11px] font-semibold tracking-[0.3em] text-gold/80 md:block">
            FS 2026 0600 A
          </span>
          <div className="relative max-w-3xl">
            <div className="rise inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.25em] text-bill">
              <span className="pulse-dot size-1.5 rounded-full bg-bill" /> Company search · India
            </div>
            <h1 className="rise mt-5 font-display text-[clamp(2.3rem,5.4vw,4.1rem)] font-extrabold leading-[0.95] tracking-[-0.02em] [animation-delay:80ms]">
              Find the company.
              <br />
              <span className="text-brand">Know the details.</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-base leading-relaxed text-muted-foreground [animation-delay:160ms]">
              Search company and LLP records by name, former name or identification number. Find the right entity, even when the spelling isn't
              exact.
            </p>
            <div className="rise mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-border bg-secondary/50 px-4 py-2 text-xs font-semibold text-foreground/85 [animation-delay:240ms]">
              <Sparkles className="size-3.5 text-gold" /> Smart name matching <span className="text-bill">·</span> Company identifiers{" "}
              <span className="text-bill">·</span> Helpful filters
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
                const picked = showSuggest ? suggestions[activeIdx] : undefined;
                if (picked) return pickSuggestion(picked.name);
                setSuggestOpen(false);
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
                    setSuggestOpen(true);
                    setActiveIdx(-1);
                    if (!e.target.value.trim() && q) update({ q: "" });
                  }}
                  onFocus={() => setSuggestOpen(true)}
                  onBlur={() => setSuggestOpen(false)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSuggestOpen(false);
                    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      if (!suggestions.length) return;
                      e.preventDefault();
                      setSuggestOpen(true);
                      const step = e.key === "ArrowDown" ? 1 : -1;
                      setActiveIdx((i) => (i + step + suggestions.length + (i < 0 && step < 0 ? 1 : 0)) % suggestions.length);
                    }
                  }}
                  role="combobox"
                  aria-expanded={showSuggest}
                  aria-controls="search-suggestions"
                  aria-autocomplete="list"
                  aria-activedescendant={showSuggest && activeIdx >= 0 ? `suggestion-${activeIdx}` : undefined}
                  placeholder="Try a company name, former name or CIN / LLPIN…"
                  aria-label="Search companies"
                  className="h-14 w-full rounded-2xl border border-input bg-background/70 pl-12 pr-12 text-base text-foreground outline-hidden transition-shadow placeholder:text-muted-foreground/70 focus:border-bill/70 focus:shadow-(--shadow-glow-bill)"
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
                {showSuggest && (
                  <div
                    id="search-suggestions"
                    role="listbox"
                    aria-label="Matching companies"
                    className="glass absolute inset-x-0 top-[calc(100%+0.5rem)] z-40 overflow-hidden rounded-2xl border border-bill/30 bg-card/95 shadow-(--shadow-deep)"
                  >
                    {suggestions.length ? (
                      suggestions.map((c, i) => (
                        <div
                          key={c.cin + c.name}
                          id={`suggestion-${i}`}
                          role="option"
                          aria-selected={i === activeIdx}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            pickSuggestion(c.name);
                          }}
                          onMouseEnter={() => setActiveIdx(i)}
                          className={`grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border/60 px-4 py-3 last:border-b-0 ${
                            i === activeIdx ? "bg-bill/12" : ""
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate text-sm font-bold text-foreground">{c.name}</div>
                            <div className="truncate font-mono text-[11px] text-muted-foreground">
                              {c.cin} · {c.state}
                            </div>
                          </div>
                          <span className="shrink-0 rounded-md bg-gold/15 px-2 py-1 text-[10px] font-bold text-gold">{matchLabel(c.score, true)}</span>
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-sm text-muted-foreground">No matching companies — check the spelling or try fewer words.</div>
                    )}
                  </div>
                )}
              </div>
              <Magnetic className="w-full sm:w-auto">
                <button
                  type="submit"
                  className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-7 font-display text-sm font-bold text-primary-foreground shadow-(--shadow-glow-bill) transition-[filter] hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground"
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
            className="inline-flex h-11 items-center gap-1.5 px-2 text-xs font-bold text-bill hover:underline"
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
              <button type="button" className={`${ghostBtn} flex-1 border-bill/30 bg-bill/10 text-bill`} onClick={downloadCsv}>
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
                        className="rise group border-b border-border/60 text-xs text-muted-foreground transition-colors last:border-b-0 hover:bg-ink/10"
                      >
                        <td className="px-5 py-4">
                          <div className="max-w-[330px] text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-bill">
                            {c.name}
                          </div>
                          {c.oldName && <div className="mt-1 text-[11px] text-muted-foreground">{c.oldName}</div>}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-mono text-[11px] text-foreground/80">{c.cin}</td>
                        <td className="px-5 py-4">{c.state}</td>
                        <td className="px-5 py-4">
                          <span className="whitespace-nowrap rounded-lg bg-ink/20 px-2.5 py-1.5 text-[10px] font-bold text-foreground">{c.type}</span>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10px] font-extrabold ${statusTone(c.status)}`}>
                            <span className="size-1.5 rounded-full bg-current" />
                            {c.status}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="whitespace-nowrap rounded-lg border border-gold/30 bg-gold/10 px-2.5 py-1.5 text-[10px] font-bold text-gold">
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
                    <Search className="size-6 text-bill" />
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
          <p aria-live="polite" className="min-h-4 text-xs text-bear">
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
        current ? "border-bill bg-bill text-primary-foreground" : "border-border bg-secondary/50 text-foreground hover:border-bill/60 hover:text-bill"
      }`}
    >
      {children}
    </button>
  );
}
