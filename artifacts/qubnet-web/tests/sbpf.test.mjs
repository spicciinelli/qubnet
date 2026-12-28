import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

const { outputFiles } = await build({
  entryPoints: ["../api-server/src/lib/sbpf.ts"],
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
});
const { sbpfStatus, sbpfVersion } = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`
);

const elf = (flags) => {
  const bytes = Buffer.alloc(52);
  bytes.writeUInt32BE(0x7f454c46, 0);
  bytes.writeUInt32LE(flags, 48);
  return bytes;
};

test("reads the sBPF version from the ELF header", () => {
  assert.equal(sbpfVersion(elf(0)), 0);
  assert.equal(sbpfVersion(elf(3)), 3);
  assert.equal(sbpfVersion(elf(32)), null);
  assert.equal(sbpfVersion(Buffer.alloc(52)), null);
});

test("flags only upgradeable Mainnet programs older than v3", () => {
  assert.equal(sbpfStatus(0, true, "mainnet-beta"), "rebuild_required");
  assert.equal(sbpfStatus(3, true, "mainnet-beta"), "current");
  assert.equal(sbpfStatus(0, false, "mainnet-beta"), "not_upgradeable");
  assert.equal(sbpfStatus(0, true, "devnet"), "not_assessed");
  assert.equal(sbpfStatus(null, true, "mainnet-beta"), "unknown");
});
