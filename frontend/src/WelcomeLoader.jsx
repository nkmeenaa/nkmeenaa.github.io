import { useEffect, useState } from "react";

const GREETINGS = [
  { text: "Hello", lang: "English" },
  { text: "नमस्ते", lang: "Hindi" },
];

export default function WelcomeLoader() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % GREETINGS.length),
      1700
    );
    return () => clearInterval(id);
  }, []);

  const current = GREETINGS[index];

  return (
    <main
      aria-busy="true"
      className="welcome-root relative flex min-h-screen items-center overflow-hidden px-6 py-12 text-[#16211f] sm:px-10"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Noto+Sans+Devanagari:wght@700&display=swap');

        .welcome-root {
          background:
            radial-gradient(ellipse at 82% 18%, rgba(31, 111, 92, 0.11), transparent 34rem),
            radial-gradient(ellipse at 10% 100%, rgba(242, 184, 75, 0.13), transparent 28rem),
            #f3f5f1;
          font-family: 'Bricolage Grotesque', system-ui, sans-serif;
        }
        .welcome-grid {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(22, 33, 31, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(22, 33, 31, 0.025) 1px, transparent 1px);
          background-size: 52px 52px;
          mask-image: linear-gradient(to bottom, black, transparent 82%);
          pointer-events: none;
        }
        .welcome-word {
          min-height: 1.18em;
          font-family: 'Bricolage Grotesque', 'Noto Sans Devanagari', system-ui, sans-serif;
          font-weight: 800;
          font-size: clamp(4.5rem, 17vw, 11rem);
          line-height: 1.18;
          letter-spacing: -0.065em;
          animation: word-arrive 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .welcome-track {
          position: relative;
          height: 4px;
          overflow: hidden;
          border-radius: 999px;
          background: rgba(22, 33, 31, 0.1);
        }
        .welcome-track::after {
          position: absolute;
          inset: 0 auto 0 0;
          width: 34%;
          border-radius: inherit;
          background: #1f6f5c;
          content: "";
          animation: track-run 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        .welcome-orbit {
          position: absolute;
          border: 1px solid rgba(31, 111, 92, 0.15);
          border-radius: 50%;
          animation: orbit-breathe 7s ease-in-out infinite;
        }
        .welcome-enter {
          animation: enter 0.7s 0.1s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes word-arrive {
          from { clip-path: inset(0 100% 0 0); transform: translateY(0.06em); }
          to { clip-path: inset(0); transform: translateY(0); }
        }
        @keyframes enter {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes track-run {
          from { transform: translateX(-110%); }
          to { transform: translateX(310%); }
        }
        @keyframes orbit-breathe {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.035); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .welcome-word, .welcome-enter, .welcome-track::after, .welcome-orbit {
            animation: none;
          }
          .welcome-track::after { width: 100%; }
        }
      `}</style>

      <div aria-hidden="true" className="welcome-grid" />
      <div
        aria-hidden="true"
        className="welcome-orbit -right-52 -top-56 h-[38rem] w-[38rem] sm:-right-40 sm:-top-48 sm:h-[48rem] sm:w-[48rem]"
      />
      <div
        aria-hidden="true"
        className="welcome-orbit -right-24 -top-28 h-[25rem] w-[25rem] sm:-right-8 sm:-top-24 sm:h-[34rem] sm:w-[34rem]"
        style={{ animationDelay: "-3.5s" }}
      />

      <div className="welcome-enter relative mx-auto w-full max-w-6xl">
        <header className="mb-20 flex items-center gap-3 sm:mb-28">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1f6f5c] text-sm font-bold text-white shadow-[0_8px_24px_-12px_rgba(31,111,92,0.8)]">
            N
          </span>
          <span className="text-sm font-semibold tracking-wide text-[#46544f]">
            PERSONAL PORTFOLIO
          </span>
        </header>

        <section className="max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1f6f5c]">
            A little something is on its way
          </p>
          <div aria-hidden="true">
            <h1 key={current.text} className="welcome-word">
              {current.text}
            </h1>
          </div>
          <p className="mt-5 text-2xl font-medium tracking-tight sm:text-3xl">
            Welcome to my portfolio.
          </p>
          <p className="mt-2 max-w-md text-base leading-relaxed text-[#5e6b67]">
            Bringing everything together. This will only take a moment.
          </p>

          <div className="mt-9 flex max-w-sm items-center gap-3 rounded-2xl border border-[#dce3dc] bg-white/75 p-4 shadow-[0_16px_50px_-36px_rgba(22,33,31,0.45)] backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1f6f5c]/10"
            >
              <span className="h-2 w-2 rounded-full bg-[#1f6f5c]" />
              <span className="absolute inset-0 animate-ping rounded-full border border-[#1f6f5c]/25 motion-reduce:animate-none" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">Loading the good stuff</p>
              <div className="welcome-track mt-2.5" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-[#718078]">PLEASE WAIT</span>
          </div>
        </section>

        <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          Welcome to my portfolio. Loading.
        </span>
      </div>
    </main>
  );
}
