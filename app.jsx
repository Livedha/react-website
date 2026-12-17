

import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>My Portfolio</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <p className="subtitle">WELCOME TO MY PORTFOLIO</p>
        <h1>Hi, I'm Livedha Shri.</h1>
        <h2>React Developer in the Making</h2>
        <p>
          I'm learning to build interactive, responsive, and
          user-friendly web experiences.
        </p>
        <a className="button" href="#projects">
          Explore My Work →
        </a>
      </section>

      <section id="about" className="section">
        <p className="subtitle">GET TO KNOW ME</p>
        <h2>About Me</h2>
        <p>
          I'm an aspiring frontend developer learning HTML, CSS,
          JavaScript, and React by building practical projects.
        </p>
      </section>

      <section id="skills" className="section">
        <p className="subtitle">WHAT I WORK WITH</p>
        <h2>My Skills</h2>
        <div className="skills">
          {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "GitHub"].map(
            (skill) => (
              <span key={skill}>{skill}</span>
            )
          )}
        </div>
      </section>

      <section id="projects" className="section">
        <p className="subtitle">MY WORK</p>
        <h2>Featured Projects</h2>
        <div className="projects">
          <article className="project-card">
            <h3>Portfolio Website</h3>
            <p>A responsive personal portfolio built with React.</p>
          </article>
          <article className="project-card">
            <h3>E-commerce UI</h3>
            <p>A shopping interface with product cards and categories.</p>
          </article>
          <article className="project-card">
            <h3>Smart Plant Care</h3>
            <p>A concept for monitoring plant care using technology.</p>
          </article>
        </div>
      </section>

      <section id="contact" className="section">
        <p className="subtitle">LET'S CONNECT</p>
        <h2>Contact Me</h2>
        <p>Have a project idea? I'd love to hear from you.</p>
        <a className="button" href="mailto:alex@example.com">
          Send me an email
        </a>
      </section>

      <footer>© 2026 Alex Morgan · Built with React</footer>
    </div>
  );
}

export default App;
