import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Mail,
  MapPin,
  Phone,
  Share2,
} from 'lucide-react';
import './index.css';

function seededUnit(index, salt) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function NeuralField() {
  const group = useRef();
  const nodes = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        x: (seededUnit(i, 1) - 0.5) * 11,
        y: (seededUnit(i, 2) - 0.5) * 6,
        z: (seededUnit(i, 3) - 0.5) * 7,
        scale: 0.035 + seededUnit(i, 4) * 0.045,
      })),
    [],
  );

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.035;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.06;
  });

  return (
    <group ref={group}>
      {nodes.map((node, index) => (
        <mesh key={node.id} position={[node.x, node.y, node.z]} scale={node.scale}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? '#94a3b8' : '#22c55e'}
            emissive={index % 2 === 0 ? '#475569' : '#16a34a'}
            emissiveIntensity={0.22}
            roughness={0.42}
            metalness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function BackgroundScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 55 }} dpr={[1, 1.75]}>
      <color attach="background" args={['#05070d']} />
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 4, 5]} intensity={0.85} color="#94a3b8" />
      <pointLight position={[-4, -2, 3]} intensity={0.7} color="#22c55e" />
      <Stars radius={90} depth={45} count={1800} factor={3.2} saturation={0.25} fade speed={0.45} />
      <NeuralField />
    </Canvas>
  );
}

function HeroModel() {
  const mesh = useRef();

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.55) * 0.16;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.34;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.55} floatIntensity={1.25}>
      <group ref={mesh}>
        <mesh>
          <icosahedronGeometry args={[1.45, 2]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={0.22}
            roughness={0.16}
            metalness={0.58}
            wireframe
          />
        </mesh>
        <mesh scale={0.72}>
          <dodecahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial color="#f97316" roughness={0.28} metalness={0.4} />
        </mesh>
        <mesh scale={0.18}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.55} />
        </mesh>
      </group>
    </Float>
  );
}

function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 48 }} dpr={[1, 2]}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 4]} intensity={1.4} />
      <pointLight position={[-3, -2, 4]} intensity={1.1} color="#f97316" />
      <HeroModel />
    </Canvas>
  );
}

const skills = [
  'Python',
  'JavaScript',
  'React',
  'FastAPI',
  'Flask',
  'Machine Learning',
  'NLP',
  'RAG',
  'Transformers',
  'PyTorch',
  'MySQL',
  'MS SQL',
  'GCP',
  'Streamlit',
  'REST APIs',
  'LLMs',
];

const focusAreas = [
  { icon: BrainCircuit, title: 'AI Systems', text: 'LLM workflows, RAG, NLP, OCR, and applied ML pipelines.' },
  { icon: Database, title: 'Data Products', text: 'Validation, anomaly detection, dashboards, and structured insight generation.' },
  { icon: Code2, title: 'Full Stack', text: 'React interfaces, FastAPI services, Flask APIs, and deployment-ready integrations.' },
];

