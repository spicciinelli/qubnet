# qubnet-pqc (Rust SDK)

Standalone NIST FIPS 204 (**ML-DSA-44** and **ML-DSA-65**) post-quantum transaction signing crate for Solana, byte-for-byte compatible with the Python `qubnet-pqc` package.

## Important Notices

- **Audit status:** This crate has **not** been independently audited. Do not use it to custody live Mainnet funds without an independent security review.
- **Stock Solana Ed25519 fee-payer requirement:** On stock Solana today (without forking Agave), native transaction fee payers must still be Ed25519 keys. The `solana_v1` module builds and verifies ML-DSA-44 program-authorization instruction payloads (Tags 4 and 5 in `program/`) that fit within Solana's 4,096-byte Transaction v1 limit alongside an Ed25519 fee payer or relayer.
- **SIMD-0759 status:** SIMD-0759 (*Typed Transaction Signers*) is merged into the Solana Improvement Documents but **not active on Mainnet**. Each v2 signature uses the 32-byte typed signer address as its ML-DSA signing context. Scheme `0x02` (ML-DSA-65) is a Qubnet extension that the specification does not define, so the network rejects it. The SHA-512 transaction ID helper is also a Qubnet convention, not part of SIMD-0759.

## Dependency

```toml
[dependencies]
qubnet-pqc = { path = "sdk/rust" }
```

Uses the `fips204` crate for finalized NIST FIPS 204 primitives, `sha2` for SHA-256/SHA-512, and `curve25519-dalek` for exact Ed25519 off-curve PDA checks.

## Modules

- `signer`: Chain-agnostic `PqcSigner` trait, `PqcScheme` (`MlDsa44`, `MlDsa65`), deterministic `from_seed` / `from_xi` key derivation, deterministic and hedged signing, and signing and verification with an empty context by default, or an explicit one.
- `solana_v1`: Stock Solana Transaction v1 (4,096 B) ML-DSA-44 public-key registration (`build_register_pubkey_ix`) and domain-separated, replay-protected action authorization (`build_authorize_ix`, `parse_authorize_ix`, `verify_authorize_ix`).
- `simd0759`: Off-curve `typed-signer` System Program PDA derivation (`derive_typed_signer_pda`, `create_typed_signer_address`), SIMD-0759 v2 transaction encoding/decoding (version byte `130`, 8,192 B cap, up to 2 signers), verification, and 64-byte SHA-512 transaction IDs.

## Running Tests

```bash
cd sdk/rust
cargo test
```

The conformance test suite verifies deterministic key derivation, PDA derivation, stock Solana v1 authorization, SIMD-0759 v2 round-trips, tamper/oversize rejection, and byte-for-byte cross-language compatibility with `sdk/vectors/cross_language_vectors.json`.
