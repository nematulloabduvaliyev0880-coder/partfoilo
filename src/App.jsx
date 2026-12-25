import { useEffect, useRef, useState } from "react";

// Shu yerga ma'lumotlaringizni yozing
const PHOTO = "/profil.jpg";
const CONTACTS = { GitHub: "https://github.com/nematulloabduvaliyev0880-coder", Telegram: "https://t.me/baron2552", Email: "mailto:nematulloabduvaliyev2010@gmail.com", Instagram: "https://www.instagram.com/abduvaliyeev__/" };

const SKILLS = ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Git", "GitHub", "Responsive Web Design"];

const PROJECTS = [
  { name: "UstaOS", text: "Biznes jarayonlarini raqamlashtirishga mo‘ljallangan boshqaruv platformasi.", tech: "HTML, CSS, JavaScript" },
  { name: "Write AI", text: "Matnlarni qo‘lyozma va kompyuter yozuvi ko‘rinishida tayyorlash loyihasi.", demo: "https://write-ai-delta.vercel.app/" },
  { name: "My Budget", text: "Daromad va xarajatlarni kuzatib, boshqarish loyihasi.", tech: "HTML, CSS, JavaScript" },
  { name: "My Future", text: "Maqsadlarni belgilash va kuzatish platformasi.", demo: "https://life-c81jvauk7-sa-745a.vercel.app/" },
  { name: "My Footer", text: "Frontend amaliyot loyihasi.", demo: "https://my-futer-4ue4mslqg-sa-745a.vercel.app/" },
];

const NAV = [["haqimda", "Haqimda"], ["konikmalar", "Ko‘nikmalar"], ["loyihalar", "Loyihalar"], ["aloqa", "Aloqa"]];

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Reveal({ children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      {children}
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="max-w-5xl mx-auto px-5 py-20">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-bold mb-8">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}

export default function Portfolio() {
  const btn = "px-6 py-3 rounded-full font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-400";
  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans">
      <style>{`
        @keyframes spin-slow { to { transform: rotate(360deg) } }
        .ring-spin { background: conic-gradient(#7c3aed, #22d3ee, #000, #7c3aed); animation: spin-slow 8s linear infinite }
        @media (prefers-reduced-motion: reduce) { .ring-spin { animation: none } }
      `}</style>

      <header className="sticky top-0 z-10 bg-black bg-opacity-90 border-b border-violet-900">
        <nav className="max-w-5xl mx-auto px-5 py-4 flex flex-wrap gap-3 justify-between items-center">
          <button onClick={() => go("bosh")} className="font-bold text-white">Ne'matullo</button>
          <div className="flex gap-4 text-sm">
            {NAV.map(([id, label]) => (
              <button key={id} onClick={() => go(id)} className="hover:text-cyan-400 transition">{label}</button>
            ))}
          </div>
        </nav>
      </header>

      <section id="bosh" className="max-w-5xl mx-auto px-5 py-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <div>
          <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-tight">Ne'matullo<br />Abduvaliyev</h1>
          <p className="mt-4 text-xl text-cyan-400">Junior Frontend Developer</p>
          <p className="mt-3 max-w-md text-gray-400">Zamonaviy, qulay va chiroyli veb-saytlar yarataman.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => go("loyihalar")} className={`${btn} bg-violet-600 text-white hover:bg-violet-500`}>Loyihalarni ko‘rish</button>
            <button onClick={() => go("aloqa")} className={`${btn} border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black`}>Bog‘lanish</button>
          </div>
        </div>
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 shrink-0">
          <div className="ring-spin absolute inset-0 rounded-full" />
          <div className="absolute inset-1 rounded-full bg-black overflow-hidden flex items-center justify-center">
            {PHOTO ? <img src={PHOTO} alt="Ne'matullo Abduvaliyev" className="w-full h-full object-cover" /> : <span className="text-gray-500">Rasm joyi</span>}
          </div>
        </div>
      </section>

      <Section id="haqimda" title="Men haqimda">
        <p className="max-w-2xl text-lg leading-relaxed text-gray-300">
          Men Ne'matullo Abduvaliyev, Frontend dasturlash yo‘nalishida tahsil olyapman. HTML, CSS va JavaScript texnologiyalarini o‘rganib, React yordamida loyihalar yaratish ustida ishlayapman. Maqsadim kuchli Full Stack Developer bo‘lish va xalqaro darajadagi loyihalar yaratish.
        </p>
        <ul className="mt-6 border-l-2 border-violet-600 pl-5 space-y-2 text-gray-400">
          <li>Frontend Development yo‘nalishida tahsil olaman.</li>
          <li>Bilimlarimni mustaqil ravishda oshirib boraman.</li>
          <li>Amaliy loyihalar orqali tajriba to‘playman.</li>
        </ul>
      </Section>

      <Section id="konikmalar" title="Ko‘nikmalar">
        <div className="flex flex-wrap gap-3">
          {SKILLS.map((s) => (
            <span key={s} className="px-5 py-3 rounded-lg border border-violet-800 hover:border-cyan-400 hover:text-cyan-300 transition">{s}</span>
          ))}
        </div>
      </Section>

      <Section id="loyihalar" title="Loyihalarim">
        <div className="divide-y divide-violet-900 border-y border-violet-900">
          {PROJECTS.map((p) => (
            <article key={p.name} className="group py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-violet-400 transition">{p.name}</h3>
                <p className="mt-1 text-gray-400">{p.text}</p>
                {p.tech && <p className="mt-1 text-sm text-cyan-400">{p.tech}</p>}
              </div>
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className={`${btn} shrink-0 text-center border border-violet-600 hover:bg-violet-600 hover:text-white`}>Demoni ochish</a>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section id="aloqa" title="Aloqa">
        <div className="grid sm:grid-cols-2 gap-4">
          {Object.entries(CONTACTS).map(([name, url]) =>
            url ? (
              <a key={name} href={url} target="_blank" rel="noreferrer" className="p-5 rounded-xl border border-violet-700 hover:border-cyan-400 transition">{name}</a>
            ) : (
              <div key={name} className="p-5 rounded-xl border border-gray-800 text-gray-500">{name}: tez orada</div>
            )
          )}
        </div>
      </Section>

      <footer className="text-center text-sm text-gray-600 py-8">© {new Date().getFullYear()} Ne'matullo Abduvaliyev</footer>
    </div>
  );
}
