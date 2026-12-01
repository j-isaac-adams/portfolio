import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons'
import {
  faHome,
  faUser,
  faEnvelope,
  faSuitcase,
  faBars,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import LogoS from '../../assets/images/logo-I.png'
import './index.scss'

const links = [
  ['/', 'Home', faHome],
  ['/about', 'About', faUser],
  ['/portfolio', 'Work', faSuitcase],
  ['/contact', 'Contact', faEnvelope],
]
const Sidebar = () => {
  const [showNav, setShowNav] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setShowNav(false)
  }, [pathname])
  return (
    <aside
      className="nav-bar"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setShowNav(false)
          document.getElementById('menu-toggle').focus()
        }
      }}
    >
      <Link className="logo" to="/" aria-label="Isaac Adams home">
        <img src={LogoS} alt="" />
      </Link>
      <button
        id="menu-toggle"
        className="menu-toggle"
        aria-label={showNav ? 'Close navigation' : 'Open navigation'}
        aria-expanded={showNav}
        aria-controls="primary-navigation"
        onClick={() => setShowNav(!showNav)}
      >
        <FontAwesomeIcon icon={showNav ? faXmark : faBars} />
      </button>
      <nav
        id="primary-navigation"
        aria-label="Main navigation"
        className={showNav ? 'mobile-show' : ''}
      >
        {links.map(([path, label, icon]) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            onClick={() => setShowNav(false)}
          >
            <FontAwesomeIcon icon={icon} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="social-links">
        <a
          href="https://www.linkedin.com/in/j-isaacadams/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
        >
          <FontAwesomeIcon icon={faLinkedin} />
        </a>
        <a
          href="https://github.com/j-isaac-adams"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub (opens in a new tab)"
        >
          <FontAwesomeIcon icon={faGithub} />
        </a>
      </div>
    </aside>
  )
}
export default Sidebar
