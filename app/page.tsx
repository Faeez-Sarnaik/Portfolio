"use client";

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  X,
  Code2,
  Database,
  Server,
  Sparkles,
} from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    number: "01",
    title: "TurfMate",
    subtitle: "AI-Integrated Turf Booking & Management Platform",
    description:
      "A full-stack MERN platform designed to streamline turf booking and management through dedicated User and Admin portals.",
    tech: ["React.js", "Node.js", "MongoDB", "JWT", "Cloudinary"],
  },
  {
    number: "02",
    title: "MediKart",
    subtitle: "Online Pharmacy & Inventory Management Platform",
    description:
      "A full-stack pharmacy and inventory management platform developed during my Software Development Internship at QUASKILLS.",
    tech: ["React.js", "Spring Boot", "MySQL", "JWT", "Bootstrap"],
  },
  {
    number: "03",
    title: "Finance Manager",
    subtitle: "Personal Finance Management Application",
    description:
      "An interactive finance application for tracking income, expenses, budgets and financial goals with visual analytics.",
    tech: ["Next.js", "React.js", "MongoDB", "NextAuth", "Chart.js"],
  },
  {
    number: "04",
    title: "Chatty",
    subtitle: "Real-Time Chat Application",
    description:
      "A real-time MERN chat application supporting secure authentication, one-to-one messaging and message history.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Socket.io"],
  },
];

const skills = [
  "JavaScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Spring Boot",
  "MongoDB",
  "MySQL",
  "REST APIs",
  "JWT Authentication",
  "Tailwind CSS",
  "Bootstrap",
  "Git & GitHub",
];

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <main>
      {/* Scroll progress */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <button
            className="logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            FS<span>.</span>
          </button>

          <div className="desktop-nav">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)}>
                {label}
              </button>
            ))}
          </div>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)}>
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid" />

        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="availability"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="status-dot" />
            Available for opportunities
          </motion.div>

          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            MCA Graduate • Web Dev
          </motion.p>

          <h1>
        
          I&apos;m <span>Faeez Sarnaik.</span>
          <br />
          I build digital
          <br />
           experiences.
          </h1>

          <p className="hero-description">
            I&apos;m Faeez Sarnaik, a full-stack developer focused on building
            responsive web applications, REST APIs and scalable software
            solutions.
          </p>

          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={() => scrollTo("projects")}
            >
              Explore my work
              <ArrowUpRight size={18} />
            </button>

            <a
              className="secondary-button"
              href="mailto:faeez.sarnaik@gmail.com"
            >
              Get in touch
              <Mail size={17} />
            </a>
          </div>

          <div className="hero-links">
            <a
              href="https://github.com/Faeez-Sarnaik"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">GH</span>
             GitHub
            </a>

            <a
              href="https://linkedin.com/in/faeez-sarnaik"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">in</span>
             LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>Scroll to explore</span>
          <ArrowDown size={17} />
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>01 / ABOUT</span>
          <h2>
            Developer with a
            <br />
            <em>product mindset.</em>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p>
              I&apos;m an MCA graduate with practical experience in MERN Stack
              development, REST API development, responsive web applications
              and database management.
            </p>

            <p>
              During my Software Development Internship at QUASKILLS, I worked
              on MediKart, a full-stack pharmacy and inventory management
              platform.
            </p>

            <p>
              I enjoy solving real-world problems through technology and
              building applications that are reliable, responsive and easy to
              use.
            </p>
          </motion.div>

          <div className="about-cards">
            {[
              {
                icon: <Code2 />,
                title: "Full Stack",
                text: "Frontend + Backend",
              },
              {
                icon: <Database />,
                title: "Databases",
                text: "MongoDB + MySQL",
              },
              {
                icon: <Server />,
                title: "APIs",
                text: "REST + Authentication",
              },
              {
                icon: <Sparkles />,
                title: "Mindset",
                text: "Build • Learn • Improve",
              },
            ].map((item, index) => (
              <motion.div
                className="info-card"
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section dark-section">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>02 / SKILLS</span>
          <h2>
            Tools I use to
            <br />
            <em>build things.</em>
          </h2>
        </motion.div>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <motion.div
              className="skill"
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.04 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <span>0{index + 1}</span>
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>03 / PROJECTS</span>
          <h2>
            Things I&apos;ve
            <br />
            <em>built.</em>
          </h2>
        </motion.div>

        <div className="projects">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <div className="project-number">{project.number}</div>

              <div className="project-main">
                <p className="project-label">{project.subtitle}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <ArrowUpRight className="project-arrow" size={28} />
            </motion.article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section dark-section">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>04 / EXPERIENCE</span>
          <h2>
            Where I&apos;ve
            <br />
            <em>worked.</em>
          </h2>
        </motion.div>

        <motion.div
          className="timeline"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="timeline-line" />

          <div className="timeline-item">
            <div className="timeline-dot" />

            <div className="timeline-date">4 MONTHS</div>

            <div className="timeline-content">
              <p>Software Development Intern</p>
              <h3>QUASKILLS</h3>
              <span>Thane, Maharashtra</span>

              <p className="timeline-description">
                Worked on MediKart, a full-stack pharmacy and inventory
                management platform. Developed authentication, inventory,
                product management and order processing modules while
                contributing to testing, debugging and documentation.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>05 / EDUCATION</span>
          <h2>
            Learning never
            <br />
            <em>stops.</em>
          </h2>
        </motion.div>

        <div className="education-grid">
          <motion.div
            className="education-card featured"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span>2024 — 2026</span>
            <h3>Master of Computer Applications</h3>
            <p>NCRD&apos;s Sterling Institute</p>
            <small>University of Mumbai</small>
            <strong>CGPA 7.20 / 10</strong>
          </motion.div>

          <motion.div
            className="education-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span>2020 — 2023</span>
            <h3>B.Sc. Information Technology</h3>
            <p>A.E. Kalsekar Arts, Science & Commerce Degree College</p>
            <small>University of Mumbai</small>
            <strong>CGPA 7.57 / 10</strong>
          </motion.div>
        </div>

        <div className="certifications">
          <p>Certifications</p>
          <div>
            <span>NPTEL — Software Testing</span>
            <span>NPTEL — Cloud Computing</span>
            <span>Front-End Development</span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="contact-glow" />

        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>06 / CONTACT</span>

          <h2>
            Let&apos;s build
            <br />
            something <em>great.</em>
          </h2>

          <p>
            I&apos;m currently open to opportunities where I can contribute,
            learn and grow as a developer.
          </p>

          <a
            href="mailto:faeez.sarnaik@gmail.com"
            className="contact-button"
          >
            Say hello
            <ArrowUpRight size={20} />
          </a>

          <div className="contact-details">
            <a href="mailto:faeez.sarnaik@gmail.com">
              <Mail size={17} />
              faeez.sarnaik@gmail.com
            </a>

            <a href="https://www.linkedin.com/in/faeez-sarnaik-626a4225b" target="_blank" rel="noreferrer">
              <span className="social-icon">in</span>
               LinkedIn
            </a>

            <span>
              <MapPin size={17} />
              Thane, Maharashtra
            </span>
          </div>
        </motion.div>
      </section>

      <footer>
        <p>© 2026 Faeez Sarnaik</p>

        <div>
          <a
            href="https://github.com/Faeez-Sarnaik"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/faeez-sarnaik"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </main>
  );
}