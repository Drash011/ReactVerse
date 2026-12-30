import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./app/store";
import { decrement, increment, reset } from "./features/counter/counterSlice";

export default function App() {
  const count = useSelector((state: RootState) => state.counter);
  const dispatch = useDispatch();

  return (
    <main className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#09070d] px-4 py-8 font-sans text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#241526_0%,#130e19_48%,#08070c_100%)]" />

      <div className="pointer-events-none absolute -left-40 top-[8%] h-112.5 w-112.5 rounded-full bg-[#8051a8]/20 blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 bottom-[5%] h-112.5 w-112.5 rounded-full bg-[#873b55]/15 blur-[10px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-100 w-100 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6b477]/[0.08] blur-[130px]" />
      <section className="group relative z-10 w-full max-w-116.25 overflow-hidden rounded-[30px] border border-[#d6b477]/30 bg-linear-to-br from-[#30202f]/95 via-[#1c1420]/95 to-[#100c14]/95 shadow-[0_40px_110px_rgba(0,0,0,0.65),0_0_70px_rgba(214,180,119,0.08),inset_0_1px_1px_rgba(255,255,255,0.20)] backdrop-blur-[45px] transition-all duration-700 hover:border-[#e8c98d]/50">
        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-[#f4d49a] to-transparent shadow-[0_0_15px_rgba(244,212,154,0.5)]" />

        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-300/10 blur-[85px]" />

        <div className="pointer-events-none absolute -bottom-32 -left-24 h-64 w-64 rounded-full bg-purple-500/10 blur-[90px]" />

        <div className="relative z-10 px-7 pb-8 pt-9 sm:px-9">
          <div className="text-center">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-7 bg-linear-to-r from-transparent to-[#d6b477]" />

              <span className="text-[9px] font-semibold tracking-[0.32em] text-[#e4c99e]">
                INTERACTIVE EXPERIENCE
              </span>

              <span className="h-px w-7 bg-linear-to-l from-transparent to-[#d6b477]" />
            </div>

            <h1 className="font-serif text-4xl font-medium leading-[0.98] tracking-[-0.065em]">
              <span className="text-[#fff8ed]">Hello </span>

              <span className="bg-linear-to-r from-[#fff1d1] via-[#dfba7c] to-[#ad7941] bg-clip-text text-transparent">
                Redux.
              </span>
            </h1>

            <p className="mt-4 text-[11px] leading-[1.9] text-[#c4b4b9]">
              A little interaction. A seamless experience.
              <br />
              Control every count with precision.
            </p>
          </div>

          <div
            className="group relative mt-8 overflow-hidden rounded-[22px] border border-[#d6b477]/30 bg-linear-to-br from-white/9
           via-[#2b1d2a]/80 to-[#170f19]/95 p-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.20),inset_0_-1px_1px_rgba(214,180,119,0.10),0_22px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition-all duration-500 hover:border-[#e8c98d]/50 sm:px-4 sm:py-4"
          >
            <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-amber-300/12 blur-[75px]" />

            <div className="pointer-events-none absolute -bottom-24 -left-16 h-40 w-40 rounded-full bg-purple-400/10 blur-[65px]" />

            <div className="relative flex items-center justify-between">
              <span className="text-[9px] font-semibold tracking-[0.2em] text-[#d1c0b9]">
                YOUR CURRENT VALUE
              </span>

              <span className="flex items-center gap-2 text-[9px] tracking-[0.15em] text-[#e8c98d]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f3ca7b] shadow-[0_0_12px_#f3ca7b]" />
                LIVE
              </span>
            </div>

            <div className="relative flex w-full items-center justify-center overflow-visible py-4">
              <h2
                key={count}
                className="w-full whitespace-nowrap animate-[fadeIn_0.35s_ease-out] bg-linear-to-b from-[#fff6df] via-[#e9c27e] to-[#ad7437] bg-clip-text text-center font-serif text-6xl font-medium leading-[1.15] tracking-[-0.065em] tabular-nums text-transparent drop-shadow-[0_0_30px_rgba(227,180,103,0.30)]"
              >
                {count}
              </h2>
            </div>

            <div className="relative flex items-center justify-between border-t border-[#d6b477]/20 pt-4">
              <span className="text-[8px] tracking-[0.16em] text-[#b9a9a5]">
                COUNTER STATUS
              </span>

              <span className="flex items-center gap-2 text-[8px] tracking-[0.15em] text-[#dfc18d]">
                <span className="h-1 w-1 rounded-full bg-[#e6bd79] shadow-[0_0_8px_#e6bd79]" />
                ACTIVE / 001
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              onClick={() => dispatch(decrement())}
              className="group flex h-13 items-center justify-center gap-2 rounded-xl border border-[#d6b477]/25 bg-linear-to-br from-white/[0.09] to-[#241a25]/40 text-[11px] font-semibold text-[#f0e4d9] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e4bd80]/60 hover:bg-[#d6b477]/[0.10] hover:shadow-[0_10px_30px_rgba(214,180,119,0.12)] active:scale-[0.97]"
            >
              <span className="text-xl font-light text-[#dfbd82] transition-transform duration-300 group-hover:scale-125">
                −
              </span>
              Decrement
            </button>

            <button
              onClick={() => dispatch(increment())}
              className="group relative flex h-13 items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#ffe2a9]/70 bg-linear-to-br from-[#f8dda5] via-[#d9ae68] to-[#a87339] text-[11px] font-semibold text-[#28190f] shadow-[0_10px_30px_rgba(211,165,91,0.25),inset_0_1px_0_rgba(255,255,255,0.55)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(214,180,119,0.40)] active:scale-[0.97]"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/35] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <span className="relative text-xl font-light">+</span>

              <span className="relative">Increment</span>
            </button>
          </div>

          {/* RESET */}
          <div className="mt-5 text-center">
            <button
              onClick={() => dispatch(reset())}
              className="group inline-flex items-center gap-2 text-[9px] font-medium tracking-[0.23em] text-[#b9a9a5] transition-all duration-300 hover:text-[#f2d39b]"
            >
              <span className="text-base text-[#d6b477] transition-transform duration-500 group-hover:-rotate-180">
                ↻
              </span>
              RESET COUNTER
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-12 right-12 h-px bg-linear-to-r from-transparent via-[#d6b477]/60 to-transparent" />
      </section>

      <div className="pointer-events-none absolute bottom-5 left-7 right-7 hidden justify-between text-[8px] tracking-[0.2em] text-[#d6b477]/50 sm:flex">
        <span>DESIGNED TO FEEL DIFFERENT.</span>

        <span>EST. 2026</span>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </main>
  );
}
