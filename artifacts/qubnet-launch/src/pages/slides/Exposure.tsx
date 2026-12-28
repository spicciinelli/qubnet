export default function Exposure() {
  return (
    <div className="w-screen h-screen overflow-hidden relative grid-paper text-text font-body">
      <h2 className="absolute left-[6vw] top-[8vh] w-[46vw] font-display font-bold text-[4vw] leading-[1.05] tracking-tight">Your key is not your whole exposure</h2>
      <div className="absolute left-[6vw] top-[30vh] w-[48vw]">
        <p className="text-[2.2vw] leading-snug text-pretty border-t border-text/30 py-[2.2vh]">For an ordinary wallet, the address is the Ed25519 public key</p>
        <p className="text-[2.2vw] leading-snug text-pretty border-t border-text/30 py-[2.2vh]">Other keys can change your programs and tokens</p>
        <p className="text-[2.2vw] leading-snug text-pretty border-t border-text/30 py-[2.2vh]">A large enough quantum computer could derive Ed25519 private keys; none is known today</p>
        <p className="text-[2.2vw] leading-snug text-pretty border-t border-text/30 py-[2.2vh]">Qubnet maps what it can read, and says what it cannot</p>
      </div>
      <div className="absolute right-0 top-0 h-full w-[40vw] bg-text text-bg">
        <svg viewBox="0 0 400 562" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <path d="M200 150 V265 H105 V350 M200 265 H295 V350 M105 430 V505 H295 V430" fill="none" stroke="#f6f5f0" strokeWidth="2" />
        </svg>
        <div className="absolute left-[10vw] top-[12vh] w-[20vw] h-[15vh] bg-primary text-text flex items-center justify-center font-display font-bold text-[3vw]">Your key</div>
        <div className="absolute left-[3vw] top-[60vh] w-[15vw] h-[16vh] bg-bg text-text flex items-center justify-center font-display font-bold text-[2.6vw]">Programs</div>
        <div className="absolute right-[3vw] top-[60vh] w-[15vw] h-[16vh] bg-bg text-text flex items-center justify-center font-display font-bold text-[2.6vw]">Tokens</div>
        <div className="absolute left-[10vw] top-[83vh] w-[20vw] h-[11vh] bg-primary text-text flex items-center justify-center font-display font-bold text-[2.6vw]">Other keys</div>
      </div>
    </div>
  );
}
