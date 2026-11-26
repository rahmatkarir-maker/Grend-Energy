import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sun, Phone, Menu, X, ArrowRight, ShieldCheck, User } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export const PublicNavbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false)
  const location = useLocation()
  const { user, isStaff, isCustomer } = useAuth()

  const navLinks = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang Kami', href: '/tentang-kami' },
    { label: 'Produk', href: '/produk' },
    { label: 'Paket PLTS', href: '/paket-plts' },
    { label: 'Kalkulator PLTS', href: '/kalkulator' },
    { label: 'Artikel & Berita', href: '/artikel' },
    { label: 'Kontak', href: '/kontak' },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border transition-all">
      {/* Top Banner Contact */}
      <div className="bg-primary text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-accent" /> Konsultasi Resmi: +62 853-5247-9910
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" /> Garansi Kinerja Panel 25 Tahun
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/konsultasi" className="hover:text-accent font-medium transition">
              Jadwalkan Survei Lokasi Gratis
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-md group-hover:scale-105 transition">
              <Sun className="w-6 h-6 animate-pulse text-amber-300" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-primary flex items-center gap-1">
                GREEN<span className="text-secondary font-extrabold">ENERGY</span>
              </span>
              <p className="text-[10px] tracking-wider uppercase text-muted font-semibold">
                Clean Energy for Better Future
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'text-primary bg-primary/10 font-semibold'
                    : 'text-text hover:text-primary hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  to={isStaff ? '/admin/dashboard' : '/customer/dashboard'}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition"
                >
                  <User className="w-4 h-4" />
                  {isStaff ? 'Admin Panel' : 'Customer Portal'}
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-primary transition"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-slate-600 border border-border rounded-lg hover:bg-slate-50 transition"
                >
                  Daftar
                </Link>
              </div>
            )}
            <Link
              to="/konsultasi"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold rounded-lg shadow-sm hover:opacity-95 hover:shadow transition transform active:scale-95"
            >
              Konsultasi Gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-primary focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-border px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive(link.href) ? 'text-primary bg-primary/10 font-bold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-border flex flex-col gap-2">
            {user ? (
              <Link
                to={isStaff ? '/admin/dashboard' : '/customer/dashboard'}
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 text-sm font-semibold text-primary bg-primary/10 rounded-lg"
              >
                {isStaff ? 'Buka Admin Dashboard' : 'Buka Portal Pelanggan'}
              </Link>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-center py-2 text-sm font-semibold border border-border rounded-lg text-slate-700"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="text-center py-2 text-sm font-semibold border border-border rounded-lg text-slate-700"
                >
                  Daftar
                </Link>
              </div>
            )}
            <Link
              to="/konsultasi"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2.5 bg-primary text-white text-sm font-semibold rounded-lg shadow"
            >
              Konsultasi & Survei Gratis
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
