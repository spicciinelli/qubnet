"""SIMD-0759 v2 checks against independent vectors (see sdk/vectors/txv2-lean)."""

import json
from pathlib import Path

import pytest

from qubnet_pqc import (
    PqcError,
    PqcScheme,
    decode_v2_transaction,
    encode_v2_transaction,
    verify_signature,
    verify_v2_transaction,
)
from qubnet_pqc.simd0759 import encode_v2_message

DIR = Path(__file__).resolve().parent.parent / "sdk" / "vectors" / "txv2-lean"
VECTORS = [
    v for v in json.loads((DIR / "conformance.json").read_text())["vectors"] if v["format"] == "v2"
]


@pytest.mark.parametrize("vector", VECTORS, ids=lambda v: v["id"])
def test_v2_conformance_vector(vector):
    raw = bytes.fromhex(vector["hex"])
    if vector["expected"]["simd0791Inactive"].startswith("accept"):
        assert encode_v2_transaction(decode_v2_transaction(raw)) == raw
    else:
        with pytest.raises(PqcError):
            decode_v2_transaction(raw)


def test_live_edgenet_signature_verifies():
    """A finalized Edgenet transaction verifies only with the signer address as context."""
    raw = bytes.fromhex((DIR / "edgenet_slot2118255.hex").read_text().strip())
    tx = decode_v2_transaction(raw)
    assert verify_v2_transaction(raw)
    signature = tx.signatures[0]
    assert not verify_signature(
        PqcScheme.ML_DSA_44, signature.public_key, encode_v2_message(tx.message), signature.signature
    )
