import { useEffect, useRef, useState } from "react";

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --white: #ffffff;
    --off-white: #f8f8f6;
    --light-gray: #efefed;
    --mid-gray: #999990;
    --dark: #1a1a1a;
    --accent: #2a5caa;
    --accent-light: #e8eef8;
  }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Noto Sans JP', sans-serif;
    background: var(--white);
    color: var(--dark);
    font-weight: 300;
    line-height: 1.8;
  }

  /* NAV */
  .ky-nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 48px;
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--light-gray);
  }
  .ky-nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px;
    font-weight: 600;
    letter-spacing: 4px;
    color: var(--dark);
    text-decoration: none;
  }
  .ky-nav-logo span { color: var(--accent); }
  .ky-nav ul { list-style: none; display: flex; gap: 40px; }
  .ky-nav ul a {
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--mid-gray);
    text-decoration: none;
    transition: color 0.3s;
  }
  .ky-nav ul a:hover { color: var(--accent); }

  /* HERO */
  .ky-hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding: 120px 48px 80px;
    background: var(--white);
    position: relative;
    overflow: hidden;
  }
  .ky-hero::before {
    content: 'KY';
    position: absolute;
    right: -40px;
    top: 50%;
    transform: translateY(-50%);
    font-family: 'Cormorant Garamond', serif;
    font-size: 320px;
    font-weight: 600;
    color: var(--light-gray);
    letter-spacing: -10px;
    pointer-events: none;
    user-select: none;
  }
  .ky-hero-content { max-width: 640px; position: relative; z-index: 1; }
  .ky-hero-eyebrow {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 24px;
  }
  .ky-hero-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(48px, 6vw, 80px);
    font-weight: 300;
    line-height: 1.1;
    color: var(--dark);
    margin-bottom: 32px;
  }
  .ky-hero-title strong { font-weight: 600; display: block; }
  .ky-hero-desc {
    font-size: 15px;
    color: var(--mid-gray);
    line-height: 2;
    margin-bottom: 48px;
    max-width: 480px;
  }
  .ky-hero-cta {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 16px 36px;
    background: var(--dark);
    color: var(--white);
    text-decoration: none;
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    transition: background 0.3s;
    cursor: pointer;
    border: none;
  }
  .ky-hero-cta:hover { background: var(--accent); }

  /* SECTIONS */
  .ky-section { padding: 100px 48px; }
  .ky-section-label {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 16px;
  }
  .ky-section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 52px);
    font-weight: 300;
    line-height: 1.2;
    color: var(--dark);
    margin-bottom: 48px;
  }

  /* WORKS */
  .ky-works { background: var(--off-white); }
  .ky-works-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(480px, 1fr));
    gap: 32px;
  }
  .ky-work-card {
    background: var(--white);
    overflow: hidden;
    transition: transform 0.4s, box-shadow 0.4s;
  }
  .ky-work-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.08);
  }
  .ky-work-thumb {
    width: 100%;
    height: 280px;
    overflow: hidden;
    background: var(--light-gray);
    position: relative;
  }
  .ky-work-thumb iframe {
    width: 170%;
    height: 170%;
    transform: scale(0.59);
    transform-origin: top left;
    border: none;
    pointer-events: none;
  }
  .ky-work-info { padding: 28px 32px; }
  .ky-work-tag {
    font-family: 'Inter', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--accent);
    background: var(--accent-light);
    padding: 4px 12px;
    display: inline-block;
    margin-bottom: 12px;
  }
  .ky-work-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px;
    font-weight: 600;
    color: var(--dark);
    margin-bottom: 8px;
  }
  .ky-work-desc {
    font-size: 13px;
    color: var(--mid-gray);
    line-height: 1.8;
    margin-bottom: 20px;
  }
  .ky-work-link {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--dark);
    text-decoration: none;
    border-bottom: 1px solid var(--dark);
    padding-bottom: 2px;
    transition: color 0.3s, border-color 0.3s;
  }
  .ky-work-link:hover { color: var(--accent); border-color: var(--accent); }

  /* ABOUT */
  .ky-about {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }
  .ky-about-text p {
    font-size: 14px;
    color: var(--mid-gray);
    line-height: 2;
    margin-bottom: 16px;
  }
  .ky-about-skills { display: flex; flex-direction: column; gap: 20px; }
  .ky-skill-item { border-top: 1px solid var(--light-gray); padding-top: 20px; }
  .ky-skill-name {
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 1px;
    color: var(--dark);
    margin-bottom: 8px;
  }
  .ky-skill-bar { height: 2px; background: var(--light-gray); position: relative; }
  .ky-skill-fill { height: 100%; background: var(--accent); transition: width 1s ease; }

  /* CONTACT */
  .ky-contact {
    background: var(--dark);
    color: var(--white);
    text-align: center;
  }
  .ky-contact .ky-section-label { color: #6a9fd8; }
  .ky-contact .ky-section-title { color: var(--white); }
  .ky-contact-desc { font-size: 14px; color: var(--mid-gray); margin-bottom: 48px; }
  .ky-contact-link {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 18px 48px;
    border: 1px solid rgba(255,255,255,0.3);
    color: var(--white);
    text-decoration: none;
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    transition: background 0.3s, border-color 0.3s;
  }
  .ky-contact-link:hover { background: var(--accent); border-color: var(--accent); }

  /* FOOTER */
  .ky-footer {
    padding: 32px 48px;
    border-top: 1px solid var(--light-gray);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .ky-footer p {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    color: var(--mid-gray);
    letter-spacing: 1px;
  }

  /* FADE IN */
  .fade-in {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .fade-in.visible { opacity: 1; transform: translateY(0); }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .ky-nav { padding: 20px 24px; }
    .ky-nav ul { gap: 20px; }
    .ky-hero { padding: 100px 24px 60px; }
    .ky-hero::before { font-size: 160px; right: -20px; }
    .ky-section { padding: 70px 24px; }
    .ky-works-grid { grid-template-columns: 1fr; }
    .ky-about { grid-template-columns: 1fr; gap: 48px; }
    .ky-footer { flex-direction: column; gap: 12px; text-align: center; }
  }
`;

function useFadeIn() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function SkillBar({ name, pct }: { name: string; pct: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setWidth(pct); io.disconnect(); }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pct]);

  return (
    <div ref={ref} className="ky-skill-item">
      <p className="ky-skill-name">{name}</p>
      <div className="ky-skill-bar">
        <div className="ky-skill-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

const works = [
  {
    src: "https://h-prei.vercel.app/",
    tag: "建築会社",
    title: "建築会社 コーポレートサイト A",
    desc: "スタイリッシュで現代的なデザイン。スマホ対応・スクロールアニメーション実装済み。",
    href: "https://h-prei.vercel.app/",
  },
  {
    src: "https://www.genspark.ai/api/code_sandbox_light_git/preview/2073f587-0fd6-417d-af98-625febbc0cfb/index.html?canvas_history_id=6d4a386452d3d69d4298316b227fc27e13e83e34",
    tag: "建築会社",
    title: "建築会社 コーポレートサイト B",
    desc: "クリーンなレイアウトと洗練されたタイポグラフィで信頼感を表現したサイト。",
    href: "https://www.genspark.ai/api/code_sandbox_light_git/preview/2073f587-0fd6-417d-af98-625febbc0cfb/index.html?canvas_history_id=6d4a386452d3d69d4298316b227fc27e13e83e34",
  },
];

const skills = [
  { name: "Web Design", pct: 90 },
  { name: "HTML / CSS", pct: 85 },
  { name: "Responsive Design", pct: 90 },
  { name: "JavaScript", pct: 75 },
];

export default function App() {
  useFadeIn();

  useEffect(() => {
    if (!document.getElementById("ky-css")) {
      const s = document.createElement("style");
      s.id = "ky-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const nav = document.querySelector(".ky-nav") as HTMLElement | null;
    const top = el.getBoundingClientRect().top + window.scrollY - (nav?.offsetHeight ?? 72);
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <>
      {/* NAV */}
      <nav className="ky-nav">
        <a href="#" className="ky-nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          K<span>Y</span>
        </a>
        <ul>
          {[{ id: "works", label: "Works" }, { id: "about", label: "About" }, { id: "contact", label: "Contact" }].map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollTo(n.id); }}>{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section className="ky-hero">
        <div className="ky-hero-content">
          <p className="ky-hero-eyebrow">Web Design &amp; Development</p>
          <h1 className="ky-hero-title">
            Clean &amp;<br />
            <strong>Stylish</strong>
            Web Design.
          </h1>
          <p className="ky-hero-desc">
            中小企業・個人事業主向けに、現代的でスタイリッシュなWebサイトを制作しています。
            見た目の美しさと使いやすさを両立した、ビジネスに貢献するサイトをお届けします。
          </p>
          <button className="ky-hero-cta" onClick={() => scrollTo("works")}>View Works →</button>
        </div>
      </section>

      {/* WORKS */}
      <section id="works" className="ky-section ky-works">
        <p className="ky-section-label fade-in">Portfolio</p>
        <h2 className="ky-section-title fade-in">制作実績</h2>
        <div className="ky-works-grid">
          {works.map((w) => (
            <div key={w.href} className="ky-work-card fade-in">
              <div className="ky-work-thumb">
                <iframe src={w.src} scrolling="no" loading="lazy" title={w.title} />
              </div>
              <div className="ky-work-info">
                <span className="ky-work-tag">{w.tag}</span>
                <h3 className="ky-work-title">{w.title}</h3>
                <p className="ky-work-desc">{w.desc}</p>
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="ky-work-link">
                  サイトを見る →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="ky-section ky-about">
        <div className="ky-about-text">
          <p className="ky-section-label fade-in">About</p>
          <h2 className="ky-section-title fade-in">について</h2>
          <p className="fade-in">
            京都を拠点に、中小企業・個人事業主向けのWebサイト制作を行っています。
            最新のデザイントレンドとAI技術を活用し、大手制作会社よりも低コスト・短納期での制作が強みです。
          </p>
          <p className="fade-in">
            「ホームページを持ちたいけど何から始めればいいかわからない」という方も、
            丁寧にサポートしながら進めますので、お気軽にご相談ください。
          </p>
        </div>
        <div className="ky-about-skills fade-in">
          {skills.map((s) => (
            <SkillBar key={s.name} name={s.name} pct={s.pct} />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="ky-section ky-contact">
        <p className="ky-section-label fade-in">Contact</p>
        <h2 className="ky-section-title fade-in">お問い合わせ</h2>
        <p className="ky-contact-desc fade-in">ホームページ制作のご相談は、お気軽にどうぞ。</p>
        <a href="mailto:kojima.design.web@gmail.com" className="ky-contact-link fade-in">
          メールで相談する →
        </a>
      </section>

      {/* FOOTER */}
      <footer className="ky-footer">
        <p>© 2026 KY Web Design</p>
        <p>Kyoto, Japan</p>
      </footer>
    </>
  );
}
