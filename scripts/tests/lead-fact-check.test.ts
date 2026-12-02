import assert from "node:assert/strict";
import test from "node:test";
import { findUnsupportedCopyClaims } from "../../src/lib/leads/fact-check";

test("flags prices, offers and material claims that have no matching source", () => {
  const findings = findUnsupportedCopyClaims(["Only $12 today. Save 20%! Rated 5 stars. Certified service, guaranteed results."], ["Fresh salmon roll"]);
  assert.deepEqual(findings.map(({ kind }) => kind), ["price", "promotion", "rating", "credential", "result"]);
});

test("allows exact merchant-provided prices, facts and explicitly confirmed promotions", () => {
  assert.deepEqual(findUnsupportedCopyClaims(["Salmon roll CAD 12.50. Save 10% today."], ["Salmon roll price CAD 12.50. Save 10% today."]), []);
});

test("does not report ordinary descriptive text", () => {
  assert.deepEqual(findUnsupportedCopyClaims(["Explore our fresh menu and ask about today's availability."], ["Fresh menu"]), []);
});

test("only permits review rating claims when exact customer-provided review text supports them", () => {
  const review = "Rated 5 stars for friendly service.";
  assert.deepEqual(findUnsupportedCopyClaims(["Rated 5 stars."], [review]), []);
  assert.deepEqual(findUnsupportedCopyClaims(["Rated 5 stars."], []), [{ kind: "rating", token: "5 stars" }]);
});
