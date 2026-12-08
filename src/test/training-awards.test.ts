import { describe, expect, it } from "vitest";
import { awardsForPage, trainingAwards } from "@/data/training-awards";

describe("training award policies", () => {
  it("maps the three creative training tracks to the intended Canva / OS9 Hub pathway", () => {
    expect(trainingAwards.filter((a) => a.sector === "creative").map((a) => [a.title, a.provider])).toEqual([
      ["Graphic Design", "Canva / OS9 Hub"], ["Video Editing", "Canva / OS9 Hub"], ["Cinematography", "Canva / OS9 Hub"],
    ]);
  });
  it.each(["Cisco", "EC-Council", "NIST", "MikroTik", "MIT"])("keeps %s assessments and payments with the provider", (provider) => {
    const award = trainingAwards.find((a) => a.provider === provider);
    expect(award?.assessmentBy).toBe("provider");
    expect(award?.assessmentPaymentTo).toBe("provider");
  });
  it("treats NIST as standards study rather than an issued certification", () => {
    expect(trainingAwards.find((a) => a.provider === "NIST")?.kind).toBe("standards-study");
  });
  it("requires authority issuance for a driving licence", () => {
    const award = awardsForPage("/automotive")[0];
    expect(award.kind).toBe("licence-preparation");
    expect(award.assessmentBy).toBe("licensing-authority");
    expect(award.officialAwardGuaranteed).toBe(false);
  });
  it("uses FOTISMOS WORLD OF ART as the intended dance issuer", () => {
    expect(awardsForPage("/dance").map((a) => a.provider)).toEqual(["FOTISMOS WORLD OF ART"]);
  });
  it("includes all training pathways on careers but not on unrelated pages", () => {
    expect(awardsForPage("/careers")).toHaveLength(10);
    expect(awardsForPage("/services")).toHaveLength(8);
    expect(awardsForPage("/")).toEqual([]);
  });
  it("never guarantees an external award or unconfirmed joint issuance", () => {
    expect(trainingAwards.every((a) => a.officialAwardGuaranteed === false && a.jointIssuanceConfirmed === false)).toBe(true);
  });
});