import React, { useState, useEffect } from "react";
import "./style.css";

type Theme = "light" | "dark";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What is GDG?",
    answer:
      "Google Developer Groups (GDG) are community groups for college and university students interested in Google developer technologies. Students from all undergraduate or graduate programs with an interest in growing as a developer are welcome. By joining a GDG, students grow their knowledge in a peer-to-peer learning environment and build solutions for local businesses and their community.",
  },
  {
    question: "How can you become a part of GDG?",
    answer:
      "We conduct an annual team recruitment process. The details of recruitment are posted online a few weeks prior. It's a two-step process involving form filling and personal interview. Students acing both rounds are selected to be the part of the core team.",
  },
  {
    question: "What does a GDG Lead do?",
    answer:
      "A GDG Lead fills a lot of shoes. He works with the university to build the club, recruit the core team, host workshops, build projects, collaborate with local partners.",
  },
  {
    question: "How is DSC related to Google?",
    answer:
      "Developer Student Clubs (DSC) is a program run by Google Developers. GDG is part of this larger ecosystem where university students interested in developer technologies can grow their skills in a peer-to-peer learning environment and solve problems for local organizations with technology-based solutions.",
  },
  {
    question: "How to reach us?",
    answer: 'Mail us at "dsc.rknec@gmail.com"',
  },
];

