import React from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText, 
  ShoppingBag, 
  CreditCard, 
  Receipt, 
  Compass, 
  Bell, 
  User, 
  LogOut,
  Sun
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export const CustomerLayout: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { profile, signOut } = useAuth()

  const navItems = [
    { label: 'Ringkasan Dashboard', icon: LayoutDashboard, href: '/customer/dashboard' },
    { label: 'Penawaran Saya', icon: FileText, href: '/customer/quotations' },
    { label: 'Pesanan Aktif', icon: ShoppingBag, href: '/customer/orders' },
    { label: 'Tagihan Invoice', icon: Receipt, href: '/customer/invoices' },
    { label: 'Konfirmasi Pembayaran', icon: CreditCard, href: '/customer/payments' },
    { label: 'Progres Instalasi PLTS', icon: Compass, href: '/customer/projects' },
    { label: 'Profil Akun', icon: User, href: '/customer/profile' },
  ]

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
        <div className="p-6 border-b border-slate-800">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow">
              <Sun className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <span className="font-bold text-white text-base">GREEN ENERGY</span>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Customer Portal</p>
            </div>
          </Link>
        </div>

        {/* User Card */}
        <div className="p-4 mx-3 my-4 bg-slate-800/80 rounded-xl border border-slate-700/60">
          <p className="text-xs text-slate-400">Selamat datang,</p>
          <p className="font-bold text-white text-sm truncate">{profile?.full_name || 'Pelanggan Green Energy'}</p>
          <span className="inline-block mt-1 text-[10px] font-semibold bg-primary/20 text-accent px-2 py-0.5 rounded">
            Akun Terverifikasi
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition ${
                  isActive
                    ? 'bg-secondary text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            Keluar Akun
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6">
          <h2 className="text-sm font-bold text-slate-800">Portal Pengguna & Pelacakan Proyek</h2>
          <div className="flex items-center gap-4">
            <Link to="/customer/notifications" className="p-2 text-slate-500 hover:text-primary relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </Link>
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
              {profile?.full_name?.charAt(0) || 'P'}
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
