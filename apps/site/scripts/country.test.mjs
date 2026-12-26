import assert from "node:assert/strict";
import { test } from "node:test";
import { countryFromUtm, flagsToCodes, localeOf } from "../src/lib/country.ts";

const read = (campaign, extra = {}) => countryFromUtm(new URLSearchParams({ utm_campaign: campaign, ...extra }));

test("code opening the campaign", () => {
  for (const c of ["br_janeiro", "BR-janeiro", "[BR] janeiro", "br", "BR | Vídeos"]) assert.equal(read(c), "BR", c);
  assert.equal(read("uk_launch"), "GB");
});
test("flag in any UTM", () => {
  assert.equal(read("🇧🇷 janeiro"), "BR");
  assert.equal(read("janeiro 🇺🇸"), "US");
  assert.equal(read("janeiro", { utm_content: "🇵🇹" }), "PT");
});
test("words are not countries", () => {
  for (const c of ["promo_de_janeiro", "brasil", "xx_teste", "janeiro", "", "br2_teste", "nã_o"]) assert.equal(read(c), null, c);
});
test("language and plain text", () => {
  assert.equal(localeOf("PT"), "pt");
  assert.equal(localeOf("US"), "en");
  assert.equal(flagsToCodes("🇧🇷 janeiro"), "BR janeiro");
});
