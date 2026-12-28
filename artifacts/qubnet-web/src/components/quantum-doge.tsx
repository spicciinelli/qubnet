import { useState } from "react";
import { useAnalyzeTransaction } from "@workspace/api-client-react";
import { ErrorBox, Panel } from "@/components/bits";
import { QUANTUM_DOGE, QUANTUM_DOGE_PROOF } from "@/lib/quantum-doge";

const button =
  "rounded-sm border border-border bg-card px-3 py-1.5 font-mono text-[10px] uppercase hover:border-primary hover:text-primary disabled:opacity-45";

export function QuantumDoge() {
  const analyze = useAnalyzeTransaction();
  const [copied, setCopied] = useState(false);
  const tx = analyze.data;
  const matches = tx?.status === "success" && tx.memos.includes(QUANTUM_DOGE);
  const error = (analyze.error as { data?: { error?: string } } | null)?.data?.error;

  return (
    <Panel kicker="D" title="Quantum Doge" testId="panel-quantum-doge">
      <div className="space-y-3 text-xs">
        <pre data-testid="text-quantum-doge" className="overflow-x-auto rounded-sm bg-sidebar p-4 font-mono text-[11px] leading-tight text-sidebar-foreground">
          {QUANTUM_DOGE}
        </pre>
        <div className="flex flex-wrap items-center gap-2">
          <button
            data-testid="button-verify-doge"
            className={button}
            disabled={analyze.isPending}
            onClick={() =>
              analyze.mutate({
                data: { signature: QUANTUM_DOGE_PROOF.signature, network: "custom", rpcUrl: QUANTUM_DOGE_PROOF.rpcUrl },
              })
            }
          >
            {analyze.isPending ? "Checking…" : "Verify on chain"}
          </button>
          <button
            className={button}
            onClick={() => navigator.clipboard?.writeText(QUANTUM_DOGE).then(() => setCopied(true), () => setCopied(false))}
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        {analyze.isError && <ErrorBox message={error ?? "Could not read the transaction from Edgenet. Try again."} />}
        {tx && (
          <p data-testid="result-verify-doge" role="status" className="font-semibold">
            {matches
              ? `Match: this art is in a successful Edgenet transaction, character for character, at slot ${tx.slot.toLocaleString()}.`
              : "No match: the transaction does not contain this exact art."}
          </p>
        )}
        <p className="break-all text-muted-foreground">
          Edgenet is a Solana test network that can be reset. This shows the art was published, not that it has a post-quantum signature. Transaction: {QUANTUM_DOGE_PROOF.signature}
        </p>
      </div>
    </Panel>
  );
}
