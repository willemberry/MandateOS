import { buildLpFitReason, computeFitScore, runFitEngine, standardizeFundSubmission, computeReadinessScore } from "./fitEngine";

const fund = { strategy: "Buyout", sectors: ["Software", "Health"], geography: "Europe", checkMin: 2, checkMax: 8 };
const investor = { strategies: ["buyout"], sectors: fund.sectors, geographies: ["Global"], checkMin: 2, checkMax: 8 };

test("a global investor with full coverage earns all four components", () => {
  const { score, reasons } = computeFitScore(fund, investor);
  expect(score).toBe(100);
  expect(reasons).toHaveLength(4);
  expect(reasons.every(r => r.ok)).toBe(true);
});
test("half of the sectors and half of the LP range round to 73", () => {
  expect(computeFitScore(fund, { ...investor, sectors: ["Health"], checkMax: 14 }).score).toBe(73);
});
test("touching ranges have zero width", () => {
  expect(computeFitScore(fund, { ...investor, checkMin: 8, checkMax: 10 }).score).toBe(75);
});
test("ranking keeps the strongest 15 without sorting the source array", () => {
  const list = Array.from({ length: 16 }, (_, i) => ({ ...investor, checkMax: 24 - i }));
  const scores = runFitEngine(fund, list).map(r => r.score);
  expect(scores).toHaveLength(15);
  expect(scores).toEqual([...scores].sort((a,b) => b-a));
  expect(list[0].checkMax).toBe(24);
});
test("partial data room credit is distinct from readiness", () => {
  const s = { deckUploaded: true, dataRoomReadiness: "Partial" };
  expect(standardizeFundSubmission({}, s).materialsCompleteness).toBe(28);
  expect(computeReadinessScore({}, s)).toBe(15);
});
test("surface mandate overlaps alongside a minimum ticket conflict", () => {
  expect(buildLpFitReason({ sectorFocus: "Energy / Software", minTicketValue: 9 }, { checkMax: 5, sectorPreferences: ["Software"] }))
    .toEqual(["Software", "Minimum exceeds check limit"]);
  expect(buildLpFitReason({}, {})).toEqual(["Review mandate criteria"]);
});
