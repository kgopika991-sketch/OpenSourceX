import { useState } from "react";
import "./App.css";

const issues = [
  {
    id: 1,
    title: "Fix API Validation",
    repo: "fastapi/fastapi",
    description:
      "Improve request validation and return clearer error messages for invalid API inputs.",
    skills: ["Python", "FastAPI", "REST API"],
    level: "Beginner",
    match: 94,
    language: "Python",
    color: "python",
  },
  {
    id: 2,
    title: "Improve React Form UX",
    repo: "reactjs/react.dev",
    description:
      "Improve form interaction and validation feedback for a better developer experience.",
    skills: ["React", "JavaScript", "CSS"],
    level: "Beginner",
    match: 87,
    language: "JavaScript",
    color: "react",
  },
  {
    id: 3,
    title: "Add Documentation Example",
    repo: "open-source/docs",
    description:
      "Add beginner-friendly examples and improve documentation for new contributors.",
    skills: ["Python", "Markdown", "Git"],
    level: "Beginner",
    match: 82,
    language: "Documentation",
    color: "docs",
  },
];

function Logo() {
  return (
    <div className="logo" onClick={() => window.location.reload()}>
      <span className="logo-mark">&lt;/&gt;</span>
      <span>OpenSource<span className="logo-x">X</span></span>
    </div>
  );
}

function Navbar({ page, setPage }) {
  return (
    <nav className="navbar">
      <Logo />

      <div className="nav-links">
        <button
          className={page === "home" ? "nav-active" : ""}
          onClick={() => setPage("home")}
        >
          Home
        </button>

        <button
          className={page === "dashboard" ? "nav-active" : ""}
          onClick={() => setPage("dashboard")}
        >
          Explore Issues
        </button>

        <button onClick={() => setPage("profile")}>Profile</button>
      </div>

      <div className="nav-actions">
        <button className="login-nav" onClick={() => setPage("login")}>
          Log in
        </button>
        <button className="signup-nav" onClick={() => setPage("register")}>
          Get Started
        </button>
      </div>
    </nav>
  );
}

