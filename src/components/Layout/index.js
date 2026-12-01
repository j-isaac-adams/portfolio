import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Sidebar from '../Sidebar'
import './index.scss'

const titles = {
  '/': 'Software Developer',
  '/about': 'About',
  '/portfolio': 'Selected Work',
  '/contact': 'Contact',
}
const Layout = () => {
  const { pathname, hash } = useLocation()
  const main = useRef(null)
  const previousPath = useRef(pathname)
  useEffect(() => {
    document.title = `${titles[pathname] || 'Page not found'} | J. Isaac Adams`
    if (previousPath.current !== pathname) {
      window.scrollTo(0, 0)
      main.current.focus({ preventScroll: true })
      previousPath.current = pathname
    }
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [pathname, hash])
  return (
    <div className="App">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          main.current.focus()
        }}
      >
        Skip to content
      </a>
      <Sidebar />
      <div className="page">
        <header className="page-header">
          <Link to="/" className="wordmark">
            J. Isaac Adams<span>Software development & systems</span>
          </Link>
          <a
            className="resume-link"
            href={`${process.env.PUBLIC_URL}/JIsaacAdamsResume.pdf`}
            target="_blank"
            rel="noreferrer"
          >
            Résumé <span>PDF</span>
          </a>
        </header>
        <span className="tags top-tags" aria-hidden="true">
          &lt;body&gt;
        </span>
        <main id="main-content" ref={main} tabIndex="-1" key={pathname}>
          <Outlet />
        </main>
        <footer className="page-footer">
          <span className="tags" aria-hidden="true">
            &lt;/body&gt;
          </span>
          <div>
            <span>© {new Date().getFullYear()} J. Isaac Adams</span>
            <span>Built with curiosity. Based in North Carolina.</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
export default Layout
