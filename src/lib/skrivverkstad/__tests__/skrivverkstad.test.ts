import { describe, it, expect } from "vitest";
import { ALLA_FELSOK_TEXTER, arRattRattning, felIText, tolkaText, valideraText } from "../felsokarladan";
import { MODELLTEXTER } from "../modelltexter";
import { KATEGORIER } from "../novellgenerator";

describe("felsökarlådan", () => {
  it("alla texter har giltiga fel", () => {
    const problem = ALLA_FELSOK_TEXTER.flatMap(valideraText);
    expect(problem).toEqual([]);
  });

  it("varje text har minst sex fel och unika id:n", () => {
    for (const t of ALLA_FELSOK_TEXTER) expect(felIText(t.text).length).toBeGreaterThanOrEqual(6);
    expect(new Set(ALLA_FELSOK_TEXTER.map((t) => t.id)).size).toBe(ALLA_FELSOK_TEXTER.length);
  });

  it("inga klamrar blir kvar som vanlig text", () => {
    for (const t of ALLA_FELSOK_TEXTER) {
      const ord = tolkaText(t.text).flatMap((s) => (s.slag === "token" ? [s.token.ord] : []));
      expect(ord.some((o) => /[{}|]/.test(o))).toBe(false);
    }
  });

  it("tolkar ett saknat komma som ordet före", () => {
    const fel = felIText("Jag var {trött|trött,|skiljetecken.komma} men glad.");
    expect(fel).toHaveLength(1);
    expect(fel[0].ratt).toBe("trött,");
  });

  it("jämför rättningar utan hänsyn till mellanslag", () => {
    expect(arRattRattning("  glasstrut ", "glasstrut")).toBe(true);
    expect(arRattRattning("glass strut", "glasstrut")).toBe(false);
  });
});

describe("modelltexter", () => {
  it("varje stycke hör till en definierad del", () => {
    for (const m of Object.values(MODELLTEXTER)) {
      const ids = new Set(m.delar.map((d) => d.id));
      for (const s of m.stycken) expect(ids.has(s.del)).toBe(true);
    }
  });

  it("signalorden finns i sitt stycke", () => {
    for (const m of Object.values(MODELLTEXTER)) {
      for (const s of m.stycken) for (const o of s.signalord ?? []) expect(s.text).toContain(o);
    }
  });
});

describe("novellgenerator", () => {
  it("har inga dubbletter inom en kategori", () => {
    for (const k of KATEGORIER) expect(new Set(k.alternativ).size).toBe(k.alternativ.length);
  });
});
