import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/** Every page is built ahead of time and none is refreshed on the server, so the cache is served from the static files. */
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
