import React, { useState } from 'react'
import { Upload, CheckCircle2, Receipt, ArrowRight } from 'lucide-react'
import { formatCurrency, formatDate } from '@/utils/formatters'

export const CustomerPaymentsPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)
  const [bank, setBank] = useState('BCA')
  const [amount, setAmount] = useState(49000000)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Konfirmasi Pembayaran Tagihan</h1>
        <p className="text-xs text-slate-500">
          Kirimkan bukti transfer bank pembayaran uang muka (DP) atau pelunasan tagihan invoice instalasi PLTS.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Upload */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-border p-6 shadow-sm">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Bukti Pembayaran Terkirim!</h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Terima kasih. Tim Finance Green Energy sedang memverifikasi transaksi Anda. Status akan diperbarui dalam 1-2 jam kerja.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200"
              >
                Kirim Bukti Pembayaran Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nomor Pesanan / Invoice</label>
                <input
                  type="text"
                  readOnly
                  value="ORD-202602-1001 (INV-202602-1001-P2)"
                  className="w-full p-2.5 bg-slate-100 border border-border rounded-lg text-xs font-mono font-bold text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bank Tujuan Transfer</label>
                <select
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-border rounded-lg text-xs font-medium text-slate-800"
                >
                  <option value="BCA">Bank BCA - 8899 0012 34 (PT Green Energy Indonesia)</option>
                  <option value="Mandiri">Bank Mandiri - 122 00 9988 7766 (PT Green Energy Indonesia)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nominal yang Ditransfer (Rp)</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-border rounded-lg text-xs font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Unggah Foto / Screenshot Bukti Transfer</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 transition cursor-pointer">
                  <Upload className="w-8 h-8 text-muted mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-700">Klik untuk memilih file bukti transfer</p>
                  <p className="text-[11px] text-muted mt-1">Format JPG, PNG, atau PDF (Maks. 5MB)</p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-secondary text-white font-bold rounded-xl hover:bg-emerald-600 transition shadow-sm text-xs flex items-center justify-center gap-2"
              >
                Kirim Bukti Pembayaran ke Finance <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Bank Account Info Card */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-accent uppercase tracking-wider flex items-center gap-2">
            <Receipt className="w-4 h-4" /> Rekening Resmi Pembayaran
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Harap hanya melakukan transfer ke rekening giro resmi atas nama perusahaan PT Green Energy Indonesia berikut:
          </p>

          <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 space-y-1">
            <span className="text-[11px] text-slate-400 block font-semibold">BANK CENTRAL ASIA (BCA)</span>
            <span className="text-lg font-black font-mono text-white block">8899 0012 34</span>
            <span className="text-xs text-slate-300">A/N PT GREEN ENERGY INDONESIA</span>
          </div>

          <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 space-y-1">
            <span className="text-[11px] text-slate-400 block font-semibold">BANK MANDIRI</span>
            <span className="text-lg font-black font-mono text-white block">122 00 9988 7766</span>
            <span className="text-xs text-slate-300">A/N PT GREEN ENERGY INDONESIA</span>
          </div>
        </div>
      </div>
    </div>
  )
}
