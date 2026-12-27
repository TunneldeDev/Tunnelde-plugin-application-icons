import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inspectArchive, packagePlugin, verifyArchive } from "@tunnelde/plugin-sdk/tools";

const root = new URL("..", import.meta.url);
const manifest = JSON.parse(await readFile(new URL("tunnelde-plugin.json", root), "utf8"));

test("manifest declares the classic application icon group and matching compatibility theme", () => {
  assert.equal(manifest.id, "application-icons");
  assert.equal(manifest.name, "Tunnelde Application Icons");
  assert.equal(manifest.version, "2.0.0");
  assert.equal(manifest.runtime, "theme");
  assert.deepEqual(manifest.applicationIcons, [
    {
      id: "classic",
      name: "Classic Tunnelde",
      renderer: "icons/classic-256.png",
      window: "icons/classic-128.png",
      tray: "icons/classic-32.png",
      macosTemplate: "icons/classic-template.png",
    },
  ]);
  assert.equal(manifest.themes[0].id, "classic-silver");
});

test("package archive has a stable root layout and matching checksum", async (t) => {
  const output = await mkdtemp(join(tmpdir(), "tunnelde-plugin-application-icons-"));
  t.after(() => rm(output, { recursive: true, force: true }));
  const entry = await packagePlugin({ output });
  const bytes = await readFile(join(output, `${entry.id}-${entry.version}.zip`));
  const packaged = verifyArchive(bytes, entry);
  const archive = inspectArchive(bytes);
  assert.equal(packaged.id, "application-icons");
  assert.ok(archive.has("icons/classic-256.png"));
  assert.ok(archive.has("icons/classic-template.png"));
  assert.deepEqual(await packagePlugin({ output }), entry);
});
