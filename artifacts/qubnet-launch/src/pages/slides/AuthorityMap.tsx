const base = import.meta.env.BASE_URL;

export default function AuthorityMap() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">5.</span> Program authority map</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <div className="absolute left-[6vw] top-[19vh] w-[45vw] h-[76vh] flex flex-col justify-between">
        <p className="text-[2vw] leading-snug text-pretty">Paste a program ID: upgrade authority, likely admin keys, referenced mints, traced multisigs</p>
        <p className="text-[2vw] leading-snug text-pretty">Flags Mainnet programs that must be rebuilt for sBPF v3 before any upgrade</p>
        <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Marinade:</span> 6 controlling addresses, 1 an ordinary Ed25519 key</p>
        <div className="bg-accent text-bg flex items-start gap-[1.6vw] p-[1.6vw] ">
          <svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Checked:</span> Marinade's admin key matched the raw account bytes. Marinade and Drift are flagged, Jupiter is not, matching their program headers</p>
        </div>
        <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Drift:</span> upgrade authority traced to a 4-of-7 multisig; stored admin keys could not be read</p>
      </div>
      <img src={`${base}app-marinade-map.png`} crossOrigin="anonymous" alt="Qubnet program authority map for Marinade: 6 controlling addresses, 1 ordinary Ed25519 key" className="absolute right-[6vw] top-[28vh] w-[39vw] h-[48.1vh] object-cover object-top border border-text" />
    </div>
  );
}
