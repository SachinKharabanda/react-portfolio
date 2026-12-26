import ThemeToggle from './theme-toggle'
import './navbar.css'

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#writing', label: 'Writing' },
]

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <nav className="navbar__nav" aria-label="Primary navigation">
        {navItems.map((item, index) => (
          <a
            key={item.href}
            className={`navbar__link${index === 0 ? ' navbar__link--active' : ''}`}
            href={item.href}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </header>
  )
}

export default Navbar
