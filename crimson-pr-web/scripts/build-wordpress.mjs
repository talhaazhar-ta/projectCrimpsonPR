// Builds the WordPress plugin: exports the site as static files, puts them in
// ../wordpress/crimson-pr-site/site, writes data.json (redirects and form options) and zips the plugin.
// Run with `npm run build:wordpress`. Needs Node 22.18 or newer (it imports .ts files directly).

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
import { siteRedirects } from "../redirects.ts";
import { budgetOptions, serviceOptions } from "../src/data/crimson-contact.ts";

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(web, "out");
const plugin = path.resolve(web, "../wordpress/crimson-pr-site");
const site = path.join(plugin, "site");
const zipFile = path.resolve(plugin, "../crimson-pr-site.zip");

// 1. Static export.
const build = spawnSync("npx next build", {
  cwd: web,
  shell: true,
  stdio: "inherit",
  env: {
    ...process.env,
    BUILD_TARGET: "wordpress",
    NEXT_PUBLIC_FORMS_BASE: "/wp-json/crimson/v1",
    // Where the exported files are reachable as plain files. Must match the plugin's folder name.
    NEXT_PUBLIC_ASSET_BASE: "/wp-content/plugins/crimson-pr-site/site",
  },
});
if (build.status !== 0) process.exit(build.status ?? 1);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });

// 2. Copy the export. The folders in public/assets that only feed the CSS bundle (stylesheets, fonts)
// are already inside _next, so only the ones a page really links to are shipped.
const linked = new Set();
for (const file of walk(out)) {
  if (!/\.(html|js|css|txt|webmanifest)$/.test(file)) continue;
  for (const m of fs.readFileSync(file, "utf8").matchAll(/\/assets\/([A-Za-z0-9_-]+)\//g)) linked.add(m[1]);
}
// Icon fonts come as .woff2 plus a .ttf fallback that no current browser asks for. Leaving the
// fallbacks out keeps the zip under common upload limits.
const media = path.join(out, "_next", "static", "media");
const woff2 = new Set(fs.readdirSync(media).filter((f) => f.endsWith(".woff2")).map((f) => f.split(".")[0]));
fs.rmSync(site, { recursive: true, force: true });
fs.cpSync(out, site, {
  recursive: true,
  filter: (src) => {
    const rel = path.relative(out, src).split(path.sep);
    if (path.dirname(src) === media && src.endsWith(".ttf") && woff2.has(path.basename(src).split(".")[0])) return false;
    return !(rel[0] === "assets" && rel.length > 1 && !linked.has(rel[1]));
  },
});

// The export nests the per-segment payloads Next prefetches (about/__next.x/about/__PAGE__.txt), but the
// browser asks for them with dots (about/__next.x.about.__PAGE__.txt). Store them under the name requested.
for (const file of walk(site)) {
  const parts = path.relative(site, file).split(path.sep);
  const at = parts.findIndex((p) => p.startsWith("__next."));
  if (at < 0 || at === parts.length - 1) continue;
  fs.renameSync(file, path.join(site, ...parts.slice(0, at), parts.slice(at).join(".")));
}
for (const dir of fs.readdirSync(site, { withFileTypes: true, recursive: true })) {
  if (dir.isDirectory() && dir.name.startsWith("__next.")) fs.rmSync(path.join(dir.parentPath, dir.name), { recursive: true, force: true });
}

// 3. Redirects (Next's `:name` and `:name(regex)` syntax) as regular expressions for PHP.
const redirects = siteRedirects.map(({ source, destination }) => {
  const names = [];
  let pattern = "";
  let last = 0;
  for (const m of source.matchAll(/:([A-Za-z_]+)(\([^)]+\))?/g)) {
    pattern += source.slice(last, m.index).replace(/[.*+?^${}()|[\]\\#]/g, "\\$&") + (m[2] ?? "([^/]+)");
    names.push(m[1]);
    last = m.index + m[0].length;
  }
  pattern += source.slice(last).replace(/[.*+?^${}()|[\]\\#]/g, "\\$&");
  const to = destination.replace(/:([A-Za-z_]+)/g, (whole, name) => {
    const i = names.indexOf(name);
    if (i < 0) throw new Error(`Redirect ${source}: ":${name}" is not in the source.`);
    return `$${i + 1}`;
  });
  return { pattern: `#^${pattern}$#`, to };
});
fs.writeFileSync(
  path.join(plugin, "data.json"),
  JSON.stringify({ redirects, services: serviceOptions, budgets: budgetOptions }, null, 2),
);

// 4. Zip the plugin folder (forward-slash paths, which WordPress needs; some Windows tools write backslashes).
const files = walk(plugin).sort();
const local = [];
const central = [];
let offset = 0;
for (const file of files) {
  const name = Buffer.from(`crimson-pr-site/${path.relative(plugin, file).split(path.sep).join("/")}`);
  const raw = fs.readFileSync(file);
  const packed = zlib.deflateRawSync(raw, { level: 9 });
  const stored = packed.length < raw.length ? packed : raw;
  const head = Buffer.alloc(26);
  head.writeUInt16LE(20, 0); // version needed
  head.writeUInt16LE(0x0800, 2); // UTF-8 names
  head.writeUInt16LE(stored === raw ? 0 : 8, 4); // stored or deflated
  head.writeUInt16LE(0, 6); // time
  head.writeUInt16LE(0x21, 8); // date: 1980-01-01, so the same input gives the same zip
  head.writeUInt32LE(zlib.crc32(raw), 10);
  head.writeUInt32LE(stored.length, 14);
  head.writeUInt32LE(raw.length, 18);
  head.writeUInt16LE(name.length, 22);
  head.writeUInt16LE(0, 24); // extra
  const sig = Buffer.alloc(4);
  sig.writeUInt32LE(0x04034b50);
  local.push(sig, head, name, stored);

  const entry = Buffer.alloc(46);
  entry.writeUInt32LE(0x02014b50, 0);
  entry.writeUInt16LE(20, 4); // version made by
  head.copy(entry, 6);
  entry.writeUInt32LE(offset, 42); // comment length, disk, attributes stay 0
  central.push(entry, name);
  offset += 4 + head.length + name.length + stored.length;
}
const dir = Buffer.concat(central);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(dir.length, 12);
end.writeUInt32LE(offset, 16);
fs.writeFileSync(zipFile, Buffer.concat([...local, dir, end]));

const mb = (fs.statSync(zipFile).size / 1024 / 1024).toFixed(1);
console.log(`\nPlugin ready: ${zipFile} (${mb} MB, ${files.length} files)`);
console.log("Upload it in wp-admin: Plugins > Add New > Upload Plugin.");