const projects = [
  {
    title: 'Data Sense-AI',
    date: '03/2026 - Present',
    desc: 'AI-driven data intelligence platform for validation, anomaly detection, insight generation, and dashboards.',
    tags: ['AI', 'Data Validation', 'Anomaly Detection'],
    accent: 'cyan',
  },
  {
    title: 'Agentic Workflow Automation',
    date: '03/2026',
    desc: 'AI agent system that executes and manages multi-step workflows with minimal human intervention.',
    tags: ['AI Agents', 'LLMs', 'Automation'],
    accent: 'green',
  },
  {
    title: 'Graph RAG System',
    date: '04/2025',
    desc: 'RAG platform combining Neo4j knowledge graphs and FAISS vector search for document querying.',
    tags: ['RAG', 'Neo4j', 'FAISS', 'LLMs'],
    accent: 'orange',
  },
  {
    title: 'Briefly',
    date: '06/2025 - 07/2025',
    desc: 'FastAPI and OCR system using Tesseract and Llama 3.1 to extract and summarize archival documents.',
    tags: ['FastAPI', 'Llama 3.1', 'Tesseract OCR'],
    accent: 'cyan',
  },
  {
    title: 'NLP Dashboard',
    date: '08/2025 - 09/2025',
    desc: 'Streamlit dashboard with fine-tuned transformer models for live NER and text summarization.',
    tags: ['Streamlit', 'NER', 'Transformers'],
    accent: 'green',
  },
  {
    title: 'Spam Filter',
    date: '03/2026 - 04/2026',
    desc: 'Naive Bayes spam classifier deployed as a Chrome extension with Flask APIs for real-time scoring.',
    tags: ['Naive Bayes', 'Flask', 'Chrome Extension'],
    accent: 'orange',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export default function Portfolio() {
  return (
    <>
      <div className="scene-backdrop">
        <BackgroundScene />
      </div>

      <nav className="site-nav">
        <a className="nav-logo" href="#about">Shreena Lathiya</a>
        <ul className="nav-links">
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <main className="page-shell">
        <section className="hero" id="about">
          <div className="container hero-grid">
            <motion.div variants={stagger} initial="hidden" animate="show" className="hero-copy">
              <motion.h1 variants={fadeUp} className="hero-name">
                Shreena Lathiya
              </motion.h1>
              <motion.p variants={fadeUp} className="hero-role">
                Shreena Lathiya - AI / ML & Data Science, Full Stack Developer
              </motion.p>
              <motion.p variants={fadeUp} className="hero-bio">
                I build practical AI systems across machine learning, NLP, OCR, RAG,
                dashboards, and API-backed applications. My work focuses on turning
                complex data into useful, reliable software.
              </motion.p>
              <motion.div variants={fadeUp} className="hero-actions">
                <a href="#projects" className="primary-action">
                  View Projects
                  <ArrowUpRight size={18} />
                </a>
                <a href="mailto:shreenalathiya42@gmail.com" className="secondary-action">
                  <Mail size={18} />
                  Contact
                </a>
              </motion.div>
              <motion.div variants={fadeUp} className="hero-contact">
                <a href="https://github.com/Shreena88" target="_blank" rel="noopener noreferrer" className="contact-chip">
                  <GitBranch size={16} />
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/shreena-lathiya-237358320/" target="_blank" rel="noopener noreferrer" className="contact-chip">
                  <Share2 size={16} />
                  LinkedIn
                </a>
                <span className="contact-chip">
                  <MapPin size={16} />
                  Surat, Gujarat
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="hero-visual"
            >
              <div className="hero-canvas">
                <HeroCanvas />
              </div>
              <div className="orbit-card orbit-card-top">
                <Cpu size={17} />
                ML pipelines
              </div>
              <div className="orbit-card orbit-card-bottom">
                <Database size={17} />
                Data apps
              </div>
            </motion.div>
          </div>
        </section>

        <section id="skills">
          <div className="container">
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
              <motion.p variants={fadeUp} className="section-label">Technical Toolkit</motion.p>
              <motion.h2 variants={fadeUp} className="section-title">Where I create impact</motion.h2>
              <motion.div variants={fadeUp} className="focus-grid">
                {focusAreas.map(({ icon: Icon, title, text }) => (
                  <article className="focus-card" key={title}>
                    <div className="focus-icon"><Icon size={22} /></div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </motion.div>
              <motion.div variants={fadeUp} className="skills-grid">
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
              <motion.p variants={fadeUp} className="section-label">Selected Work</motion.p>
              <motion.h2 variants={fadeUp} className="section-title">Projects with AI, data, and product thinking</motion.h2>
              <div className="projects-grid">
                {projects.map((project, index) => (
                  <motion.article
                    key={project.title}
                    className={`project-card accent-${project.accent}`}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="project-topline">
                      <span>{project.date}</span>
                      <ArrowUpRight size={18} />
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="experience">
          <div className="container">
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
              <motion.p variants={fadeUp} className="section-label">Experience & Education</motion.p>
              <motion.h2 variants={fadeUp} className="section-title">Practical delivery, strong fundamentals</motion.h2>
              <motion.div variants={fadeUp} className="timeline-panel">
                <div className="timeline-column">
                  <p className="column-label">Work Experience</p>
                  <div className="timeline-item">
                    <span>01/2026 - 03/2026 - Surat, Gujarat</span>
                    <h3>Inside Infotech Solutions</h3>
                    <strong>Full Stack Developer Intern</strong>
                    <p>
                      Built and maintained React applications, improved backend integrations,
                      resolved performance bottlenecks, and contributed production-oriented AI tools.
                    </p>
                    <div className="mini-project">
                      <b>Document Classification Engine</b>
                      <p>Fine-tuned EfficientNet-B3 for 18-class document classification with 99.86% accuracy.</p>
                    </div>
                    <div className="mini-project">
                      <b>Gujarati Voter List OCR</b>
                      <p>Built a Gemini API OCR pipeline for PDF extraction and MSSQL storage.</p>
                    </div>
                  </div>
                </div>
                <div className="timeline-column">
                  <p className="column-label">Education</p>
                  <div className="timeline-item">
                    <span>08/2023 - 01/2026 - Surat, Gujarat</span>
                    <h3>AURO University</h3>
                    <strong>BSC Information Technology</strong>
                    <p>
                      Focused on software development, data systems, and applied machine learning foundations.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-panel">
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <motion.p variants={fadeUp} className="section-label">Get In Touch</motion.p>
              <motion.h2 variants={fadeUp}>Let's build useful AI software.</motion.h2>
              <motion.p variants={fadeUp}>
                I am open to AI/ML, data science, full stack internships, collaborations,
                and product-focused engineering roles.
              </motion.p>
              <motion.div variants={fadeUp} className="contact-actions">
                <a href="mailto:shreenalathiya42@gmail.com" className="primary-action">
                  <Mail size={18} />
                  Email Me
                </a>
                <span className="contact-chip">
                  <Phone size={16} />
                  +91 94282 56856
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer>
        <p>
          © 2026 Shreena Lathiya - Built with React, Three.js, and Vite
        </p>
      </footer>
    </>
  );
}

