const base = import.meta.env.BASE_URL;

export default function AuthorityWatch() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">6.</span> Multisigs and Authority Watch</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <div className="absolute left-[6vw] right-[6vw] top-[22vh] h-[27vh] flex items-center gap-[1.6vw]">
        <div className="flex-1 h-full bg-text text-bg flex items-center justify-center font-display font-bold text-[3.6vw]">Baseline</div>
        <svg viewBox="0 0 60 24" className="w-[4vw] h-[1.6vw] shrink-0" aria-hidden="true"><path d="M0 12 H54 M44 3 L55 12 L44 21" fill="none" stroke="#111827" strokeWidth="3" /></svg>
        <div className="flex-1 h-full border-2 border-text bg-bg flex items-center justify-center font-display font-bold text-[3.6vw]">Check</div>
        <svg viewBox="0 0 60 24" className="w-[4vw] h-[1.6vw] shrink-0" aria-hidden="true"><path d="M0 12 H54 M44 3 L55 12 L44 21" fill="none" stroke="#111827" strokeWidth="3" /></svg>
        <div className="w-[40vw] h-full flex flex-col gap-[1.6vh]">
          <div className="flex-1 bg-primary flex items-center justify-between px-[2vw] font-display font-bold text-[2.2vw] whitespace-nowrap"><span>Changed</span><span>Alert</span></div>
          <div className="flex-1 border-2 border-dashed border-text bg-bg flex items-center justify-between px-[2vw] font-display font-bold text-[2.2vw] whitespace-nowrap"><span>Missing data</span><span>Not “unchanged”</span></div>
        </div>
      </div>
      <div className="absolute left-[6vw] top-[56vh] w-[41vw] h-[34vh] flex flex-col justify-between">
        <p className="text-[2.2vw] leading-snug text-pretty"><span className="font-bold">Squads v4:</span> threshold, time lock and which members are Ed25519 keys</p>
        <p className="text-[2.2vw] leading-snug text-pretty"><span className="font-bold">Watch:</span> approve a baseline, then check for authority changes</p>
      </div>
      <div className="absolute right-[6vw] top-[56vh] w-[43vw] h-[34vh] flex flex-col justify-between">
        <div className="bg-accent text-bg flex items-start gap-[1.6vw] p-[1.6vw] ">
          <svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Checked by tests:</span> changes raise an alert, and missing data never counts as unchanged</p>
        </div>
        <p className="text-[2.2vw] leading-snug text-pretty">Checks run only while Qubnet is open</p>
      </div>
    </div>
  );
}
