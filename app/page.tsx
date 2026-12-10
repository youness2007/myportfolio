export default function Home() {
  return (
    <>
      <style>{`
        :root {
          --bg: #f6f8fb;
          --ink: #0f172a;
          --muted: #64748b;
          --card: #ffffff;
          --line: #e5e7f0;
          --accentA: #7c3aed;
          --accentB: #14b8a6;

          --radius: 18px;
          --shadow: 0 12px 28px rgba(2,6,23,.08);

          --space-1: 6px; --space-2: 10px; --space-3: 14px;
          --space-4: 20px; --space-5: 28px; --space-6: 40px;

          --maxw: 1100px;
        }

        @media (prefers-color-scheme: dark) {
          :root {
            --bg:   #0b1220;
            --ink:  #e5e7eb;
            --muted:#9aa3b2;
            --card: #0f172a;
            --line: #1f2a44;
            --shadow: none;
          }
        }

        *,*::before,*::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          font: 16px/1.6 system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          color: var(--ink);
          background: var(--bg);
        }
        img { max-width: 100%; display: block; }
        a {
          color: color-mix(in srgb, var(--accentA) 70%, var(--accentB) 30%);
          text-decoration: none;
        }
        a:hover { text-decoration: underline; }

        .muted { color: var(--muted); }
        .clean { margin: 10px 0 0 18px; }

        /* HERO BAR */
        .hero {
          position: relative;
          background:
            linear-gradient(
              135deg,
              color-mix(in srgb, var(--accentA) 12%, #0000),
              color-mix(in srgb, var(--accentB) 12%, #0000)
            ),
            var(--card);
          border-bottom: 1px solid var(--line);
        }
        .hero-inner {
          max-width: var(--maxw);
          margin: 0 auto;
          padding: var(--space-5) var(--space-4);
          display: grid;
          grid-template-columns: 120px 1fr;
          gap: var(--space-4);
          align-items: center;
        }
        @media (max-width: 720px) {
          .hero-inner { grid-template-columns: 1fr; text-align: center; }
        }

        .avatar {
          width: 120px; height: 120px;
          border-radius: 50%; overflow: hidden; position: relative;
          box-shadow: 0 10px 30px rgba(0,0,0,.12);
          margin: 0 auto;
        }
        .avatar::after {
          content: "";
          position: absolute; inset: -4px;
          border-radius: inherit;
          background: conic-gradient(from 180deg, var(--accentA), var(--accentB), var(--accentA));
          -webkit-mask: radial-gradient(circle at center, transparent 58px, #000 59px);
                  mask: radial-gradient(circle at center, transparent 58px, #000 59px);
        }
        .avatar img { width: 100%; height: 100%; object-fit: cover; object-position: center; border-radius: 50%; }

        .title h1 { margin: 0; font-size: clamp(30px, 6vw, 44px); line-height: 1.1; }
        .title p  { margin: 6px 0 0; font-size: 18px; }

        .hero-nav { margin-top: 10px; display: none; gap: 14px; }
        @media (max-width: 1200px) {
          .hero-nav { display: flex; justify-content: center; flex-wrap: wrap; }
        }
        .pill {
          display: inline-block; padding: 6px 12px;
          border: 1px solid var(--line); border-radius: 999px; background: var(--card);
        }

        /* SIDE DOT NAV */
        .dotnav {
          position: fixed; left: 20px; top: 50%;
          transform: translateY(-50%);
          display: grid; gap: 10px;
        }
        @media (max-width: 1200px) { .dotnav { display: none; } }

        .dotnav a {
          width: 12px; height: 12px; border-radius: 50%;
          background: color-mix(in srgb, var(--muted) 50%, #0000);
          border: 1px solid var(--line);
          display: block;
        }
        #about:target      ~ .dotnav a[href="#about"],
        #skills:target     ~ .dotnav a[href="#skills"],
        #experience:target ~ .dotnav a[href="#experience"],
        #projects:target   ~ .dotnav a[href="#projects"],
        #education:target  ~ .dotnav a[href="#education"] {
          background: linear-gradient(90deg, var(--accentA), var(--accentB));
          outline: 2px solid color-mix(in srgb, var(--accentA) 40%, var(--accentB) 60%);
          outline-offset: 2px;
        }

        /* SCROLL-SNAP LAYOUT */
        .snap {
          scroll-snap-type: y proximity;
          overflow-y: auto;
          max-height: calc(100svh - 170px);
          background:
            radial-gradient(900px 400px at 110% -50%, color-mix(in srgb, var(--accentA) 8%, #0000), transparent),
            radial-gradient(800px 400px at -10% 120%, color-mix(in srgb, var(--accentB) 8%, #0000), transparent);
        }
        .snap section { scroll-snap-align: start; }

        .section { max-width: var(--maxw); margin: 0 auto; padding: var(--space-6) var(--space-4); }
        .card {
          background: var(--card); border: 1px solid var(--line);
          border-radius: var(--radius); box-shadow: var(--shadow);
          padding: var(--space-5); 
        }
        .section h2   { margin: 0 0 12px; font-size: clamp(22px, 3.5vw, 30px); }
        .section .lead{ font-size: 18px; color: var(--muted); margin: 6px 0 0; }

        /* DONUT SKILL METERS */
        .skills {
          display: grid; grid-template-columns: repeat(4, 1fr); justify-items: center;
          gap: var(--space-4); 
          text-align: center;
        }
        @media (max-width: 900px) { .skills { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 520px) { .skills { grid-template-columns: 1fr; } }

        .donut {
          --size: 120px;
          --track: #e5e7f0;
          width: var(--size);
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          background: conic-gradient(
            color-mix(in srgb, var(--accentA) 60%, var(--accentB) 40%) calc(var(--val) * 1%),
            var(--track) 0
          );
          display: grid; place-items: center; margin-inline: auto; position: relative; justify-items: center;
        }
        .donut::after {
          content: "";
          width: calc(var(--size) - 24px);
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          background: var(--card);
          border: 1px solid var(--line);
        }
        .donut > span {
          position: absolute; font-weight: 700;
        }

        /* DETAILS/SUMMARY ACCORDIONS */
        details {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 12px;
          padding: 14px 16px;
          box-shadow: var(--shadow);
        }
        details + details { margin-top: 12px; }
        summary { cursor: pointer; list-style: none; font-weight: 700; }
        summary::-webkit-details-marker { display: none; }
        details[open] {
          outline: 2px solid color-mix(in srgb, var(--accentA) 30%, var(--accentB) 70%);
          outline-offset: 2px;
        }
        .when {
          color: var(--muted); font-size: 14px; margin-left: 8px; font-weight: 500;
        }

        /* PROJECT CARDS */
        .projects {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: var(--space-4);
        }
        @media (max-width: 1000px) { .projects { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 620px)  { .projects { grid-template-columns: 1fr; } }

        .proj {
          position: relative; padding: 18px; border-radius: 16px;
          border: 1px solid var(--line);
          background: linear-gradient(
            to bottom right,
            color-mix(in srgb, var(--card) 85%, #fff0),
            color-mix(in srgb, var(--card) 92%, #fff0)
          );
          backdrop-filter: saturate(1.1) blur(6px);
          box-shadow: var(--shadow);
          transition: transform .2s ease, box-shadow .2s ease;
          display: block;
        }
        .proj:hover { transform: translateY(-4px); box-shadow: 0 16px 30px rgba(2,6,23,.12); text-decoration: none; }
        .proj h3 { margin: 0 0 6px; font-size: 16px; text-transform: uppercase; letter-spacing: .3px; color: var(--muted); }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .proj, .donut { transition: none; }
        }

        @media print {
          .dotnav { display: none; }
          .snap { overflow: visible; max-height: none; }
          .proj:hover { transform: none; box-shadow: none; }
          a { color: #000; text-decoration: none; }
          .card { box-shadow: none; }
        }
      `}</style>

      {/* ================================ HERO ================================ */}
      <header className="hero" aria-label="Intro">
        <div className="hero-inner">
          <div className="avatar" role="img" aria-label="Profile photo">
            <img src="/images/Image.jpeg" alt="CV image" loading="lazy" />
          </div>

          <div className="title">
            <h1>YOUNES MAJID</h1>
            <p className="muted">Développeur Web Full Stack (Stagiaire / Junior)</p>

            <nav className="hero-nav" aria-label="Sections">
              <a className="pill" href="#about">Profil</a>
              <a className="pill" href="#skills">Compétences</a>
              <a className="pill" href="#experience">Expérience</a>
              <a className="pill" href="#projects">Projets</a>
              <a className="pill" href="#education">Éducation</a>
            </nav>
          </div>
        </div>
      </header>

      {/* ================================ SCROLL-SNAP CONTAINER ================================ */}
      <main className="snap" aria-label="Scrollable resume">
        {/* ▸ ABOUT */}
        <section id="about" className="section">
          <article className="card" aria-labelledby="about-title">
            <h2 id="about-title">Profil</h2>
            <p className="lead">
              Étudiant en 2ᵉ année de Développement Digital (Option Web Full Stack) à l&apos;ISTA Rabat Hay Riad (OFPPT), passionné par la conception d&apos;applications web modernes, performantes et sécurisées. Rigoureux, autonome et habitué au travail collaboratif avec Git/GitHub, je recherche un stage de fin de formation afin de contribuer à des projets concrets.
            </p>
            <ul className="clean">
              <li><strong>Localisation :</strong> Skhirat / Rabat, Maroc</li>
              <li><strong>Langues :</strong> Arabe (Langue maternelle), Français (Conversationnel), Anglais (Conversationnel)</li>
              <li>
                <strong>Contact :</strong>
                <br />• younesmajid.dev@gmail.com
                <br />• +212 773241231
                <br />• github.com/youness2007
              </li>
            </ul>
          </article>
        </section>

        {/* ▸ SKILLS */}
        <section id="skills" className="section">
          <article className="card" aria-labelledby="skills-title">
            <h2 id="skills-title">Compétences</h2>
            <p className="muted">
              Maîtrise de l&apos;architecture Laravel / React ainsi que de la modélisation et gestion de bases de données.
            </p>
            <br></br>

            <div className="skills" role="list">
              <div role="listitem" className="skill">
                <div className="donut" style={{ "--val": 90 } as React.CSSProperties}><span>90%</span></div>
                <p><strong>Front-End</strong><br /><span className="muted">HTML5, CSS3, JS, React.js, Bootstrap</span></p>
              </div>

              <div role="listitem" className="skill">
                <div className="donut" style={{ "--val": 85 } as React.CSSProperties}><span>85%</span></div>
                <p><strong>Back-End</strong><br /><span className="muted">PHP, Laravel, Python</span></p>
              </div>

              <div role="listitem" className="skill">
                <div className="donut" style={{ "--val": 85 } as React.CSSProperties}><span>85%</span></div>
                <p><strong>Bases de données</strong><br /><span className="muted">MySQL, MongoDB</span></p>
              </div>

              <div role="listitem" className="skill">
                <div className="donut" style={{ "--val": 80 } as React.CSSProperties}><span>80%</span></div>
                <p><strong>Outils &amp; Environnements</strong><br /><span className="muted">Git, GitHub, Jira</span></p>
              </div>
            </div>
          </article>
        </section>

        {/* ▸ EXPERIENCE */}
        <section id="experience" className="section">
          <article className="card" aria-labelledby="exp-title">
            <h2 id="exp-title">Expérience &amp; Formation Pratique</h2>

            <details>
              <summary>
                Développeur Web Full Stack (Projets Académiques) <span className="when">• ISTA Rabat Hay Riad • 2025 — Présent</span>
              </summary>
              <ul className="clean muted">
                <li>Conception d&apos;applications web modernes avec architecture Laravel et React.js.</li>
                <li>Modélisation de bases de données (MySQL / MongoDB) et travail collaboratif via Git, GitHub et Jira.</li>
              </ul>
            </details>
          </article>
        </section>

        {/* ▸ PROJECTS */}
        <section id="projects" className="section">
          <article className="card" aria-labelledby="proj-title">
            <h2 id="proj-title">Projets en cours</h2>

            <div className="projects">
              <a className="proj" href="https://github.com/youness2007" target="_blank" rel="noreferrer" aria-label="FitFlex">
                <h3>FitFlex (En cours)</h3>
                <p className="muted">Application web de fitness &amp; coaching développée avec Laravel, React.js et MySQL.</p>
              </a>
            </div>
          </article>
        </section>

        {/* ▸ EDUCATION */}
        <section id="education" className="section">
          <article className="card" aria-labelledby="edu-title">
            <h2 id="edu-title">Éducation</h2>
            <p>
              <strong>Technicien Spécialisé en Développement Digital — 2ᵉ année (En cours)</strong><br />
              ISTA Rabat Hay Riad — OFPPT, Rabat, Maroc • 2025—Présent
            </p>
            <ul className="clean muted">
              <li>Formation approfondie en développement web Full Stack (Front-End &amp; Back-End), conception de bases de données relationnelles et gestion de projets informatiques.</li>
            </ul>
            <p>
              <strong>Baccalauréat en Sciences Physiques - PC</strong><br />
              Lycée Alfirdaous, Skhirat, Maroc • 2024—2025
            </p>
          </article>
        </section>

        {/* 🧭 SIDE DOT NAV */}
        <nav className="dotnav" aria-label="Quick section nav">
          <a href="#about" title="Profil"></a>
          <a href="#skills" title="Compétences"></a>
          <a href="#experience" title="Expérience"></a>
          <a href="#projects" title="Projets"></a>
          <a href="#education" title="Éducation"></a>
        </nav>
      </main>
    </>
  );
}