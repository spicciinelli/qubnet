const base = import.meta.env.BASE_URL;

export default function WalletScan() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[80vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight"><span className="text-primary">1.</span> Wallet scan: which keys are classical?</h2>
      <img src={`${base}favicon.svg`} crossOrigin="anonymous" alt="Qubnet" className="absolute right-[6vw] top-[8vh] w-[3.2vw] h-[3.2vw]" />
      <div className="absolute left-[6vw] top-[24vh] w-[36vw] h-[64vh]">
        <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <path d="M200 10 V390 M10 200 H390" stroke="#111827" strokeOpacity="0.3" strokeWidth="1" />
          <path d="M370 200L367 191L359 183L349 176L340 170L331 165L324 160L317 155L310 151L305 147L299 143L294 139L290 135L285 131L281 127L277 123L273 119L269 115L265 110L261 106L257 101L253 95L249 90L245 83L240 76L235 69L230 60L224 51L217 41L209 33L200 30L191 33L183 41L176 51L170 60L165 69L160 76L155 83L151 90L147 95L143 101L139 106L135 110L131 115L127 119L123 123L119 127L115 131L110 135L106 139L101 143L95 147L90 151L83 155L76 160L69 165L60 170L51 176L41 183L33 191L30 200L33 209L41 217L51 224L60 230L69 235L76 240L83 245L90 249L95 253L101 257L106 261L110 265L115 269L119 273L123 277L127 281L131 285L135 290L139 294L143 299L147 305L151 310L155 317L160 324L165 331L170 340L176 349L183 359L191 367L200 370L209 367L217 359L224 349L230 340L235 331L240 324L245 317L249 310L253 305L257 299L261 294L265 290L269 285L273 281L277 277L281 273L285 269L290 265L294 261L299 257L305 253L310 249L317 245L324 240L331 235L340 230L349 224L359 217L367 209L370 200Z" fill="#ff4a1c" fillOpacity="0.12" stroke="#ff4a1c" strokeWidth="5" strokeLinejoin="round" />
          <circle cx="245" cy="83" r="10" fill="#ff4a1c" stroke="#111827" strokeWidth="3" />
          <rect x="292" y="292" width="20" height="20" fill="#f6f5f0" stroke="#111827" strokeWidth="3" />
        </svg>
        <p className="absolute left-[23.6vw] top-[10.2vh] whitespace-nowrap font-display font-bold text-[2.2vw]">On-curve key</p>
        <p className="absolute left-[25.8vw] top-[51vh] w-[10vw] font-display font-bold text-[2.2vw] leading-tight">Off-curve address</p>
      </div>
      <div className="absolute left-[47vw] right-[6vw] top-[24vh] h-[64vh] flex flex-col justify-between">
        <p className="text-[2.2vw] leading-snug text-pretty">Separates on-curve keys from off-curve program addresses</p>
        <p className="text-[2.2vw] leading-snug text-pretty">Reads balance, tokens, programs and recent transactions</p>
        <div className="bg-accent text-bg flex items-start gap-[1.6vw] p-[1.6vw] ">
          <svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Checked:</span> curve result matched a second implementation on both test wallets</p>
        </div>
        <div className="bg-accent text-bg flex items-start gap-[1.6vw] p-[1.6vw] ">
          <svg viewBox="0 0 24 24" className="w-[2.4vw] h-[2.4vw] shrink-0 mt-[0.4vh]" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M6.5 12.5 L10.5 16.5 L17.5 8" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          <p className="text-[2vw] leading-snug text-pretty"><span className="font-bold">Checked:</span> balances of about 0.04 SOL and 9,000,003 SOL matched the chain</p>
        </div>
      </div>
    </div>
  );
}
