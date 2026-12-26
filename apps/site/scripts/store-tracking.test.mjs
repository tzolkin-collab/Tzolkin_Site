import assert from "node:assert/strict";
import { test } from "node:test";
import { containers, readTracking } from "../src/lib/store-tracking.ts";

test("Shopify's Meta pixel, named in its settings", () => {
  assert.equal(readTracking(String.raw`"configuration":"{\"pixel_id\":\"1\",\"pixel_type\":\"facebook_pixel\"}"`).meta, true);
});
test("Analytics id handed to a framework", () => {
  assert.equal(readTracking(String.raw`{\"gaId\":\"G-SJM3L0HWF8\"}`).google, true);
});
test("a link to a TikTok profile is not a pixel", () => {
  assert.deepEqual(readTracking('<a href="https://www.tiktok.com/@loja">TikTok</a>'), { meta: false, google: false, tiktok: false });
});
test("Tag Manager containers, each once", () => {
  assert.deepEqual(containers("GTM-K3NFMLRG x GTM-K3NFMLRG y GTM-PKZ2B8G"), ["GTM-K3NFMLRG", "GTM-PKZ2B8G"]);
});
