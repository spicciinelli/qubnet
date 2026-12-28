import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

const { outputFiles } = await build({ entryPoints: ["src/lib/quantum-doge.ts"], bundle: true, write: false, format: "esm" });
const { QUANTUM_DOGE } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`);

test("the doge is plain ASCII and small enough for one memo transaction", () => {
  assert.match(QUANTUM_DOGE, /^[\n\x20-\x7e]+$/);
  assert.match(QUANTUM_DOGE, /Q U A N T U M   D O G E/);
  assert.ok(Buffer.byteLength(QUANTUM_DOGE) <= 1000);
});
