import { describe, expect, it } from "vitest";
import { buildDemoCompanies, companiesFromCsv, searchCompanies } from "@/lib/companies";

const all = buildDemoCompanies();
const none = { state: "", status: "", type: "" };

describe("company search", () => {
  it("holds 600 companies", () => {
    expect(searchCompanies(all, { q: "", ...none })).toHaveLength(600);
  });
  it("finds a company by its exact number first", () => {
    const [top] = searchCompanies(all, { q: "U72900TN2020PTC123456", ...none });
    expect(top?.name).toBe("Sunrise Technologies Private Limited");
    expect(top?.score).toBe(1);
  });
  it("still finds companies when the spelling is off", () => {
    const hits = searchCompanies(all, { q: "Technlogies", ...none });
    expect(hits.some((c) => c.name.includes("Technologies"))).toBe(true);
  });
  it("applies the status filter", () => {
    const hits = searchCompanies(all, { q: "", ...none, status: "Dormant" });
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((c) => c.status === "Dormant")).toBe(true);
  });
  it("rejects a CSV without a company number column", () => {
    expect(() => companiesFromCsv("Company Name,State\nAcme,Goa")).toThrow(/required columns/);
  });
});
