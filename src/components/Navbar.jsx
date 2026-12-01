import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/register', label: 'Registration' },
  { to: '/courses', label: 'Courses' },
  { to: '/profile', label: 'My profile' },
  { to: '/contact', label: 'Help & contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="topline">
        <span><span className="live-dot" /> Admissions & student services open</span>
        <span className="topline-right">Bengaluru, Karnataka <span className="topline-divider">·</span> All times IST</span>
      </div>
      <div className="nav-wrap">
        <NavLink className="brand" to="/" onClick={() => setMenuOpen(false)} aria-label="Bharat Vidya Institute home">
          <span className="brand-mark"><span>BV</span></span>
          <span className="brand-copy">
            <strong>Bharat Vidya</strong>
            <small>INSTITUTE OF TECHNOLOGY & SCIENCES</small>
          </span>
        </NavLink>
        <button
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/register" onClick={() => setMenuOpen(false)} className="nav-cta">Get started <span aria-hidden="true">↗</span></NavLink>
        </nav>
      </div>
    </header>
  )
}
