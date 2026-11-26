import React from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Layers, 
  Box, 
  Package, 
  Users, 
  UserCheck, 
  Calendar, 
  FileText, 
  ShoppingBag, 
  Receipt, 
  CreditCard, 
  FolderKanban, 
  Wrench, 
  Newspaper, 
  Image, 
  MessageSquareQuote, 
  Settings, 
  BarChart3, 
  LogOut,
  Sun,
  ShieldAlert
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export const AdminLayout: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { profile, signOut } = useAuth()

  const navSections = [
    {
      title: 'Utama',
      items: [
        { label: 'Dashboard Analitik', icon: LayoutDashboard, href: '/admin/dashboard' },
        { label: 'Laporan & Ekspor', icon: BarChart3, href: '/admin/reports' },
      ],
    },
    {
      title: 'Katalog & Produk',
      items: [
        { label: 'Kategori Produk', icon: Layers, href: '/admin/categories' },
        { label: 'Daftar Produk', icon: Box, href: '/admin/products' },
        { label: 'Paket Siap Pasang', icon: Package, href: '/admin/packages' },
      ],
    },
    {
      title: 'Sales & CRM',
      items: [
        { label: 'Data Pelanggan', icon: Users, href: '/admin/customers' },
        { label: 'Leads & Prospek', icon: UserCheck, href: '/admin/leads' },
        { label: 'Jadwal Survei Lokasi', icon: Calendar, href: '/admin/surveys' },
        { label: 'Surat Penawaran (Quotation)', icon: FileText, href: '/admin/quotations' },
      ],
    },
    {
      title: 'Transaksi & Proyek',
      items: [
        { label: 'Pesanan (Orders)', icon: ShoppingBag, href: '/admin/orders' },
        { label: 'Tagihan (Invoices)', icon: Receipt, href: '/admin/invoices' },
        { label: 'Verifikasi Pembayaran', icon: CreditCard, href: '/admin/payments' },
        { label: 'Proyek Instalasi', icon: FolderKanban, href: '/admin/projects' },
        { label: 'Teknisi Lapangan', icon: Wrench, href: '/admin/technicians' },
      ],
    },
    {
      title: 'Konten & Konfigurasi',
      items: [
        { label: 'Artikel & Edukasi', icon: Newspaper, href: '/admin/articles' },
        { label: 'Banner Promosi', icon: Image, href: '/admin/banners' },
        { label: 'Testimoni Klien', icon: MessageSquareQuote, href: '/admin/testimonials' },
        { label: 'Pengaturan Sistem', icon: Settings, href: '/admin/settings' },
      ],
    },
  ]

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
        <div className="p-5 border-b border-slate-800">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow">
              <Sun className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <span className="font-extrabold text-white text-base tracking-tight">GREEN ENERGY</span>
              <p className="text-[10px] text-accent font-semibold tracking-wider uppercase">Management Suite</p>
            </div>
          </Link>
        </div>

        {/* User Role Card */}
        <div className="px-4 py-3 mx-3 my-3 bg-slate-800/80 rounded-xl border border-slate-700/60 flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">{profile?.full_name || 'Admin Officer'}</p>
            <span className="text-[10px] font-semibold text-secondary uppercase">
              Role: {profile?.role || 'admin'}
            </span>
          </div>
          <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 px-3 space-y-4 overflow-y-auto custom-scrollbar py-2">
          {navSections.map((sec, idx) => (
            <div key={idx} className="space-y-1">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {sec.title}
              </p>
              {sec.items.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                      isActive
                        ? 'bg-secondary text-white font-bold shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            Keluar Sistem
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted">Admin Console</span>
            <span className="text-muted">/</span>
            <span className="text-xs font-bold text-slate-900">{location.pathname.replace('/admin/', '').toUpperCase()}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              Live DB: PostgreSQL Supabase
            </span>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
