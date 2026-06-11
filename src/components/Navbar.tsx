import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { cn } from '../lib/utils'

const navItems = [
  { name: '首页', path: '/' },
  { name: '项目', path: '/projects' },
  { name: '关于', path: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-dark-950/80 backdrop-blur-md border-b border-dark-800'
          : 'bg-transparent'
      )}
    >
      <div className="container-page flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent"
        >
          {`<YourName />`}
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-sm font-medium transition-colors',
                location.pathname === item.path
                  ? 'text-primary-400'
                  : 'text-gray-300 hover:text-white'
              )}
            >
              {item.name}
            </Link>
          ))}
          <a href="/resume.pdf" className="btn-primary text-sm py-2">
            下载简历
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-300"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-dark-800 bg-dark-950/95 backdrop-blur">
          <div className="container-page py-4 flex flex-col gap-4">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className="text-gray-300 hover:text-primary-400"
              >
                {item.name}
              </Link>
            ))}
            <a href="/resume.pdf" className="btn-primary text-sm py-2 text-center">
              下载简历
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
