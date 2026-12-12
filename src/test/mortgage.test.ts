import { describe, expect, it } from "vitest";

import {
  DEFAULT_ANNUAL_RATE,
  TRACK_TYPES,
  calculateMix,
  calculateTrack,
  isLinked,
} from "@/lib/mortgage";

describe("mortgage calculator", () => {
  it("uses 4.7% as the default interest", () => {
    expect(DEFAULT_ANNUAL_RATE).toBe(4.7);
  });

  it("offers the three unlinked tracks and the two index-linked ones", () => {
    expect(TRACK_TYPES.map((t) => t.label)).toEqual([
      "קבועה לא צמודה",
      "משתנה לא צמודה",
      "פריים",
      "קבועה צמודה",
      "משתנה צמודה",
    ]);
    expect(TRACK_TYPES.filter((t) => t.linked).map((t) => t.id)).toEqual([
      "fixed_linked",
      "variable_linked",
    ]);
    expect(isLinked("prime")).toBe(false);
  });

  it("gives the known monthly payment for 1,000,000 over 30 years at 4.7%", () => {
    const r = calculateTrack({
      type: "fixed_unlinked",
      amount: 1_000_000,
      years: 30,
      annualRate: 4.7,
      annualIndex: 0,
    });
    expect(r.firstPayment).toBeCloseTo(5186.38, 1);
    expect(r.totalPaid).toBeCloseTo(5186.38 * 360, -2);
  });

  it("applies the yearly index only to linked tracks", () => {
    const base = { amount: 500_000, years: 20, annualRate: 4.7, annualIndex: 2 };
    const unlinked = calculateTrack({ ...base, type: "fixed_unlinked" });
    const prime = calculateTrack({ ...base, type: "prime" });
    const linked = calculateTrack({ ...base, type: "fixed_linked" });
    const linkedNoIndex = calculateTrack({ ...base, type: "variable_linked", annualIndex: 0 });

    expect(prime.totalPaid).toBeCloseTo(unlinked.totalPaid, 6);
    expect(linkedNoIndex.totalPaid).toBeCloseTo(unlinked.totalPaid, 6);
    expect(linked.totalPaid).toBeGreaterThan(unlinked.totalPaid);
    expect(linked.maxPayment).toBeGreaterThan(linked.firstPayment);
  });

  it("adds up tracks and averages the interest by amount", () => {
    const mix = calculateMix([
      { type: "fixed_unlinked", amount: 300_000, years: 25, annualRate: 5, annualIndex: 0 },
      { type: "prime", amount: 100_000, years: 25, annualRate: 3, annualIndex: 0 },
    ]);
    expect(mix.totalAmount).toBe(400_000);
    expect(mix.averageRate).toBeCloseTo(4.5, 6);
    expect(mix.firstPayment).toBeCloseTo(
      (mix.tracks[0]?.firstPayment ?? 0) + (mix.tracks[1]?.firstPayment ?? 0),
      6,
    );
  });
});
