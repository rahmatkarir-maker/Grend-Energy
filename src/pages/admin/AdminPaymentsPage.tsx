import React, { useState } from 'react'
import { CheckCircle2, XCircle, Search, Eye, Download, ShieldCheck } from 'lucide-react'
import { formatCurrency, formatDateTime } from '@/utils/formatters'

interface PaymentRecord {
  id: string
  payment_number: string
  order_number: string
  customer_name: string
  payment_type: 'dp' | 'installment' | 'final_payment'
  payment_method: string
  amount: number
  payment_date: string
  proof_url: string
  status: 'pending' | 'verified' | 'rejected'
}

const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-1',
    payment_number: 'PAY-202602-1001',
    order_number: 'ORD-202602-1001',
    customer_name: 'Bambang Trihatmojo',
    payment_type: 'dp',
    payment_method: 'Transfer Bank Mandiri',
    amount: 49000000,
    payment_date: '2026-02-21T11:20:00Z',
    proof_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    status: 'verified',
  },
  {
    id: 'pay-2',
    payment_number: 'PAY-202602-1002',
    order_number: 'ORD-202602-1002',
    customer_name: 'PT Cipta Mandiri Logistik',
    payment_type: 'dp',
    payment_method: 'BCA Virtual Account',
    amount: 137500000,
    payment_date: '2026-02-24T16:40:00Z',
    proof_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    status: 'pending',
  },
]

export const AdminPaymentsPage: React.FC = () => {
  const [payments, setPayments] = useState<PaymentRecord[]>(INITIAL_PAYMENTS)
  const [search, setSearch] = useState('')

  const handleVerify = (id: string, status: 'verified' | 'rejected') => {
    setPayments(payments.map((p) => (p.id === id ? { ...p, status } : p)))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Verifikasi Pembayaran Masuk</h1>
          <p className="text-xs text-slate-500">
            Periksa slip bukti transfer bank atau mutasi rekening untuk persetujuan eksekusi proyek instalasi PLTS.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-border font-bold uppercase tracking-wider">
                <th className="p-3.5">No. Transaksi</th>
                <th className="p-3.5">No. Pesanan</th>
                <th className="p-3.5">Nama Pelanggan</th>
                <th className="p-3.5">Tipe Pembayaran</th>
                <th className="p-3.5">Nominal Transfer</th>
                <th className="p-3.5">Waktu Submit</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Tindakan Otorisasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-slate-700">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3.5 font-mono font-bold text-slate-900">{p.payment_number}</td>
                  <td className="p-3.5 font-mono text-muted">{p.order_number}</td>
                  <td className="p-3.5 font-semibold text-slate-900">{p.customer_name}</td>
                  <td className="p-3.5 uppercase font-medium">{p.payment_type}</td>
                  <td className="p-3.5 font-black text-primary">{formatCurrency(p.amount)}</td>
                  <td className="p-3.5 text-muted">{formatDateTime(p.payment_date)}</td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.status === 'verified'
                          ? 'bg-emerald-100 text-emerald-800'
                          : p.status === 'pending'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {p.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-3.5 text-right space-x-1">
                    {p.status === 'pending' ? (
                      <>
                        <button
                          onClick={() => handleVerify(p.id, 'verified')}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-[11px]"
                        >
                          Verifikasi
                        </button>
                        <button
                          onClick={() => handleVerify(p.id, 'rejected')}
                          className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded font-bold text-[11px]"
                        >
                          Tolak
                        </button>
                      </>
                    ) : (
                      <span className="text-[11px] text-muted italic">Selesai Diverifikasi</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
