import ScrollReveal from '../components/ScrollReveal';
import {
  IconGlobe,
  IconServer,
  IconDatabase,
  IconBug,
  IconZap,
  IconCloud,
  IconGraduationCap,
  IconMapPin,
  IconMail,
  IconSend,
  IconClock,
  IconAward,
  IconGithub,
  IconFileText,
} from '../components/Icons';
import { PERSONAL } from './Home';

const SERVICES = [
  { icon: <IconGlobe size={20} />, title: 'Web Development', desc: 'Full-stack web applications with React, Node.js, and modern CSS frameworks.' },
  { icon: <IconServer size={20} />, title: 'API Development', desc: 'Scalable RESTful APIs with Express.js, proper authentication, and documentation.' },
  { icon: <IconDatabase size={20} />, title: 'Database Design', desc: 'Efficient database schemas with MongoDB, MySQL, and Redis for caching.' },
  { icon: <IconBug size={20} />, title: 'Bug Fixing', desc: 'Debugging and fixing issues in existing codebases quickly and efficiently.' },
  { icon: <IconZap size={20} />, title: 'Performance Optimization', desc: 'Lighthouse 90+ scores, lazy loading, and bundle optimization.' },
  { icon: <IconCloud size={20} />, title: 'Deployment', desc: 'Cloud deployment on AWS, Vercel, and Firebase with CI/CD pipelines.' },
];

const FUN_FACTS = [
  "3+ years of coding",
  "Powered by coffee and curiosity",
  "Best work done late at night",
  "Learning system design",
  "Game dev as a hobby",
  "Based in Phnom Penh, Cambodia",
];

const INFO_ITEMS = [
  { label: 'Student ID', value: PERSONAL.studentId, icon: <IconGraduationCap size={16} /> },
  { label: 'Location', value: PERSONAL.location, icon: <IconMapPin size={16} /> },
  { label: 'Email', value: PERSONAL.email, icon: <IconMail size={16} />, href: `mailto:${PERSONAL.email}` },
  { label: 'Telegram', value: PERSONAL.telegramHandle, icon: <IconSend size={16} />, href: PERSONAL.telegram, external: true },
  { label: 'Experience', value: '3+ Years', icon: <IconClock size={16} /> },
  { label: 'Graduation', value: '2028 (Expected)', icon: <IconAward size={16} /> },
];

export default function About() {
  return (
    <>
      {/* Page Header */}
      <ScrollReveal variant="up">
        <div className="page-header">
          <div className="container">
            <div className="section-tag">About Me</div>
            <h1 className="section-title">Who <span>I Am</span></h1>
            <p className="section-subtitle">Software engineering student, full-stack developer, and lifelong learner.</p>
          </div>
        </div>
      </ScrollReveal>

      {/* Main About Section */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            {/* Left: Avatar + Quick Info */}
            <ScrollReveal variant="left">
              <div className="about-avatar-wrapper">
                <div className="about-avatar">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-2px', color: 'var(--accent-secondary)' }}>NV</span>
                </div>
                <div className="about-avatar-status">
                  <span className="about-avatar-status-dot" />
                  Available for hire
                </div>
                <div className="about-quick-links">
                  <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" id="about-github-btn">
                    <IconGithub size={14} />
                    GitHub
                  </a>
                  <a href={`mailto:${PERSONAL.email}`} className="btn btn-outline btn-sm" id="about-email-btn">
                    <IconMail size={14} />
                    Email
                  </a>
                  <a href="/resume.pdf" download="NgornVimean_Resume.pdf" className="btn btn-primary btn-sm" id="about-resume-btn">
                    <IconFileText size={14} />
                    Résumé
                  </a>
                </div>

                {/* Info Card */}
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginTop: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {INFO_ITEMS.map((item) => (
                      <div key={item.label} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                        <span style={{ color: 'var(--accent-secondary)', flexShrink: 0, width: '1.25rem', marginTop: '2px', display: 'flex' }}>{item.icon}</span>
                        <div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.label}</div>
                          {item.href ? (
                            <a
                              href={item.href}
                              target={item.external ? '_blank' : undefined}
                              rel={item.external ? 'noopener noreferrer' : undefined}
                              style={{ fontSize: '0.88rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                            >
                              {item.value}
                            </a>
                          ) : (
                            <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>{item.value}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Bio + Services */}
            <div>
              <ScrollReveal variant="right">
                <h2 className="about-content-title">
                  I Build Things for <span>the Web</span>
                </h2>
                <p className="about-bio">
                  Hi! I'm <strong>Ngorn Vimean</strong>, a full-stack developer and software engineering student based in Phnom Penh, Cambodia. With over 3 years of hands-on coding experience, I specialize in building modern web applications from the ground up.
                </p>
                <p className="about-bio">
                  I started coding out of pure curiosity, and it quickly became a passion. I enjoy every layer of the stack — from designing clean, intuitive UIs in React to architecting robust REST APIs with Node.js, and managing data in MongoDB or MySQL.
                </p>
                <p className="about-bio">
                  I'm currently pursuing my Bachelor's degree in Software Engineering (finishing in 2028), while actively taking on real-world projects and internships. I believe the best way to learn is to build.
                </p>
              </ScrollReveal>

              {/* Fun Facts */}
              <ScrollReveal variant="up" delay={100}>
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginBottom: '2rem' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem' }}>
                    Fun Facts
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {FUN_FACTS.map((fact, i) => (
                      <span key={i} className="skill-tag" style={{ borderRadius: 'var(--radius-md)', padding: '0.4rem 0.75rem' }}>{fact}</span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Services */}
              <ScrollReveal variant="fade" delay={50}>
                <div className="section-tag" style={{ marginBottom: '1rem' }}>Services I Offer</div>
              </ScrollReveal>
              <div className="services-grid">
                {SERVICES.map((s, i) => (
                  <ScrollReveal key={i} variant="scale" delay={i * 80}>
                    <div className="service-card" id={`service-${s.title.toLowerCase().replace(/\s/g, '-')}`} style={{ height: '100%' }}>
                      <div className="service-card-icon">{s.icon}</div>
                      <div className="service-card-title">{s.title}</div>
                      <div className="service-card-desc">{s.desc}</div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Resume Banner */}
              <ScrollReveal variant="up" delay={200}>
                <div className="resume-banner">
                  <div className="resume-banner-text">
                    <h3>Want to work together?</h3>
                    <p>Download my résumé or reach out directly — let's build something great!</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <a href="/resume.pdf" download="NgornVimean_Resume.pdf" className="btn btn-primary" id="about-download-resume-btn">Download Résumé</a>
                    <a href={PERSONAL.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-outline" id="about-contact-btn">Get in Touch</a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
