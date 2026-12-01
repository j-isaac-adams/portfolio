import { Link } from 'react-router-dom'
import Logo from './Logo'
import portfolioData from '../../data/portfolio.json'
import './index.scss'

const { portfolio } = portfolioData

const Home = () => (
  <div className="container home-page">
    <section className="hero" aria-labelledby="intro-title">
      <div className="text-zone">
        <p className="eyebrow">Software developer · Systems thinker</p>
        <span className="tags heading-tag" aria-hidden="true">
          &lt;h1&gt;
        </span>
        <h1 id="intro-title">
          Hi, I’m Isaac.
          <br />
          <span>I build software</span>
          <br />
          that connects.
        </h1>
        <span className="tags heading-tag closing-tag" aria-hidden="true">
          &lt;/h1&gt;
        </span>
        <p className="hero-description">
          From enterprise platforms to connected devices, I turn complex systems
          into useful, dependable software.
        </p>
        <div className="actions">
          <Link to="/portfolio" className="button button-primary">
            Explore my work
          </Link>
          <Link to="/contact" className="button">
            Let’s talk
          </Link>
        </div>
        <p className="hero-note">
          NC State Computer Science <span aria-hidden="true">/</span> Class of
          2026
        </p>
      </div>
      <Logo />
    </section>
    <section className="recent-work" aria-labelledby="recent-title">
      <div className="section-heading">
        <h2 id="recent-title">Engineering in practice</h2>
        <Link to="/portfolio" className="text-link">
          View selected work
        </Link>
      </div>
      <div className="work-preview-grid">
        {portfolio.map((project) => (
          <Link
            className="work-preview"
            key={project.id}
            to={`/portfolio#${project.id}`}
          >
            <span className="eyebrow">{project.category}</span>
            <h3>{project.company}</h3>
            <p>{project.role}</p>
            <span className="preview-metric">
              {project.metric}
              <span>{project.metricLabel}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  </div>
)
export default Home
