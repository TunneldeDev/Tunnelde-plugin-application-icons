import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("..", import.meta.url);
const manifest = JSON.parse(await readFile(new URL("tunnelde-plugin.json", root), "utf8"));
const files = new Set();

for (const icon of manifest.applicationIcons ?? []) {
  assert.match(icon.id, /^[a-z0-9][a-z0-9_-]{0,63}$/);
  assert.ok(icon.name.trim());
  for (const slot of ["renderer", "window", "tray", "macosTemplate"]) {
    const relative = icon[slot];
    if (!relative) continue;
    assert.match(relative, /^icons\/[A-Za-z0-9_.-]+\.png$/);
    assert.ok(!files.has(relative), `duplicate icon resource: ${relative}`);
    files.add(relative);
    const bytes = await readFile(new URL(relative, root));
    const metadata = await stat(new URL(relative, root));
    assert.ok(metadata.isFile());
    assert.ok(bytes.length <= 4 * 1024 * 1024);
    assert.ok(bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex")));
  }
}

assert.equal(manifest.applicationIcons?.length, 1);
assert.equal(files.size, 4);
console.log(`Validated ${files.size} application icon resources.`);
