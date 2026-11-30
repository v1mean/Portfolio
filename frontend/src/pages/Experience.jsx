import ScrollReveal from '../components/ScrollReveal';

const TIMELINE = [
  {
    year: '2028',
    title: "Bachelor's Degree — Software Engineering",
    org: 'Cambodia University of Technology',
    type: 'education',
    desc: "Expected graduation with a Bachelor's in Software Engineering. Studying algorithms, data structures, system design, web development, databases, and software architecture.",
    tags: ['Software Engineering', 'Algorithms', 'System Design'],
    status: 'In Progress',
  },
  {
    year: '2026',
    title: 'First Full-Stack Project',
    org: 'Cambodia University of Technology',
    type: 'project',
    desc: 'Built a complete full-stack web application as a university internship project using Node.js, Express, and MongoDB. This project solidified my understanding of the MERN stack and REST APIs.',
    tags: ['Node.js', 'MongoDB', 'Express', 'React'],
    status: 'Milestone',
  },
  {
    year: '2024',
    title: "Started Bachelor's Degree",
    org: 'Cambodia University of Technology',
    type: 'education',
    desc: 'Enrolled in the Software Engineering program, beginning the journey into formal computer science education alongside continued self-study.',
    tags: ['C/C++', 'Mathematics', 'OOP'],
    status: 'Milestone',
  },
  {
    year: '2024',
    title: 'Started Coding Journey',
    org: 'Self-Taught',
    type: 'education',
    desc: 'Began learning programming with Python and HTML/CSS. Discovered a passion for web development and started building small projects while completing high school.',
    tags: ['Python', 'HTML', 'CSS', 'JavaScript'],
    status: 'Milestone',
  },
  {
    year: '2022',
    title: 'High School Diploma',
    org: 'High School Cambodia',
    type: 'education',
    desc: 'Completed high school education with Grade B, with a focus on mathematics and sciences. Laid the foundation for further studies in software engineering.',
    tags: ['Mathematics', 'Sciences'],
    status: 'Completed',
  },
];

const TYPE_COLORS = {
  education: 'rgba(124,58,237,0.15)',
  work: 'rgba(6,182,212,0.15)',
  project: 'rgba(16,185,129,0.15)',
};

const TYPE_BORDER = {
  education: 'rgba(124,58,237,0.3)',
  work: 'rgba(6,182,212,0.3)',
  project: 'rgba(16,185,129,0.3)',
};

export default function Experience() {
  return (
    <>
      {/* Page Header */}
      <ScrollReveal variant="up">
        <div className="page-header">
          <div className="container">
            <div className="section-tag">Journey</div>
            <h1 className="section-title">Education &amp; <span>Experience</span></h1>
            <p className="section-subtitle">My academic background, work experience, and key milestones.</p>
          </div>
        </div>
      </ScrollReveal>

      <section className="section">
        <div className="container">
          {/* Legend */}
          <ScrollReveal variant="fade" delay={80}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
              {[
                ['education', '#7c3aed', 'Education'],
                ['work', '#06b6d4', 'Work'],
                ['project', '#10b981', 'Project'],
              ].map(([key, dotColor, label]) => (
                <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0.9rem', background: TYPE_COLORS[key], border: `1px solid ${TYPE_BORDER[key]}`, borderRadius: 'var(--radius-full)', fontSize: '0.82rem', fontWeight: 500 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor }} />
                  {label}
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Timeline — each item slides in from left with stagger */}
          <div style={{ maxWidth: 750, margin: '0 auto 4rem' }}>
            <div className="timeline">
              {TIMELINE.map((item, i) => (
                <ScrollReveal key={i} variant="left" delay={i * 100}>
                  <div className="timeline-item">
                    <div className="timeline-card" style={{ borderLeft: `3px solid ${TYPE_BORDER[item.type]}` }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <div>
                          <div className="timeline-date">{item.year}</div>
                          <h3 className="timeline-title" style={{ marginBottom: 0 }}>{item.title}</h3>
                        </div>
                        <span style={{ padding: '0.2rem 0.6rem', background: TYPE_COLORS[item.type], border: `1px solid ${TYPE_BORDER[item.type]}`, borderRadius: 'var(--radius-full)', fontSize: '0.72rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          {item.status}
                        </span>
                      </div>
                      <div className="timeline-institution">{item.org}</div>
                      <p className="timeline-desc" style={{ marginBottom: '1rem' }}>{item.desc}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {item.tags.map((tag, j) => (
                          <span key={j} className="tech-tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Resume banner */}
          <ScrollReveal variant="up" delay={100}>
            <div className="resume-banner" style={{ maxWidth: 700, margin: '0 auto' }}>
              <div className="resume-banner-text">
                <h3>Download My Full Résumé</h3>
                <p>A complete overview of my education, projects, skills, and experience.</p>
              </div>
              <a href="/resume.pdf" download="NgornVimean_Resume.pdf" className="btn btn-primary" id="experience-download-resume-btn">
                Download PDF
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