function Home({ setPage }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="pulse-dot"></span>
            Open source, made easier for beginners
          </div>

          <h1>
            Find your next
            <br />
            <span className="gradient-text">open-source contribution.</span>
          </h1>

          <p className="hero-description">
            Stop scrolling through thousands of GitHub issues. OpenSourceX
            matches your skills, experience and interests with issues you can
            actually contribute to.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => setPage("register")}>
              Find My Issues
              <span>→</span>
            </button>

            <button
              className="secondary-btn"
              onClick={() => setPage("dashboard")}
            >
              Explore Issues
            </button>
          </div>

          <div className="hero-trust">
            <div className="avatar-stack">
              <span>G</span>
              <span>R</span>
              <span>A</span>
              <span>+</span>
            </div>
            <p>
              Built for <strong>new contributors</strong> entering open source
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="code-card">
            <div className="window-bar">
              <span></span>
              <span></span>
              <span></span>
              <small>match-engine.js</small>
            </div>

            <div className="code-content">
              <div>
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">developer</span> = {"{"}
              </div>

              <div className="indent">
                skills: [
                <span className="code-green">"Python"</span>,
              </div>

              <div className="indent">
                <span className="code-green">"FastAPI"</span>,
              </div>

              <div className="indent">
                <span className="code-green">"React"</span>],
              </div>

              <div className="indent">
                level: <span className="code-green">"beginner"</span>
              </div>

              <div>{"}"}</div>

              <div className="code-space"></div>

              <div>
                <span className="code-purple">match</span>(developer, issue);
              </div>

              <div className="match-result">
                <span>94%</span>
                <small>perfect match</small>
              </div>
            </div>
          </div>

          <div className="floating-badge badge-top">
            <span>✦</span>
            AI-ready matching
          </div>

          <div className="floating-badge badge-bottom">
            <strong>94%</strong>
            <span>Skill match</span>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div>
          <strong>10K+</strong>
          <span>Open issues</span>
        </div>
        <div>
          <strong>94%</strong>
          <span>Example match accuracy</span>
        </div>
        <div>
          <strong>3×</strong>
          <span>Faster issue discovery</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Beginner friendly</span>
        </div>
      </section>

      <section className="how-section">
        <div className="section-label">HOW IT WORKS</div>
        <h2>
          From confused beginner
          <br />
          to confident contributor.
        </h2>

        <div className="steps">
          <div className="step-card">
            <span className="step-number">01</span>
            <div className="step-icon">◎</div>
            <h3>Create your profile</h3>
            <p>
              Tell us your skills, experience level and the technologies you
              enjoy.
            </p>
          </div>

          <div className="step-card featured-step">
            <span className="step-number">02</span>
            <div className="step-icon">⌁</div>
            <h3>Get matched</h3>
            <p>
              Our matching engine compares your profile with open-source
              issues.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <div className="step-icon">↗</div>
            <h3>Start contributing</h3>
            <p>
              Pick an issue, open GitHub and make your first meaningful
              contribution.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function AuthPage({ type, setPage }) {
  const isLogin = type === "login";

  return (
    <div className="auth-page">
      <div className="auth-glow"></div>

      <div className="auth-card">
        <div className="auth-logo">
          <Logo />
        </div>

        <div className="auth-header">
          <span className="section-label">
            {isLogin ? "WELCOME BACK" : "JOIN THE COMMUNITY"}
          </span>

          <h1>{isLogin ? "Welcome back." : "Start contributing."}</h1>

          <p>
            {isLogin
              ? "Continue discovering issues that match your skills."
              : "Create your profile and find your first open-source issue."}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(isLogin ? "dashboard" : "profile");
          }}
        >
          {!isLogin && (
            <label>
              Full name
              <input type="text" placeholder="Gopika" required />
            </label>
          )}

          <label>
            Email
            <input type="email" placeholder="you@example.com" required />
          </label>

          <label>
            Password
            <input type="password" placeholder="••••••••" required />
          </label>

          {!isLogin && (
            <label>
              GitHub username
              <input type="text" placeholder="@yourusername" />
            </label>
          )}

          <button className="primary-btn full-btn" type="submit">
            {isLogin ? "Login to OpenSourceX" : "Create my account"} →
          </button>
        </form>

        <div className="auth-switch">
          {isLogin ? "New to OpenSourceX?" : "Already have an account?"}
          <button
            onClick={() => setPage(isLogin ? "register" : "login")}
          >
            {isLogin ? " Create account" : " Log in"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Profile({ setPage }) {
  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-heading">
          <span className="section-label">PROFILE SETUP</span>
          <h1>Tell us what you build.</h1>
          <p>
            We use your profile to find open-source issues that actually fit
            you.
          </p>
        </div>

        <div className="profile-card">
          <div className="profile-progress">
            <div className="progress-fill"></div>
          </div>

          <div className="form-section">
            <label>
              Your name
              <input type="text" placeholder="Your full name" />
            </label>

            <label>
              GitHub username
              <input type="text" placeholder="github.com/username" />
            </label>
          </div>

          <div className="form-section">
            <h3>Experience level</h3>

            <div className="level-options">
              <button className="level-selected">
                <strong>Beginner</strong>
                <span>I'm starting my open-source journey</span>
              </button>

              <button>
                <strong>Intermediate</strong>
                <span>I've made a few contributions</span>
              </button>

              <button>
                <strong>Advanced</strong>
                <span>I'm comfortable contributing regularly</span>
              </button>
            </div>
          </div>

          <div className="form-section">
            <h3>Your skills</h3>

            <div className="skill-input">
              <input placeholder="Type a skill..." />
              <button>+</button>
            </div>

            <div className="selected-skills">
              <span>Python ×</span>
              <span>React ×</span>
              <span>FastAPI ×</span>
              <span>JavaScript ×</span>
            </div>
          </div>

          <button className="primary-btn profile-btn" onClick={() => setPage("dashboard")}>
            Build my recommendations →
          </button>
        </div>
      </div>
    </div>
  );
}

function IssueCard({ issue, setSelectedIssue, setPage }) {
  return (
    <div className="issue-card">
      <div className="issue-card-top">
        <div className="repo-info">
          <span className={`language-dot ${issue.color}`}></span>
          {issue.repo}
        </div>

        <div className="match-pill">{issue.match}% match</div>
      </div>

      <h3>{issue.title}</h3>

      <p>{issue.description}</p>

      <div className="issue-tags">
        {issue.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <div className="issue-card-bottom">
        <span className="level-badge">● {issue.level}</span>

        <button
          onClick={() => {
            setSelectedIssue(issue);
            setPage("details");
          }}
        >
          View issue →
        </button>
      </div>
    </div>
  );
}

function Dashboard({ setPage, setSelectedIssue }) {
  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <span className="section-label">YOUR DASHBOARD</span>
            <h1>Good evening, Gopika. <span>✦</span></h1>
            <p>We found issues that match your current skill set.</p>
          </div>

          <button className="profile-mini" onClick={() => setPage("profile")}>
            <span>G</span>
            My Profile
          </button>
        </div>

        <div className="dashboard-stats">
          <div>
            <span>Issues matched</span>
            <strong>24</strong>
          </div>

          <div>
            <span>Best match</span>
            <strong>94%</strong>
          </div>

          <div>
            <span>Your skills</span>
            <strong>04</strong>
          </div>

          <div>
            <span>Contributions</span>
            <strong>07</strong>
          </div>
        </div>

        <div className="recommend-header">
          <div>
            <h2>Recommended for you</h2>
            <p>Sorted by skill compatibility</p>
          </div>

          <div className="filter-pill">Best match⌄</div>
        </div>

        <div className="issues-grid">
          {issues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              setSelectedIssue={setSelectedIssue}
              setPage={setPage}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function IssueDetails({ issue, setPage }) {
  if (!issue) return null;

  return (
    <div className="details-page">
      <div className="details-container">
        <button className="back-btn" onClick={() => setPage("dashboard")}>
          ← Back to recommendations
        </button>

        <div className="details-layout">
          <article className="issue-details-card">
            <div className="repo-info">
              <span className={`language-dot ${issue.color}`}></span>
              {issue.repo}
            </div>

            <h1>{issue.title}</h1>

            <div className="issue-meta">
              <span>● Open</span>
              <span>Beginner friendly</span>
              <span>Updated recently</span>
            </div>

            <hr />

            <h2>About this issue</h2>

            <p className="details-description">
              {issue.description}
            </p>

            <h2>Skills you'll use</h2>

            <div className="details-skills">
              {issue.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="github-cta">
              <div>
                <span>READY TO CONTRIBUTE?</span>
                <h3>Take this issue to GitHub.</h3>
              </div>

              <button
                onClick={() =>
                  window.open("https://github.com", "_blank")
                }
              >
                Open GitHub ↗
              </button>
            </div>
          </article>

          <aside className="match-card">
            <span className="section-label">YOUR MATCH</span>

            <div className="score-circle">
              <strong>{issue.match}%</strong>
              <span>match</span>
            </div>

            <h3>Excellent fit.</h3>

            <p>
              Your profile matches most of the skills and experience required
              for this issue.
            </p>

            <div className="match-breakdown">
              <div>
                <span>Skills</span>
                <strong>✓</strong>
              </div>
              <div>
                <span>Experience</span>
                <strong>✓</strong>
              </div>
              <div>
                <span>Interest</span>
                <strong>✓</strong>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [selectedIssue, setSelectedIssue] = useState(null);

  const renderPage = () => {
    switch (page) {
      case "login":
        return <AuthPage type="login" setPage={setPage} />;

      case "register":
        return <AuthPage type="register" setPage={setPage} />;

      case "profile":
        return <Profile setPage={setPage} />;

      case "dashboard":
        return (
          <Dashboard
            setPage={setPage}
            setSelectedIssue={setSelectedIssue}
          />
        );

      case "details":
        return (
          <IssueDetails issue={selectedIssue} setPage={setPage} />
        );

      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="app">
      <Navbar page={page} setPage={setPage} />
      {renderPage()}
    </div>
  );
}

export default App;