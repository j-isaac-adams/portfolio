import { Link } from 'react-router-dom'
import portfolioData from '../../data/portfolio.json'
import './index.scss'

const { portfolio } = portfolioData

const skills = [
  [
    'Languages',
    ['C#', 'C', 'Java', 'Python', 'JavaScript', 'PHP', 'SQL', 'HTML / CSS'],
  ],
  [
    'Applications & services',
    [
      '.NET / Blazor',
      'Vue.js',
      'React',
      'Node.js',
      'REST',
      'gRPC',
      'SignalR / WebSockets',
    ],
  ],
  [
    'Data & infrastructure',
    [
      'SQL Server',
      'MySQL',
      'PostgreSQL',
      'Redis',
      'MongoDB',
      'Docker',
      'Kubernetes',
      'Azure',
      'GitHub Actions',
    ],
  ],
]
const About = () => (
  <div className="container about-page">
    <header className="page-intro">
      <p className="eyebrow">About / The person behind the code</p>
      <h1>
        Curious by nature.
        <br />
        Driven to build.
      </h1>
      <p>
        I’m J. Isaac Adams, a software developer and computer science student at
        NC State. My work spans full-stack applications, data infrastructure,
        and connected systems.
      </p>
    </header>
    <div className="about-grid">
      <section className="about-story" aria-labelledby="approach-title">
        <h2 id="approach-title">From the interface to the infrastructure.</h2>
        <p>
          I like understanding how the pieces fit together: the interface
          someone uses, the data underneath it, and the services that keep it
          running. That curiosity has taken me from enterprise workflow tools to
          embedded Bluetooth experiments.
        </p>
        <p>
          I’ve led a five-person development team, worked with stakeholders to
          turn requirements into deployed software, and built research tools
          that make complex experiments repeatable.
        </p>
        <p>
          Outside of code, I play guitar and drums, and enjoy tinkering with
          electronics. I’m happiest when I’m making something and learning how
          it works.
        </p>
        <Link to="/contact" className="text-link">
          Get in touch
        </Link>
      </section>
      <aside
        className="education-panel"
        aria-label="Education and certifications"
      >
        <p className="eyebrow">Education</p>
        <h2>NC State University</h2>
        <p>
          B.S. in Computer Science
          <br />
          Expected December 2026 · GPA 3.5
        </p>
        <p className="coursework">
          Database Management Systems, Senior Design, Data Structures &
          Algorithms
        </p>
        <div className="certification">
          <p className="eyebrow">Microsoft certifications</p>
          <h3>
            Azure Fundamentals <span>AZ-900</span>
          </h3>
          <p>Earned July 2026</p>
          <h3>
            Azure Data Fundamentals <span>DP-900</span>
          </h3>
          <p>Expected December 2026</p>
        </div>
      </aside>
    </div>
    <section className="experience-section" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">Where I’ve been building</h2>
        <Link to="/portfolio" className="text-link">
          Explore the work
        </Link>
      </div>
      {portfolio.map((job) => (
        <article className="experience-row" key={job.id}>
          <p className="experience-period">{job.period}</p>
          <div>
            <h3>{job.company}</h3>
            <p>{job.role}</p>
          </div>
          <p>{job.description}</p>
        </article>
      ))}
    </section>
    <section className="skills-section" aria-labelledby="skills-title">
      <h2 id="skills-title">Tools I work with</h2>
      <div className="skills-grid">
        {skills.map(([title, items]) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className="skill-tags">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  </div>
)
export default About
