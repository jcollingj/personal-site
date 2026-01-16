import "./index.css";

export function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="header-rule" />
        <h1 className="site-title">Jacob Colling</h1>
        <nav className="nav">
          <a href="/blog">Writings</a>
          <a href="https://firstloop.ai" target="_blank" rel="noopener noreferrer">
            Firstloop
          </a>
        </nav>
        <div className="header-rule" />
      </header>

      <main className="main">
        <section className="intro">
          <p className="lead">
            Software developer. Mountain enthusiast.
          </p>
        </section>

        <div className="divider" />

        <section className="about">
          <div className="columns">
            <div className="column">
              <p>
                I build software and spend time in the mountains. Currently
                focused on AI-first software development at Firstloop.
              </p>
              <p>
                When I'm not writing code, I'm in the mountains hiking and skiing.
              </p>
            </div>
            <div className="column">
              <p>
                I believe good software, like a good trail, should lead somewhere
                worthwhile. I care about clean code, thoughtful design, and
                building things that matter.
              </p>
              <p>
                Based in Denver, Colorado.
              </p>
            </div>
          </div>
        </section>

        <div className="divider" />

        <section className="links-section">
          <h2 className="section-title">Elsewhere</h2>
          <div className="links-grid">
            <a href="/blog" className="link-card">
              <span className="link-label">Writings</span>
              <span className="link-desc">Thoughts on code & craft</span>
            </a>
            <a
              href="https://firstloop.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
            >
              <span className="link-label">Firstloop</span>
              <span className="link-desc">AI-first software development</span>
            </a>
            <a
              href="https://github.com/jcollingj/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
            >
              <span className="link-label">GitHub</span>
              <span className="link-desc">Open source work</span>
            </a>
            <a
              href="https://x.com/JacobColling"
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
            >
              <span className="link-label">X</span>
              <span className="link-desc">Thoughts & updates</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-rule" />
        <p>© {new Date().getFullYear()} Jacob Colling</p>
      </footer>
    </div>
  );
}

export default App;
