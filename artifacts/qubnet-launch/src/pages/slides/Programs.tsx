const base = import.meta.env.BASE_URL;

export default function Programs() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">3.</span> Programs and upgrade authorities</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <p className="absolute left-[6vw] top-[20vh] w-[80vw] text-[2.2vw] leading-snug text-pretty">Shows which programs can still change, and who can change them</p>
      <p className="absolute left-[6vw] top-[32vh] text-[2.2vw] font-bold">Small wallet, last 50 transactions:</p>
      <div className="absolute left-[6vw] right-[6vw] top-[39vh] grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[0.8vw]">
        <div className="h-[9vh] bg-primary" />
        <div className="h-[9vh] bg-primary" />
        <div className="h-[9vh] bg-primary" />
        <div className="h-[9vh] bg-text" />
        <div className="h-[9vh] bg-text" />
        <div className="h-[9vh] bg-text" />
        <div className="h-[9vh] bg-text" />
        <div className="h-[9vh] bg-text" />
        <div className="h-[9vh] border-2 border-text bg-bg" />
        <div className="h-[9vh] border-2 border-text bg-bg" />
        <div className="h-[9vh] border-2 border-text bg-bg" />
        <div className="h-[9vh] border-2 border-text bg-bg" />
        <div className="h-[9vh] border-2 border-text bg-bg" />
        <div className="h-[9vh] border-2 border-text bg-bg" />
        <div className="h-[9vh] border-2 border-text bg-bg" />
      </div>
      <div className="absolute left-[6vw] right-[6vw] top-[52vh] grid grid-cols-12 gap-[2vw] items-end">
        <div className="col-span-3"><p className="font-display font-bold text-[7vw] leading-none">15</p><p className="mt-[0.8vh] text-[2.2vw]">programs</p></div>
        <div className="col-span-3"><p className="font-display font-bold text-[7vw] leading-none">8</p><p className="mt-[0.8vh] flex items-center gap-[0.8vw] text-[2.2vw]"><span className="w-[1.6vw] h-[1.6vw] bg-primary" /><span className="w-[1.6vw] h-[1.6vw] bg-text" />upgradeable</p></div>
        <div className="col-span-6"><p className="font-display font-bold text-[7vw] leading-none text-primary">3</p><p className="mt-[0.8vh] flex items-center gap-[0.8vw] text-[2.2vw]"><span className="w-[1.6vw] h-[1.6vw] bg-primary" />with an Ed25519 upgrade key</p></div>
      </div>
      <div className="absolute left-[6vw] right-[6vw] top-[79vh]">
        <div className="bg-accent text-bg flex items-start gap-[1.6vw] p-[1.6vw] ">
          <svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Checked:</span> 8 of 8 and 6 of 6 authorities matched raw program data on two wallets</p>
        </div>
      </div>
    </div>
  );
}
