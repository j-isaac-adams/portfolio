import { Link } from 'react-router-dom'
import portfolioData from '../../data/portfolio.json'
import './index.scss'

const { portfolio } = portfolioData

const Portfolio = () => (
  <div className="container portfolio-page">
    <header className="page-intro">
      <p className="eyebrow">Selected work / 2025–2026</p>
      <h1>
        Built to solve
        <br />
        real problems.
      </h1>
      <p>
        Enterprise platforms, faster data workflows, and reproducible research.
        A closer look at what I’ve built and how I contributed.
      </p>
    </header>
    <div className="projects">
      {portfolio.map((project) => (
        <article id={project.id} className="project" key={project.id}>
          <div className="project-context">
            <span className="eyebrow">{project.category}</span>
            <h2>{project.company}</h2>
            <p>
              {project.role}
              <br />
              <span>{project.period}</span>
            </p>
            <div className="project-metric">
              <strong>{project.metric}</strong>
              <span>{project.metricLabel}</span>
            </div>
          </div>
          <div className="project-content">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul
              className="skill-tags"
              aria-label={`${project.company} technologies`}
            >
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <details>
              <summary>Implementation & contributions</summary>
              <ul className="project-details">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </details>
          </div>
        </article>
      ))}
    </div>
    <div className="work-cta">
      <div>
        <h2>Have something in mind?</h2>
        <p>I’d love to hear about what you’re building.</p>
      </div>
      <Link to="/contact" className="button">
        Let’s talk
      </Link>
    </div>
  </div>
)
export default Portfolio
