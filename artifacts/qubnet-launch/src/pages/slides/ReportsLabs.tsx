const base = import.meta.env.BASE_URL;

export default function ReportsLabs() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">9.</span> Reports, privacy and labs</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <div className="absolute left-[6vw] right-[6vw] top-[21vh] grid grid-cols-2 gap-[4vw]">
        <p className="text-[2.2vw] leading-snug text-pretty border-t border-text/30 pt-[2.2vh]">Redacted summary leaves out address, balances and RPC endpoint</p>
        <p className="text-[2.2vw] leading-snug text-pretty border-t border-text/30 pt-[2.2vh]">Server logs do not record request bodies; RPC providers keep their own records</p>
      </div>
      <div className="absolute left-0 top-[42vh] bottom-0 w-screen bg-text" />
      <img src={`${base}app-signing-record.png`} crossOrigin="anonymous" alt="Signing Studio record showing ML-DSA-44 verified locally, 2,420 bytes" className="absolute left-[6vw] top-[48vh] w-[41vw] h-[44.2vh] object-cover object-top" />
      <div className="absolute right-[6vw] top-[48vh] w-[42vw] h-[44.2vh] text-bg flex flex-col justify-between">
        <p className="text-[2.6vw] leading-snug"><span className="font-bold text-primary">Labs:</span> Signing Studio creates and checks ML-DSA-44 signatures in your browser</p>
        <p className="text-[2.2vw] leading-snug text-pretty">A memo receipt publishes a hash; Solana does not verify the ML-DSA signature</p>
      </div>
    </div>
  );
}
