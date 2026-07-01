import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import './index.css';

// ─── Subtle 3D Background ───────────────────────────────────────────────────
function Background() {
  return (
    <Canvas>
      <Stars radius={120} depth={60} count={3000} factor={3} saturation={0} fade speed={0.6} />
    </Canvas>
  );
}

// ─── Data ────────────────────────────────────────────────────────────────────
const skills = [
  'Python', 'JavaScript', 'HTML', 'CSS', 'React',
  'FastAPI', 'Streamlit', 'Machine Learning', 'NLP',
  'REST APIs', 'GCP', 'MS SQL', 'MySQL', 'Transformers', 'LLMs', 'PyTorch',
];

const projects = [
  {
    title: 'Data Sense-AI',
    date: '03/2026 – Present',
    desc: 'Working on an AI-driven data intelligence platform focused on automated data validation, anomaly detection, insight generation, and dashboard development.',
    tags: ['AI', 'Data Validation', 'Anomaly Detection'],
  },
  {
    title: 'Agentic Workflow Automation',
    date: '03/2026 – 03/2026',
    desc: 'Developed an agentic workflow automation system that uses AI agents to execute and manage multi-step tasks with minimal human intervention.',
    tags: ['AI Agents', 'LLMs', 'Automation'],
  },
  {
    title: 'Graph RAG System',
    date: '04/2025 – 04/2025',
    desc: 'Developed an AI-powered Retrieval-Augmented Generation (RAG) system integrating Neo4j Knowledge Graphs and FAISS vector search for intelligent document querying.',
    tags: ['RAG', 'Neo4j', 'FAISS', 'LLMs'],
  },
  {
    title: 'Briefly',
    date: '06/2025 – 07/2025',
    desc: 'Built a high-performance AI document processing system using FastAPI, Tesseract OCR, and LLMs (Llama-3.1) to extract, analyze, and summarize archival data.',
    tags: ['FastAPI', 'Llama 3.1', 'Tesseract OCR'],
  },
  {
    title: 'NLP Dashboard',
    date: '08/2025 – 09/2025',
    desc: 'Built a Streamlit-based application integrating fine-tuned transformer models for real-time Named Entity Recognition and text summarization.',
    tags: ['Streamlit', 'NER', 'Transformers'],
  },
  {
    title: 'Spam Filter',
    date: '03/2026 – 04/2026',
    desc: 'Developed a machine-learning based email spam filter using Naive Bayes, deployed as a Chrome extension with Flask REST APIs for real-time spam/ham classification.',
    tags: ['Naive Bayes', 'Flask', 'Chrome Extension'],
  },
];

// ─── Animation Variants ────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

