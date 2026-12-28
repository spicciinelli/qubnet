// Since SIMD-0500, Mainnet rejects deploys, upgrades and finalizations of programs
// built in a format older than sBPF v3. Running programs keep running.
export type SbpfStatus = "rebuild_required" | "current" | "not_upgradeable" | "not_assessed" | "unknown";

// The sBPF version is the ELF header's e_flags field.
export function sbpfVersion(elf: Buffer): number | null {
  if (elf.length < 52 || elf.readUInt32BE(0) !== 0x7f454c46) return null;
  const flags = elf.readUInt32LE(48);
  return flags <= 3 ? flags : null;
}

export function sbpfStatus(version: number | null, upgradeable: boolean, network: string): SbpfStatus {
  if (!upgradeable) return "not_upgradeable";
  // The rule is only confirmed for Mainnet.
  if (network !== "mainnet-beta") return "not_assessed";
  if (version === null) return "unknown";
  return version < 3 ? "rebuild_required" : "current";
}
