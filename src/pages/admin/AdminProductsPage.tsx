import React, { useState } from 'react'
import { Plus, Search, Edit2, Trash2, Check, X } from 'lucide-react'
import { formatCurrency } from '@/utils/formatters'

interface ProductRecord {
  id: string
  sku: string
  name: string
  brand: string
  category: string
  price: number
  stock: number
  status: 'active' | 'inactive'
}

const INITIAL_PRODUCTS: ProductRecord[] = [
  { id: '1', sku: 'PANEL-LON-550', name: 'LONGi Solar Hi-MO 5 550Wp Monocrystalline', brand: 'LONGi', category: 'Solar Panel', price: 2450000, stock: 150, status: 'active' },
  { id: '2', sku: 'PANEL-CAN-600', name: 'Canadian Solar HiKu7 600Wp Mono PERC', brand: 'Canadian Solar', category: 'Solar Panel', price: 2850000, stock: 120, status: 'active' },
  { id: '3', sku: 'INV-GRO-5KW', name: 'Growatt MIN 5000TL-X On-Grid Inverter 5kW', brand: 'Growatt', category: 'Solar Inverter', price: 14500000, stock: 40, status: 'active' },
  { id: '4', sku: 'INV-DEY-8KW', name: 'Deye SUN-8K-SG01LP1-EU Hybrid Inverter 8kW', brand: 'Deye', category: 'Solar Inverter', price: 26500000, stock: 25, status: 'active' },
  { id: '5', sku: 'BAT-PYL-US5000', name: 'Pylontech US5000 LiFePO4 Battery 4.8kWh', brand: 'Pylontech', category: 'Energy Storage', price: 22000000, stock: 30, status: 'active' },
]

export const AdminProductsPage: React.FC = () => {
  const [products, setProducts] = useState<ProductRecord[]>(INITIAL_PRODUCTS)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<ProductRecord | null>(null)

  const [formData, setFormData] = useState({
    sku: '',
    name: '',
    brand: '',
    category: 'Solar Panel',
    price: 0,
    stock: 0,
    status: 'active' as 'active' | 'inactive',
  })

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  )

  const handleOpenCreate = () => {
    setEditingProduct(null)
    setFormData({ sku: '', name: '', brand: '', category: 'Solar Panel', price: 0, stock: 0, status: 'active' })
    setShowModal(true)
  }

  const handleOpenEdit = (p: ProductRecord) => {
    setEditingProduct(p)
    setFormData({
      sku: p.sku,
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: p.price,
      stock: p.stock,
      status: p.status,
    })
    setShowModal(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini dari database?')) {
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? { ...p, ...formData } : p)))
    } else {
      const newProduct: ProductRecord = {
        id: String(Date.now()),
        ...formData,
      }
      setProducts([newProduct, ...products])
    }
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Manajemen Produk & Komponen PLTS</h1>
          <p className="text-xs text-slate-500">
            Kelola stok panel surya, inverter, baterai storage, dan harga jual resmi.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-800 transition shadow-sm"
        >
          <Plus className="w-4 h-4" /> Tambah Produk Baru
        </button>
      </div>

      {/* Search & Stats */}
      <div className="bg-white p-4 rounded-xl border border-border shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Cari SKU, nama produk, atau brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 bg-slate-50 border border-border rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <span className="text-xs font-semibold text-muted">Total: {filtered.length} Komponen Terdaftar</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-border font-bold uppercase tracking-wider">
                <th className="p-3.5">SKU</th>
                <th className="p-3.5">Nama Produk</th>
                <th className="p-3.5">Brand</th>
                <th className="p-3.5">Kategori</th>
                <th className="p-3.5">Harga Satuan</th>
                <th className="p-3.5">Stok Fisik</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-slate-700">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3.5 font-mono font-bold text-slate-900">{item.sku}</td>
                  <td className="p-3.5 font-semibold text-slate-900">{item.name}</td>
                  <td className="p-3.5">{item.brand}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-700 font-medium">{item.category}</span>
                  </td>
                  <td className="p-3.5 font-bold text-primary">{formatCurrency(item.price)}</td>
                  <td className="p-3.5 font-semibold">{item.stock} Unit</td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${item.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-3.5 text-right space-x-1">
                    <button
                      onClick={() => handleOpenEdit(item)}
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                      title="Edit Produk"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                      title="Hapus Produk"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD Form */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-border space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <h3 className="font-bold text-slate-900 text-sm">
                {editingProduct ? 'Perbarui Data Produk' : 'Tambah Produk Baru'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-muted hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">SKU / Kode Produk</label>
                <input
                  type="text"
                  required
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  className="w-full p-2 bg-slate-50 border border-border rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Produk</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2 bg-slate-50 border border-border rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Brand / Pabrikan</label>
                  <input
                    type="text"
                    required
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-border rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-border rounded-lg text-xs"
                  >
                    <option value="Solar Panel">Solar Panel</option>
                    <option value="Solar Inverter">Solar Inverter</option>
                    <option value="Energy Storage">Energy Storage</option>
                    <option value="Mounting & Accessories">Mounting & Accessories</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Harga Resmi (Rp)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full p-2 bg-slate-50 border border-border rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Stok Fisik</label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full p-2 bg-slate-50 border border-border rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-border flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-border rounded-lg font-semibold hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary-800"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
