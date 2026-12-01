import { Link, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Layout from './components/Layout'
import Portfolio from './components/Portfolio'
import './App.scss'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route
          path="*"
          element={
            <section className="container">
              <p className="eyebrow">404 / Page not found</p>
              <h1>Let’s get you back.</h1>
              <Link className="button" to="/">
                Back to home
              </Link>
            </section>
          }
        />
      </Route>
    </Routes>
  )
}
export default App
