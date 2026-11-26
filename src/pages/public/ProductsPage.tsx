import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, ShieldCheck, Zap, ArrowRight } from 'lucide-react'
import { formatCurrency } from '@/utils/formatters'

interface ProductItem {
  id: string
  name: string
  slug: string
  brand: string
  category: string
  capacity: number
  capacity_unit: string
  price: number
  discount_price: number | null
  warranty_period: string
  image_url: string
  stock: number
}

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: '1',
    name: 'LONGi Solar Hi-MO 5 550Wp Monocrystalline',
    slug: 'longi-solar-hi-mo-5-550wp',
    brand: 'LONGi',
    category: 'solar-panel',
    capacity: 550,
    capacity_unit: 'Wp',
    price: 2450000,
    discount_price: 2300000,
    warranty_period: '25 Tahun Garansi Performa',
    image_url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb325?auto=format&fit=crop&w=600&q=80',
    stock: 150,
  },
  {
    id: '2',
    name: 'Canadian Solar HiKu7 600Wp Mono PERC',
    slug: 'canadian-solar-hiku7-600wp',
    brand: 'Canadian Solar',
    category: 'solar-panel',
    capacity: 600,
    capacity_unit: 'Wp',
    price: 2850000,
    discount_price: 2700000,
    warranty_period: '25 Tahun Garansi Performa',
    image_url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    stock: 120,
  },
  {
    id: '3',
    name: 'Growatt MIN 5000TL-X On-Grid Inverter 5kW',
    slug: 'growatt-min-5000tl-x-5kw',
    brand: 'Growatt',
    category: 'solar-inverter',
    capacity: 5000,
    capacity_unit: 'W',
    price: 14500000,
    discount_price: 13800000,
    warranty_period: '10 Tahun Garansi Pabrik',
    image_url: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=600&q=80',
    stock: 40,
  },
  {
    id: '4',
    name: 'Deye SUN-8K-SG01LP1-EU Hybrid Inverter 8kW',
    slug: 'deye-sun-8k-hybrid-8kw',
    brand: 'Deye',
    category: 'solar-inverter',
    capacity: 8000,
    capacity_unit: 'W',
    price: 26500000,
    discount_price: null,
    warranty_period: '5 Tahun Garansi Pabrik',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    stock: 25,
  },
  {
    id: '5',
    name: 'Pylontech US5000 LiFePO4 Battery 4.8kWh 48V',
    slug: 'pylontech-us5000-48kwh',
    brand: 'Pylontech',
    category: 'energy-storage-battery',
    capacity: 4800,
    capacity_unit: 'Wh',
    price: 22000000,
    discount_price: 21000000,
    warranty_period: '10 Tahun Garansi',
    image_url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80',
    stock: 30,
  },
]

export const ProductsPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredProducts = INITIAL_PRODUCTS.filter((p) => {
    const matchCategory = selectedCategory === 'all' || p.category === selectedCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Katalog Produk Tenaga Surya</h1>
          <p className="text-slate-600 text-sm mt-1">
            Modul panel surya Tier-1, inverter bergaransi resmi, dan sistem penyimpanan baterai lithium berstandar industri.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-xl border border-border shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Cari produk atau merek..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {[
              { id: 'all', label: 'Semua Kategori' },
              { id: 'solar-panel', label: 'Panel Surya' },
              { id: 'solar-inverter', label: 'Inverter' },
              { id: 'energy-storage-battery', label: 'Baterai & Storage' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div key={p.id} className="bg-white rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="relative aspect-video bg-slate-100 overflow-hidden">
                  <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-sm">
                    {p.brand}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <span className="text-[11px] text-muted font-medium flex items-center gap-1">
                    <Zap className="w-3 h-3 text-secondary" /> {p.capacity} {p.capacity_unit}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm line-clamp-2 hover:text-primary cursor-pointer">
                    {p.name}
                  </h3>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-secondary" /> {p.warranty_period}
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0 border-t border-slate-100 mt-2">
                <div className="pt-2">
                  {p.discount_price ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-extrabold text-primary">{formatCurrency(p.discount_price)}</span>
                      <span className="text-xs text-muted line-through">{formatCurrency(p.price)}</span>
                    </div>
                  ) : (
                    <span className="text-base font-extrabold text-slate-900">{formatCurrency(p.price)}</span>
                  )}
                </div>

                <Link
                  to={`/konsultasi?product=${p.slug}`}
                  className="mt-3 w-full py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg hover:bg-primary hover:text-white transition flex items-center justify-center gap-1.5"
                >
                  Minta Penawaran <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