// ─── App ───────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      {/* 3D Background */}
      <div className="canvas-container">
        <Background />
      </div>

      {/* Navigation */}
      <nav>
        <span className="nav-logo">Shreena Lathiya</span>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <div className="content-wrapper">

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="hero" id="about">
          <div className="container">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="hero-inner"
            >
              {/* ── Text ── */}
              <div className="hero-text">
                <motion.h1 variants={fadeUp} className="hero-name">
                  Shreena Lathiya
                </motion.h1>

                <motion.p variants={fadeUp} className="hero-role">
                  AI / ML &amp; Data Science · Full Stack Developer
                </motion.p>

                <motion.p variants={fadeUp} className="hero-bio">
                  Aspiring AI/ML and Data Science professional with proficiency in Python
                  and a solid foundation in machine learning, NLP, and data analysis.
                  Experienced in building data-driven solutions and applying statistical
                  modelling to solve real-world problems.
                </motion.p>

                <motion.div variants={fadeUp} className="hero-contact">
                  <a href="mailto:shreenalathiya42@gmail.com" className="contact-chip">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                    shreenalathiya42@gmail.com
                  </a>
                  <a href="https://github.com/Shreena88" target="_blank" rel="noopener noreferrer" className="contact-chip">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                    GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/shreena-lathiya-237358320/" target="_blank" rel="noopener noreferrer" className="contact-chip">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                    LinkedIn
                  </a>
                  <span className="contact-chip">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                    Surat, Gujarat
                  </span>
                </motion.div>
              </div>


            </motion.div>
          </div>
        </section>

        <div className="divider" />

        {/* ── Skills ───────────────────────────────────────────── */}
        <section id="skills">
          <div className="container">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <motion.p variants={fadeUp} className="section-label">Technical Toolkit</motion.p>
              <motion.h2 variants={fadeUp} className="section-title">Skills & Technologies</motion.h2>
              <motion.div variants={fadeUp} className="skills-grid">
                {skills.map((s) => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="divider" />

        {/* ── Projects ─────────────────────────────────────────── */}
        <section id="projects">
          <div className="container">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <motion.p variants={fadeUp} className="section-label">What I've Built</motion.p>
              <motion.h2 variants={fadeUp} className="section-title">Projects</motion.h2>
              <div className="projects-grid">
                {projects.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    className="project-card"
                  >
                    <div className="project-date">{p.date}</div>
                    <div className="project-title">{p.title}</div>
                    <p className="project-desc">{p.desc}</p>
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <div className="divider" />

        {/* ── Experience & Education ────────────────────────────── */}
        <section id="experience">
          <div className="container">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <motion.p variants={fadeUp} className="section-label">My Journey</motion.p>
              <motion.h2 variants={fadeUp} className="section-title">Experience & Education</motion.h2>

              <motion.div variants={fadeUp} className="two-col">
                {/* Experience */}
                <div>
                  <h3 style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                    Work Experience
                  </h3>
                  <div className="timeline">
                    <div className="timeline-item">
                      <div className="timeline-date">01/2026 – 03/2026 · Surat, Gujarat</div>
                      <div className="timeline-company">Inside Infotech Solutions</div>
                      <div className="timeline-role">Full Stack Developer Intern</div>
                      <ul className="timeline-list">
                        <li>Developed and maintained full-stack web applications using React.js and backend technologies.</li>
                        <li>Identified and resolved performance bottlenecks, enhancing application efficiency and reliability.</li>
                      </ul>

                      <div className="exp-projects">
                        <div className="exp-projects-label">Key Projects</div>

                        <div className="exp-project-item">
                          <div className="exp-project-title">Document Classification Engine</div>
                          <div className="exp-project-desc">
                            Fine-tuned EfficientNet-B3 for 18-class document classification achieving 99.86% accuracy.
                            Built a FastAPI inference system with confidence-based fallback.
                          </div>
                          <div className="tags" style={{ marginTop: '0.5rem' }}>
                            <span className="tag">EfficientNet-B3</span>
                            <span className="tag">FastAPI</span>
                            <span className="tag">Fine-tuning</span>
                          </div>
                        </div>

                        <div className="exp-project-item">
                          <div className="exp-project-title">Gujarati Voter List OCR</div>
                          <div className="exp-project-desc">
                            Developed an OCR pipeline using Gemini API for extracting voter information from PDFs.
                            Processed and stored structured data in MSSQL.
                          </div>
                          <div className="tags" style={{ marginTop: '0.5rem' }}>
                            <span className="tag">Gemini API</span>
                            <span className="tag">OCR</span>
                            <span className="tag">MSSQL</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                    Education
                  </h3>
                  <div className="timeline">
                    <div className="timeline-item">
                      <div className="timeline-date">08/2023 – 01/2026 · Surat, Gujarat</div>
                      <div className="timeline-company">AURO University</div>
                      <div className="timeline-role">BSC Information Technology</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="divider" />

        {/* ── Contact ───────────────────────────────────────────── */}
        <section id="contact">
          <div className="container">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              style={{ textAlign: 'center' }}
            >
              <motion.p variants={fadeUp} className="section-label">Get in Touch</motion.p>
              <motion.h2 variants={fadeUp} style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1rem', color: 'var(--text)' }}>
                Let's work together
              </motion.h2>
              <motion.p variants={fadeUp} style={{ color: 'var(--muted)', marginBottom: '2rem', maxWidth: '480px', margin: '0 auto 2rem' }}>
                I'm actively looking for AI/ML and data science opportunities.
                Open to internships, collaborations, and full-time roles.
              </motion.p>
              <motion.div variants={fadeUp}>
                <a href="mailto:shreenalathiya42@gmail.com" className="contact-chip" style={{ display: 'inline-flex', padding: '0.75rem 1.75rem', fontSize: '0.95rem', border: '1px solid var(--accent)', color: 'var(--accent)' }}>
                  shreenalathiya42@gmail.com
                </a>
              </motion.div>
              <motion.p variants={fadeUp} style={{ color: 'var(--muted)', fontSize: '0.875rem', marginTop: '1rem' }}>
                📞 +91 94282 56856 &nbsp;·&nbsp; Surat, Gujarat
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────────── */}
        <div className="divider" />
        <footer>
          <p>© 2026 Shreena Lathiya &nbsp;·&nbsp;
            <a href="https://github.com/Shreena88" target="_blank" rel="noopener noreferrer">GitHub</a>
            &nbsp;·&nbsp;
            <a href="https://www.linkedin.com/in/shreena-lathiya-237358320/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
            Built with React &amp; Vite
          </p>
        </footer>

      </div>
    </>
  );
}
