const base = import.meta.env.BASE_URL;

export default function SignatureFit() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">7.</span> Will post-quantum signatures fit?</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <p className="absolute left-[6vw] top-[20vh] w-[86vw] text-[2.2vw] leading-snug text-pretty">Sizes each scheme against 4,096, 8,192 and 12,288 bytes</p>
      <div className="absolute left-[6vw] top-[28vh] w-[88vw] flex flex-col gap-[1.6vh] font-mono font-bold text-[2.2vw]">
        <div className="relative w-[33.333%] h-[9vh] bg-text text-bg flex items-center justify-end pr-[1.6vw]"><div className="absolute left-0 top-0 h-full w-[5.35%] bg-accent" /><span className="absolute left-[2.6vw] text-[1.8vw] font-normal">658</span>4,096</div>
        <div className="w-[66.667%] h-[9vh] bg-text text-bg flex items-center justify-end pr-[1.6vw]">8,192</div>
        <div className="w-full h-[9vh] border-2 border-dashed border-primary bg-bg flex items-center justify-end pr-[1.6vw] font-body text-[2.2vw]">12,288 bytes is a target, not live</div>
      </div>
      <div className="absolute left-[6vw] top-[68vh] w-[41vw] flex flex-col gap-[3vh]">
        <p className="text-[2.2vw] leading-snug text-pretty">Also shows the 64-account and <span className="whitespace-nowrap">64-instruction-trace</span> limits</p>
        <p className="text-[2.2vw] leading-snug text-pretty">Reads a real ML-DSA-44 transaction on Edgenet, a test network</p>
      </div>
      <div className="absolute right-[6vw] top-[68vh] w-[43vw]">
        <div className="bg-accent text-bg flex items-start gap-[1.6vw] p-[1.6vw] ">
          <svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Checked:</span> a 658-byte Mainnet transaction matched the raw bytes</p>
        </div>
      </div>
    </div>
  );
}
