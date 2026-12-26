import { useState } from 'react'
import logo from '../assets/logo.png?inline'
import './Header.css'

const links = ['Home', 'Domains', 'Events', 'Publications', 'Contact']

function Header() {
  const [active, setActive] = useState('Home')

  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="LPS logo" />
      </div>

      <nav aria-label="Main">
        <ul className="nav-list">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={active === link ? 'nav-link active' : 'nav-link'}
                onClick={() => setActive(link)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
