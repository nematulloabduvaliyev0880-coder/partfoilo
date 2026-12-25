import { useEffect, useRef } from "react";

export function Glow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current) ref.current.style.background = `radial-gradient(400px at ${e.clientX}px ${e.clientY}px, rgba(124,58,237,0.15), transparent 70%)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} className="pointer-events-none fixed inset-0 z-20" />;
}

export const tilt = {
  onPointerMove: (e) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  },
  onPointerLeave: (e) => { e.currentTarget.style.transform = ""; },
};
