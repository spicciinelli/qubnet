const base = import.meta.env.BASE_URL;

export default function BeyondKeys() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">8.</span> Beyond keys: BN254 and registry safety</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <p className="absolute left-[6vw] top-[22vh] w-[54vw] text-[2.2vw] leading-snug text-pretty">Looks for BN254 calls in program code</p>
      <div className="absolute left-[6vw] top-[31vh] w-[52vw] h-[44vh] bg-accent text-bg p-[3.2vw] flex flex-col justify-between">
        <svg viewBox="0 0 24 24" className="w-[4.8vw] h-[4.8vw]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
        <p className="font-display font-bold text-[3.4vw] leading-tight text-balance">Checked: found in Light's compression program, not in SPL Token</p>
      </div>
      <p className="absolute left-[6vw] top-[81vh] w-[52vw] text-[2.2vw] leading-snug text-pretty">None found does not rule out indirect use</p>
      <div className="absolute right-0 top-[31vh] bottom-0 w-[38vw] bg-primary p-[3.2vw] pr-[6vw] flex flex-col justify-between">
        <p className="text-[2.4vw] leading-snug">The PQ key registry is an unaudited demo:</p>
        <p className="font-display font-bold text-[4.8vw] leading-[1.05] tracking-tight">do not register anything yet</p>
      </div>
    </div>
  );
}
