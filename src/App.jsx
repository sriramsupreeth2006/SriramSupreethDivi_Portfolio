import './App.css'
import heroImg from './assets/1000059714.jpg'

const navItems = ['About', 'Skills', 'Experience', 'Certifications', 'Projects', 'Contact']

function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Sriram Supreeth Divi</span>
        </div>

        <nav className="nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>

        <div className="actions">
          <a className="ghost-btn" href="#contact">
            Edit Website
          </a>
          <a
            className="resume-btn"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
        </div>
      </header>

      <main className="hero">
        <section className="hero-copy">
          <h1>
            Sriram
            <br />
            Supreeth
            <br />
            Divi
          </h1>

          <p>
            Aspiring Data Analyst Studying B.Tech AI&DS
            <br />
            2nd Year Even Sem at KL University
          </p>

          <div className="socials">
            <a
              href="https://www.linkedin.com/in/sriram-supreeth-divi/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/sriramsupreeth2006"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.codechef.com/users/supreeth_80010"
              target="_blank"
              rel="noreferrer"
            >
              CodeChef
            </a>
          </div>
        </section>

        <aside className="hero-card">
          <img src={heroImg} alt="Sriram Supreeth Divi" />
        </aside>
      </main>

      <section className="summary-wrap">
        <p className="summary">
          Aspiring Data Analyst with a passion for uncovering insights from complex datasets.
          With a special interest on AI, I would love to use AI to create interesting
          applications which solve real life problems and make workflows faster and at the
          same time efficient to handle resource-heavy tasks. Currently pursuing B.Tech AI&DS
          at KL University, I am dedicated to mastering statistical analysis, machine
          learning and Problem Solving to solve real-world problems.
        </p>
      </section>

      <section className="expertise" id="skills">
        <h2 className="section-label">Expertise</h2>

        <div className="expertise-grid">
          <article className="expertise-card">
            <h3 className="card-title technical">Technical</h3>
            <ul>
              <li>React</li>
              <li>Python</li>
              <li>Java</li>
              <li>C (Basic)</li>
              <li>MySQL</li>
              <li>Django</li>
              <li>SpringBoot</li>
              <li>Fusion 360</li>
              <li>Git</li>
            </ul>
          </article>

          <article className="expertise-card">
            <h3 className="card-title soft">Soft Skills</h3>
            <ul>
              <li>Problem Solving</li>
              <li>Team Collaboration</li>
              <li>Adaptability</li>
              <li>Time Management</li>
              <li>Effective Communication</li>
            </ul>
          </article>

          <article className="expertise-card">
            <h3 className="card-title core">Core</h3>
            <ul>
              <li>Full Stack Development</li>
              <li>System Design</li>
              <li>Cloud Architecture</li>
              <li>Machine Learning Basics</li>
              <li>Database Management</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="experience" id="experience">
        <h2 className="section-label">Experience</h2>

        <div className="timeline-item">
          <div className="timeline-left">
            <div className="timeline-dot" />
            <span className="timeline-date">2024 - 2025</span>
          </div>

          <div className="timeline-content">
            <h3>FOCUSIFIED</h3>
            <h4>KL University</h4>
            <p>
              Founded by Jampa Pranav Teja of CSE 2nd Year to help Y24 Batch Students with
              Exam Preparation and Job Important Skills.
            </p>
          </div>
        </div>

        <div className="experience-subtitle">Internships</div>

        <div className="timeline-item">
          <div className="timeline-left">
            <div className="timeline-dot" />
            <span className="timeline-date">2025 - Present</span>
          </div>

          <div className="timeline-content">
            <h3>VISION TO LEARN (Now EduVyLix)</h3>
            <h4>KL University</h4>
            <p>
              Founded by Jeevan Reddy to help Y25 Batch Students with Exam Preparation and teach Job Related Skills.
            </p>
          </div>
        </div>
      </section>
      <section className="education" id="education">
  <h2 className="section-label">Education</h2>

  <article className="education-card">
    <h3>
      Bachelor of Technology in
      <br />
      Artificial Intelligence and Data
      <br />
      Science
    </h3>

    <h4>KL University</h4>

    <div className="education-meta">
      <span className="education-year">2024 - 2028 </span>
      <span className="education-dot" />
      <span className="education-status">Current Student</span>
    </div>
  </article>
</section>
<section className="education" id="education">
  <h2 className="section-label">Education</h2>

  <article className="education-card">
    <h3>
      MPC (Mathematics, Physics, Chemistry)
    </h3>

    <h4>SR Junior College</h4>

    <div className="education-meta">
      <span className="education-year">2022 - 2024 </span>
      <span className="education-dot" />
      <span className="education-status">Passed Out Student</span>
    </div>
  </article>
</section>
<section className="contact" id="contact">
        <h2 className="section-label">Contact</h2>

        <div className="contact-container">
          <div className="contact-copy">
            <h1 className="contact-title">
              Let's build
              <br />
              something
              <br />
              great.
            </h1>
            <p className="contact-description">
              I'm always open to discussing new projects, creative ideas or
              opportunities to be part of your visions.
            </p>
            <button className="send-message-btn">Send Message</button>
          </div>

          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-icon email-bg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5b67ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <span className="contact-value">sriram.supreethd@gmail.com</span>
            </div>

            <div className="contact-card">
              <div className="contact-icon phone-bg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff5f7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="contact-value">+91 94400 69468</span>
            </div>

            <div className="contact-card">
              <div className="contact-icon geo-bg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffb340" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <span className="contact-value">Hyderabad, India</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App