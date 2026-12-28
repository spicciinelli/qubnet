export default function TokenAuthorities() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[33vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">4.</span> Token, stake and nonce authorities</h2>
      <div className="absolute left-[6vw] bottom-[8vh] w-[33vw]">
        <p className="text-[2.2vw] leading-snug text-pretty border-t border-text/30 py-[2.4vh]">Delegates, close authorities and Token-2022 extensions</p>
        <p className="text-[2.2vw] leading-snug text-pretty border-t border-text/30 pt-[2.4vh]">Stake and durable-nonce accounts the wallet controls</p>
      </div>
      <div className="absolute right-0 top-0 h-full w-[56vw] bg-accent text-bg pl-[4vw] pr-[6vw] flex flex-col justify-center">
        <div className="flex items-center gap-[1.2vw] text-[2.2vw] font-bold"><svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg><p>Checked on the large wallet:</p></div>
        <div className="mt-[2.4vh] grid grid-cols-2 gap-[2vw]">
          <div><p className="font-display font-bold text-[7.5vw] leading-none tracking-tight">3,224</p><p className="mt-[1vh] text-[2.2vw] leading-snug">token accounts,</p></div>
          <div><p className="font-display font-bold text-[7.5vw] leading-none tracking-tight">20</p><p className="mt-[1vh] text-[2.2vw] leading-snug">outside close authorities</p></div>
        </div>
        <div className="my-[4.5vh] border-t border-bg/50" />
        <div className="flex items-center gap-[1.2vw] text-[2.2vw] font-bold"><svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg><p>Checked:</p></div>
        <div className="mt-[2.4vh] grid grid-cols-2 gap-[2vw]">
          <div><p className="font-display font-bold text-[7.5vw] leading-none tracking-tight">4</p><p className="mt-[1vh] text-[2.2vw] leading-snug">stake and</p></div>
          <div><p className="font-display font-bold text-[7.5vw] leading-none tracking-tight">13</p><p className="mt-[1vh] text-[2.2vw] leading-snug">nonce accounts matched direct RPC searches</p></div>
        </div>
      </div>
    </div>
  );
}
