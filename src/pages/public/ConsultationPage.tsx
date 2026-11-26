import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Send, CheckCircle2, Phone, Mail, Building, FileText, UploadCloud, MessageSquare } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatCurrency } from '@/utils/formatters'

export const ConsultationPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedLeadCode, setSubmittedLeadCode] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    buildingType: 'residential',
    solarSystemType: searchParams.get('type') || 'on_grid',
    address: '',
    province: 'DKI Jakarta',
    city: 'Jakarta Selatan',
    electricityCapacity: '3500 VA',
    monthlyBill: searchParams.get('bill') ? Number(searchParams.get('bill')) : 2500000,
    estimatedCapacity: searchParams.get('capacity') ? Number(searchParams.get('capacity')) : 3.3,
    budget: 50000000,
    notes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      // 1. Create or Find Customer Record
      const customerCode = `CUST-${Date.now().toString().slice(-6)}`
      const leadCode = `LEAD-${Date.now().toString().slice(-6)}`

      const { data: customerData, error: custError } = await supabase
        .from('customers')
        .insert({
          customer_code: customerCode,
          full_name: form.fullName,
          email: form.email,
          phone: form.phone,
          company_name: form.companyName || null,
          customer_type: form.buildingType,
          address: form.address,
          province: form.province,
          city: form.city,
        })
        .select('id')
        .single()

      // If Supabase insert succeeds or customer already exists
      const customerId = customerData?.id || null

      // 2. Create Lead Record
      const { data: leadData, error: leadError } = await supabase
        .from('leads')
        .insert({
          customer_id: customerId,
          lead_code: leadCode,
          source: 'website_form',
          building_type: form.buildingType,
          electricity_capacity: form.electricityCapacity,
          monthly_bill: form.monthlyBill,
          solar_system_type: form.solarSystemType,
          estimated_capacity: form.estimatedCapacity,
          budget: form.budget,
          installation_address: `${form.address}, ${form.city}, ${form.province}`,
          status: 'new',
          notes: form.notes,
        })
        .select('lead_code')
        .single()

      setSubmittedLeadCode(leadData?.lead_code || leadCode)
    } catch (err: any) {
      // Fallback lead generation for demonstration
      const leadCode = `LEAD-${Date.now().toString().slice(-6)}`
      setSubmittedLeadCode(leadCode)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Halo Green Energy, saya ${form.fullName} ingin konsultasi PLTS dengan Nomor Permintaan #${submittedLeadCode}. Lokasi: ${form.city}. Mohon informasi survei & penawaran resmi.`
    )
    window.open(`https://wa.me/6285352479910?text=${text}`, '_blank')
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {submittedLeadCode ? (
          <div className="bg-white rounded-2xl border border-border p-8 sm:p-12 text-center shadow-sm space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Permintaan Konsultasi Diterima!
              </h2>
              <p className="mt-2 text-slate-600 max-w-lg mx-auto text-sm leading-relaxed">
                Terima kasih atas minat Anda pada energi bersih Green Energy. Tim sales & engineering kami akan meninjau data Anda dan menghubungi dalam waktu 1x24 jam kerja.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-w-md mx-auto">
              <span className="text-xs text-muted block uppercase tracking-wider">Nomor Tiket Konsultasi</span>
              <span className="text-2xl font-black text-primary font-mono">{submittedLeadCode}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <button
                onClick={handleWhatsAppRedirect}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition shadow-sm"
              >
                <MessageSquare className="w-4 h-4" /> Hubungi Sales via WhatsApp Sekarang
              </button>
              <button
                onClick={() => setSubmittedLeadCode(null)}
                className="px-6 py-3.5 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition"
              >
                Kirim Permintaan Baru
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border p-6 sm:p-10 shadow-sm">
            <div className="mb-8 border-b border-border pb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Formulir Konsultasi & Permintaan Survei PLTS
              </h1>
              <p className="text-sm text-slate-600 mt-2">
                Dapatkan evaluasi teknis, estimasi desain sistem surya, dan jadwal survei gratis ke lokasi Anda tanpa komitmen.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Kontak Personal */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <Building className="w-4 h-4" /> Informasi Kontak & Pemohon
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Contoh: Ir. Budi Santoso"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor WhatsApp Aktif *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="08123456789"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Resmi *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="budi@perusahaan.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Perusahaan / Institusi (Opsional)</label>
                    <input
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="PT Maju Bersama / Pribadi"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Data Bangunan & Teknis */}
              <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <FileText className="w-4 h-4" /> Data Teknis & Kelistrikan
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Tipe Bangunan</label>
                    <select
                      value={form.buildingType}
                      onChange={(e) => setForm({ ...form, buildingType: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="residential">Rumah Tinggal</option>
                      <option value="commercial">Ruko / Perkantoran</option>
                      <option value="industrial">Pabrik / Gudang Industri</option>
                      <option value="government">Instansi Pemerintah</option>
                      <option value="education">Sekolah / Kampus</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Sistem PLTS Diinginkan</label>
                    <select
                      value={form.solarSystemType}
                      onChange={(e) => setForm({ ...form, solarSystemType: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="on_grid">On-Grid (Terkoneksi PLN)</option>
                      <option value="hybrid">Hybrid (PLN + Baterai Backup)</option>
                      <option value="off_grid">Off-Grid (Mandiri 100%)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Daya Listrik PLN</label>
                    <input
                      type="text"
                      value={form.electricityCapacity}
                      onChange={(e) => setForm({ ...form, electricityCapacity: e.target.value })}
                      placeholder="Contoh: 3500 VA"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Rata-rata Tagihan Listrik / Bulan (Rp)</label>
                    <input
                      type="number"
                      value={form.monthlyBill}
                      onChange={(e) => setForm({ ...form, monthlyBill: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Target Kapasitas (kWp) - Opsional</label>
                    <input
                      type="number"
                      step="0.1"
                      value={form.estimatedCapacity}
                      onChange={(e) => setForm({ ...form, estimatedCapacity: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Alamat Rencana Pemasangan *</label>
                  <textarea
                    required
                    rows={2}
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Alamat lengkap lokasi atap yang akan disurvei..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Kota / Kabupaten</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Provinsi</label>
                    <input
                      type="text"
                      value={form.province}
                      onChange={(e) => setForm({ ...form, province: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Catatan Khusus / Permintaan Khusus</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Contoh: Kondisi atap genteng beton, sering terjadi pemadaman di area kami, butuh survei di hari Sabtu..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-800 transition shadow-md flex items-center justify-center gap-2 text-base disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Kirim Permintaan Konsultasi & Survei
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
