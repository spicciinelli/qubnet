const base = import.meta.env.BASE_URL;

export default function Cover() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <div className="absolute right-0 top-0 h-full w-[42vw] bg-primary" />
      <img src={`${base}app-scan.png`} crossOrigin="anonymous" alt="Qubnet address-entry panel: What still depends on Ed25519?" className="absolute right-[4vw] top-[30.8vh] w-[34vw] h-[38.5vh] object-cover border border-text" />
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet logo mark" className="absolute left-[6vw] top-[8vh] w-[7vw] h-[7vw]" />
      <div className="absolute left-[6vw] top-[29vh] w-[48vw]">
        <h1 className="font-display font-bold text-[12vw] leading-[0.95] tracking-tight">Qubnet</h1>
        <p className="mt-[2.4vh] text-[3vw] leading-tight text-balance">The post-quantum exposure instrument for Solana</p>
      </div>
      <div className="absolute left-[6vw] bottom-[8vh] w-[46vw] border-t border-text pt-[2.4vh]">
        <p className="text-[2.4vw] font-bold"><a href="https://qubnet.dev" target="_blank" rel="noopener noreferrer" className="underline decoration-primary underline-offset-[0.6vh]">qubnet.dev</a></p>
        <p className="mt-[1.4vh] text-[2vw] leading-snug">Public data in, no signature requested for scans</p>
      </div>
    </div>
  );
}
