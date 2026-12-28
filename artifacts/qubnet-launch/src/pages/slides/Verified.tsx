const base = import.meta.env.BASE_URL;

export default function Verified() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight">What we verified, and what we did not</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <div className="absolute left-0 top-[22vh] w-[58vw] h-[50vh] bg-accent text-bg pl-[6vw] pr-[3.2vw] py-[5vh] flex flex-col justify-between">
        <div className="grid grid-cols-4 gap-[2vw]">
          <div><p className="font-display font-bold text-[7vw] leading-none">31</p><p className="mt-[1vh] text-[2vw] leading-snug">scan tests,</p></div>
          <div><p className="font-display font-bold text-[7vw] leading-none">15</p><p className="mt-[1vh] text-[2vw] leading-snug">other web tests,</p></div>
          <div><p className="font-display font-bold text-[7vw] leading-none">51</p><p className="mt-[1vh] text-[2vw] leading-snug">Python and</p></div>
          <div><p className="font-display font-bold text-[7vw] leading-none">5</p><p className="mt-[1vh] text-[2vw] leading-snug">Rust SDK tests passed</p></div>
        </div>
        <div className="border-t border-bg/50 pt-[3vh] flex items-start gap-[1.6vw]">
          <svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          <p className="text-[2.2vw] leading-snug text-pretty">Live results compared with independent chain reads</p>
        </div>
      </div>
      <div className="absolute left-[62vw] right-[6vw] top-[22vh] h-[50vh] flex flex-col justify-between border-y-2 border-primary py-[5vh]">
        <p className="font-display font-bold text-[4.4vw] leading-[1.05]">Not a security audit</p>
        <p className="text-[2.2vw] leading-snug text-pretty">Does not find every authority or protect any asset</p>
      </div>
      <p className="absolute left-[6vw] bottom-[8vh] font-display font-bold text-[5vw] leading-none tracking-tight">Try it: <a href="https://qubnet.dev" target="_blank" rel="noopener noreferrer" className="underline decoration-primary underline-offset-[1vh]">qubnet.dev</a></p>
    </div>
  );
}
