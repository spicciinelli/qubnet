const base = import.meta.env.BASE_URL;

export default function RiskScore() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">2.</span> Risk label and score</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <p className="absolute left-[6vw] top-[22vh] text-[2.6vw]"><span className="font-bold">Label:</span> the highest severity found</p>
      <div className="absolute left-0 top-[33vh] w-screen h-[34vh] bg-primary px-[6vw] flex flex-col justify-center">
        <p className="text-[2.6vw] font-bold">Score:</p>
        <p className="font-display font-bold text-[7vw] leading-[1.1] tracking-tight whitespace-nowrap">max(10, 100 − deductions),</p>
        <p className="text-[2.6vw]">with every deduction listed</p>
      </div>
      <div className="absolute left-[6vw] right-[6vw] top-[74vh] flex items-center gap-[4vw]">
        <div className="bg-accent text-bg flex items-start gap-[1.6vw] p-[1.6vw] w-[48vw]">
          <svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Checked:</span> tests keep the published weights equal to the server's</p>
        </div>
        <p className="flex-1 text-[2.2vw] leading-snug text-pretty">The weights are Qubnet's own, not a standard</p>
      </div>
    </div>
  );
}
