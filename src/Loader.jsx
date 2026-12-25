import { useEffect, useState } from "react";

const STEPS = ["HTML5 yuklanmoqda", "CSS3 va Tailwind ulanmoqda", "JavaScript ishga tushmoqda", "React komponentlari yig‘ilmoqda", "Loyihalar tayyorlanmoqda", "Tayyor!"];
const R = 110;
const C = 2 * Math.PI * R;
const STARS = Array.from({ length: 40 }, (_, i) => ({ left: (i * 37) % 100, top: (i * 61) % 100, delay: (i % 10) / 5 }));

export default function Loader({ onDone }) {
  const [p, setP] = useState(0);
  const [leave, setLeave] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const time = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 3200;
    let frame, start;
    const tick = (now) => {
      start ??= now;
      const t = Math.min((now - start) / time, 1);
      setP(Math.round((t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)) * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    if (p < 100) return;
    const a = setTimeout(() => setLeave(true), 400);
    const b = setTimeout(onDone, 1400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [p, onDone]);

  const half = "absolute inset-x-0 h-1/2 bg-black transition-transform duration-1000 ease-in-out";
  return (
    <div className="fixed inset-0 z-50 font-mono" role="status" aria-label="Sayt yuklanmoqda">
      <div className={`${half} top-0 border-b border-violet-600 ${leave ? "-translate-y-full" : ""}`} />
      <div className={`${half} bottom-0 ${leave ? "translate-y-full" : ""}`} />
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-8 transition duration-500 ${leave ? "opacity-0 scale-150" : ""}`}>
        {STARS.map((s, i) => (
          <span key={i} className="absolute w-1 h-1 rounded-full bg-cyan-400 animate-pulse" style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s` }} />
        ))}
        <div className="relative w-64 h-64">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-violet-700 animate-spin [animation-duration:10s]" />
          <div className="absolute inset-8 rounded-full border-t-2 border-cyan-400 animate-spin" />
          <svg viewBox="0 0 256 256" className="absolute inset-0 -rotate-90">
            <circle cx="128" cy="128" r={R} fill="none" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p / 100)} style={{ filter: "drop-shadow(0 0 8px #7c3aed)" }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-white tabular-nums">{p}%</div>
        </div>
        <p className="tracking-widest text-violet-400">NE'MATULLO.DEV</p>
        <p className="text-sm text-cyan-300">&gt; {STEPS[Math.min(Math.floor(p / 20), 5)]}</p>
        <button onClick={onDone} className="absolute bottom-6 text-xs text-gray-500 hover:text-white">O‘tkazib yuborish →</button>
      </div>
    </div>
  );
}
