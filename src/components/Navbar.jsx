import { Link, useLocation } from 'react-router-dom'
import { FiHome, FiPackage, FiPlus, FiMenu, FiX } from 'react-icons/fi'
import { useState } from 'react'

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { path: '/',         label: 'Dashboard', icon: FiHome },
    { path: '/products', label: 'Produk',    icon: FiPackage },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav style={{
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      boxShadow: '0 1px 0 var(--border)',
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '0 20px',
        height: '58px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}>

        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <div style={{
            width: '34px', height: '34px',
            background: 'var(--accent)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(124,58,237,0.3)',
          }}>
            <span style={{ fontSize: '16px' }}>📦</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-h)', letterSpacing: '-0.2px' }}>
            StockManager
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="hidden-mobile">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              style={{
                textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '7px 14px',
                borderRadius: '9px',
                fontSize: '13px',
                fontWeight: 500,
                transition: 'all 0.15s ease',
                background: isActive(path) ? 'var(--accent-light)' : 'transparent',
                color: isActive(path) ? 'var(--accent)' : 'var(--text-md)',
                fontFamily: 'var(--font)',
              }}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}

          <Link
            to="/add"
            className="btn btn-primary"
            style={{ textDecoration: 'none', marginLeft: '8px', padding: '8px 16px', fontSize: '13px' }}
          >
            <FiPlus size={15} />
            Tambah Produk
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="btn btn-ghost show-mobile"
          style={{ padding: '8px', borderRadius: '9px', border: '1.5px solid var(--border-md)' }}
        >
          {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          borderTop: '1px solid var(--border)',
          padding: '10px 20px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          background: 'var(--surface)',
        }}>
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 12px',
                borderRadius: '9px',
                fontSize: '14px',
                fontWeight: 500,
                color: isActive(path) ? 'var(--accent)' : 'var(--text-md)',
                background: isActive(path) ? 'var(--accent-light)' : 'transparent',
                fontFamily: 'var(--font)',
              }}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
          <Link
            to="/add"
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary"
            style={{ textDecoration: 'none', justifyContent: 'center', marginTop: '4px' }}
          >
            <FiPlus size={15} />
            Tambah Produk
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 640px) { .hidden-mobile { display: flex !important; } .show-mobile { display: none !important; } }
        @media (max-width: 639px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
      `}</style>
    </nav>
  )
}
