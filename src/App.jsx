import { useCallback, useEffect, useRef, useState } from "react";
import { Glow, tilt } from "./Extras.jsx";
import Loader from "./Loader.jsx";

const PATH = [
  ["Asoslar", "HTML5, CSS3, JavaScript va responsive dizayn", "Ko‘nikmam"],
  ["Zamonaviy frontend", "React va Tailwind CSS", "Ko‘nikmam"],
  ["Jamoaviy vositalar", "Git va GitHub", "Ko‘nikmam"],
  ["Backend", "Server, API va ma’lumotlar bazasi", "Reja"],
  ["Full Stack", "Xalqaro darajadagi loyihalar yaratish", "Maqsad"],
];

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

const NAV = [["haqimda", "Haqimda"], ["konikmalar", "Ko‘nikmalar"], ["yol", "Yo‘lim"], ["loyihalar", "Loyihalar"], ["aloqa", "Aloqa"]];

const ROLES = ["Junior Frontend Developer", "React Developer", "Kelajakdagi Full Stack Developer"];
const EMAIL = CONTACTS.Email.replace("mailto:", "");

function Typing() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = ROLES[i];
    const t = setTimeout(() => {
      if (!del && n === word.length) setDel(true);
      else if (del && n === 0) { setDel(false); setI((i + 1) % ROLES.length); }
      else setN(n + (del ? -1 : 1));
    }, !del && n === word.length ? 1600 : del ? 35 : 70);
    return () => clearTimeout(t);
  }, [i, n, del]);
  return <span>{ROLES[i].slice(0, n)}<span className="animate-pulse">|</span></span>;
}

function useScroll() {
  const [state, setState] = useState({ progress: 0, active: "bosh" });
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      let active = "bosh";
      NAV.forEach(([id]) => {
        if (document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight / 3) active = id;
      });
      if (window.scrollY >= max - 2) active = "aloqa";
      setState({ progress: max > 0 ? (window.scrollY / max) * 100 : 0, active });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

function ContactForm() {
  const [copied, setCopied] = useState(false);
  const field = "w-full p-4 rounded-xl bg-transparent border border-violet-800 focus:border-cyan-400 outline-none";
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio: " + f.get("name"))}&body=${encodeURIComponent(f.get("message"))}`;
  };
  const copy = () => navigator.clipboard.writeText(EMAIL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }).catch(() => {});
  return (
    <form onSubmit={send} className="mt-8 grid gap-4 max-w-xl">
      <input name="name" required placeholder="Ismingiz" aria-label="Ismingiz" className={field} />
      <textarea name="message" required rows="4" placeholder="Xabaringiz" aria-label="Xabaringiz" className={field} />
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="px-6 py-3 rounded-full font-semibold bg-violet-600 text-white hover:bg-violet-500">Xat yozish</button>
        <button type="button" onClick={copy} className="px-6 py-3 rounded-full border border-cyan-400 text-cyan-300">{copied ? "Nusxalandi ✓" : "Emailni nusxalash"}</button>
      </div>
    </form>
  );
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Reveal({ children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0 });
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
  const { progress, active } = useScroll();
  const [menu, setMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const finish = useCallback(() => setLoading(false), []);
  const [filter, setFilter] = useState("Barchasi");
  const list = PROJECTS.filter((p) => filter === "Barchasi" || p.demo);
  const btn = "px-6 py-3 rounded-full font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-400";
  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans">
      <style>{`
        @keyframes spin-slow { to { transform: rotate(360deg) } }
        .ring-spin { background: conic-gradient(#7c3aed, #22d3ee, #000, #7c3aed); animation: spin-slow 8s linear infinite }
        @media (prefers-reduced-motion: reduce) { .ring-spin { animation: none } }
      `}</style>

      {loading && <Loader onDone={finish} />}
      <Glow />

      <header className="sticky top-0 z-10 bg-black bg-opacity-90 border-b border-violet-900">
        <nav className="max-w-5xl mx-auto px-5 py-4 flex flex-wrap gap-3 justify-between items-center">
          <button onClick={() => go("bosh")} className="font-bold text-white">Ne'matullo</button>
          <button onClick={() => setMenu(!menu)} className="sm:hidden text-2xl" aria-label="Menyu" aria-expanded={menu}>{menu ? "✕" : "☰"}</button>
          <div className={`${menu ? "flex" : "hidden"} w-full flex-col items-start gap-3 sm:flex sm:w-auto sm:flex-row sm:gap-5 text-sm`}>
            {NAV.map(([id, label]) => (
              <button key={id} onClick={() => { setMenu(false); go(id); }} className={`hover:text-cyan-400 transition ${active === id ? "text-cyan-400 font-semibold" : ""}`}>{label}</button>
            ))}
          </div>
        </nav>
        <div className="h-0.5 bg-linear-to-r from-violet-600 to-cyan-400" style={{ width: `${progress}%` }} />
      </header>

      <section id="bosh" className="max-w-5xl mx-auto px-5 py-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <div>
          <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-tight">Ne'matullo<br />Abduvaliyev</h1>
          <p className="mt-4 text-xl text-cyan-400 min-h-7"><Typing /></p>
          <p className="mt-3 max-w-md text-gray-400">Zamonaviy, qulay va chiroyli veb-saytlar yarataman.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => go("loyihalar")} className={`${btn} bg-violet-600 text-white hover:bg-violet-500`}>Loyihalarni ko‘rish</button>
            <button onClick={() => go("aloqa")} className={`${btn} border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black`}>Bog‘lanish</button>
            <a href="/cv.pdf" download="Nematullo-Abduvaliyev-CV.pdf" className={`${btn} bg-cyan-400 text-black hover:bg-cyan-300`}>⬇ CV yuklab olish</a>
          </div>
          <div className="mt-8 flex gap-8">
            {[[PROJECTS.length, "loyiha"], [SKILLS.length, "ko‘nikma"]].map(([n, l]) => (
              <p key={l}><b className="block text-3xl text-white">{n}</b><span className="text-gray-500">{l}</span></p>
            ))}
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

      <Section id="yol" title="Mening yo‘lim">
        <ol className="border-l-2 border-violet-700 ml-2">
          {PATH.map(([name, text, tag]) => (
            <li key={name} className="relative pl-8 pb-8">
              <span className="absolute -left-2 top-1.5 w-3.5 h-3.5 rounded-full bg-cyan-400 ring-4 ring-violet-900" />
              <h3 className="text-xl font-bold text-white">{name} <span className="ml-2 text-xs font-normal text-cyan-300 border border-violet-600 rounded-full px-2 py-1">{tag}</span></h3>
              <p className="mt-1 text-gray-400">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="loyihalar" title="Loyihalarim">
        <div className="flex gap-3 mb-6">
          {["Barchasi", "Demosi bor"].map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`px-4 py-2 rounded-full border border-violet-700 text-sm ${filter === f ? "bg-violet-600 text-white" : ""}`}>{f}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {list.map((p) => (
            <article key={p.name} {...tilt} className="group p-6 rounded-2xl border border-violet-900 hover:border-cyan-400 hover:-translate-y-1 transition flex flex-col items-start justify-between gap-4">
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
        <ContactForm />
      </Section>

      {progress > 20 && (
        <button onClick={() => go("bosh")} aria-label="Yuqoriga" className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-violet-600 text-white text-xl shadow-lg">↑</button>
      )}

      <footer className="text-center text-sm text-gray-600 py-8">© {new Date().getFullYear()} Ne'matullo Abduvaliyev</footer>
    </div>
  );
}