function App() {
  // 🌙 Theme
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    document.documentElement.setAttribute("data-color-scheme", theme);
  }, [theme]);

  // 📱 Menu
  const [menuOpen, setMenuOpen] = useState(false);

  // 🔽 FAQ
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  // 🔢 Stats
  const counters = [
    { label: "Years", value: 3, suffix: "+" },
    { label: "Events", value: 10, suffix: "+" },
    { label: "Community Members", value: 1000, suffix: "+" },
    { label: "Attendees", value: 200, suffix: "+" },
  ];
  const [animatedCounts, setAnimatedCounts] = useState<number[]>(counters.map(() => 0));

  useEffect(() => {
    const timers = counters.map((c, i) => {
      let count = 0;
      const step = Math.ceil(c.value / 50);
      return setInterval(() => {
        count += step;
        setAnimatedCounts((prev) => {
          const updated = [...prev];
          updated[i] = Math.min(count, c.value);
          return updated;
        });
      }, 40);
    });
    return () => timers.forEach(clearInterval);
  }, []);

  return (
    <>
      {/* Header */}
      <header className="header">
        <nav className="nav container">
          <div className="nav__brand">
            <h1 className="nav__logo">GDG RCOEM</h1>
          </div>
          <ul className={`nav__menu ${menuOpen ? "active" : ""}`}>
            <li className="nav__item"><a href="#home" className="nav__link">Home</a></li>
            <li className="nav__item"><a href="#events" className="nav__link">Events</a></li>
            <li className="nav__item"><a href="#team" className="nav__link">Team</a></li>
            <li className="nav__item"><a href="#alumni" className="nav__link">Alumni</a></li>
            <li className="nav__item"><a href="#contact" className="nav__link">Contact</a></li>
          </ul>
          <div className="nav__controls">
            <button
              className="theme-toggle"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
            <button
              className={`nav__hamburger ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="hamburger__line"></span>
              <span className="hamburger__line"></span>
              <span className="hamburger__line"></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero__content">
            <div className="hero__text">
              <h1 className="hero__title">
                <span className="google-g">G</span><span className="google-o1">o</span><span className="google-o2">o</span><span className="google-g2">g</span><span className="google-l">l</span><span className="google-e">e</span>
                <span className="hero__title-normal">Developer Groups</span>
              </h1>
              <h2 className="hero__subtitle">RBU Chapter</h2>
              <p className="hero__description">
                Google Developer Groups are community groups for college and university students interested in Google developer technologies.
              </p>
              <button
                className="btn btn--primary hero__cta"
                onClick={() => alert("Thanks for joining 🎉")}
              >
                JOIN US
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="container">
          <h2 className="about__title">Get To Know Us!</h2>
          <p>
            Google Developer Groups (GDGs) are community groups for college and university students interested in Google developer technologies. We organize workshops, hackathons, and networking events to help students learn and grow in their tech careers.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="mission-section">
        <div className="container">
          <div className="section-content section-content--text-right" style={{ backgroundColor: "#F3F4FF" }}>
            <div className="section-text">
              <h2 className="section-title">Our Mission</h2>
              <p className="section-description">
                Our mission involves community engagement, leadership development, building strong tech foundation, while enabling all tech enthusiasts to contribute to the global society.
              </p>
            </div>
            <div className="section-accent" style={{ backgroundColor: "#4285F4" }}></div>
          </div>
        </div>
      </section>

      {/* Perspective */}
      <section className="perspective-section">
        <div className="container">
          <div className="section-content section-content--text-left" style={{ backgroundColor: "#F0FFF4" }}>
            <div className="section-accent" style={{ backgroundColor: "#34A853" }}></div>
            <div className="section-text">
              <h2 className="section-title">Our Perspective</h2>
              <p className="section-description">
                We're a community-driven initiative aiming to bridge the gap between research and practice, develop evolutionary thinking and network throughout the process. We believe in connecting fellow developers, spreading stimulative ideas and working for a solution driven team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Motivation */}
      <section className="motivation-section">
        <div className="container">
          <div className="section-content section-content--text-right" style={{ backgroundColor: "#FFFBF0" }}>
            <div className="section-text">
              <h2 className="section-title">What Keeps Us Going?</h2>
              <p className="section-description">
                Our club helps students to connect, learn, empower and grow. Teamwork, innovative thinking, communication, and leading with solutions is what helps us achieve new heights. The entire team works in coordination, to inspire and motivate the upcoming coding community to evolve their skills and broaden their horizons of knowledge.
              </p>
            </div>
            <div className="section-accent" style={{ backgroundColor: "#FF9800" }}></div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="statistics-section">
        <div className="container">
          <div className="statistics-grid">
            {counters.map((c, i) => (
              <div key={i} className="stat-item" style={{ borderLeft: `4px solid ${["#EA4335", "#4285F4", "#34A853", "#FBBC05"][i]}` }}>
                <div className="stat-value">
                  {animatedCounts[i]}
                  {c.label.includes("Community") ? "K" : ""}
                  {c.suffix}
                </div>
                <div className="stat-label">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="technologies-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-main-title">Technologies</h2>
            <p className="section-subtitle">Domains That Excite Us to Collaborate and Teach!</p>
          </div>
          <div className="tech-grid">
            <div className="tech-card">
              <div className="tech-icon" style={{ backgroundColor: "#4CAF50" }}>🤖</div>
              <h3 className="tech-name">Android</h3>
              <div className="tech-accent" style={{ backgroundColor: "#EA4335" }}></div>
            </div>
            <div className="tech-card">
              <div className="tech-icon" style={{ backgroundColor: "#02569B" }}>🐦</div>
              <h3 className="tech-name">Flutter</h3>
              <div className="tech-accent" style={{ backgroundColor: "#4285F4" }}></div>
            </div>
            <div className="tech-card">
              <div className="tech-icon" style={{ backgroundColor: "#FF9800" }}>☁️</div>
              <h3 className="tech-name">Cloud</h3>
              <div className="tech-accent" style={{ backgroundColor: "#34A853" }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Community & Events */}
      <section className="community-section" id="events">
        <div className="container">
          <div className="section-header">
            <h2 className="section-main-title">Our Community & Events</h2>
            <p className="section-subtitle">Join Us in Learning, Building, and Growing Together</p>
          </div>
          <div className="events-grid">
            <div className="event-card">
              <div className="event-icon" style={{ color: "#4285F4" }}>🛠️</div>
              <h3 className="event-title">Workshops & Learning Sessions</h3>
              <p className="event-description">Hands-on workshops covering the latest Google technologies</p>
            </div>
            <div className="event-card">
              <div className="event-icon" style={{ color: "#EA4335" }}>🏆</div>
              <h3 className="event-title">Hackathons & Competitions</h3>
              <p className="event-description">Competitive coding events to showcase your skills</p>
            </div>
            <div className="event-card">
              <div className="event-icon" style={{ color: "#34A853" }}>🎤</div>
              <h3 className="event-title">Tech Talks & Guest Sessions</h3>
              <p className="event-description">Industry experts sharing insights and experiences</p>
            </div>
            <div className="event-card">
              <div className="event-icon" style={{ color: "#FBBC05" }}>🤝</div>
              <h3 className="event-title">Networking Events</h3>
              <p className="event-description">Connect with fellow developers and build lasting relationships</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" id="faq">
        <div className="container">
          <h2 className="section-main-title">FAQs</h2>
          <div className="faq-list">
            {faqData.map((item, i) => (
              <div key={i} className="faq-item" style={{ borderLeft: "4px solid #4285F4" }}>
                <button className="faq-question" onClick={() => setOpenFAQ(openFAQ === i ? null : i)}>
                  {item.question}
                </button>
                <div
                  className="faq-answer"
                  style={{
                    maxHeight: openFAQ === i ? "300px" : "0px",
                    overflow: "hidden",
                    transition: "max-height 0.3s ease",
                  }}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="comprehensive-footer" id="contact">
        <div className="footer-main">
          <div className="container">
            <div className="footer-content">
              <div className="footer-brand">
                <h3>Google Developer Groups</h3>
                <p className="footer-subtitle">On Campus - Ramdeobaba University</p>
              </div>
              <div className="footer-contact">
                <h4>Contact Information</h4>
                <p>Shri Ramdeobaba College of Engineering and Management,<br />Nagpur - 440013</p>
                <p><strong>Email:</strong> dsc.rknec@gmail.com</p>
              </div>
              <div className="footer-social">
                <h4>Follow Us:</h4>
                <a href="#" className="social-link">📷 Instagram</a>
                <a href="#" className="social-link">💼 LinkedIn</a>
                <a href="#" className="social-link">🐦 Twitter</a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-pattern">
          <p>&copy; 2024 GDG RCOEM. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
