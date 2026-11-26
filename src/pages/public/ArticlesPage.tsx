import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, User, ArrowRight } from 'lucide-react'
import { formatDate } from '@/utils/formatters'

export const ArticlesPage: React.FC = () => {
  const articles = [
    {
      id: '1',
      title: 'Panduan Lengkap Memilih Sistem PLTS untuk Rumah Tangga di Indonesia',
      slug: 'panduan-lengkap-memilih-sistem-plts-rumah-tangga',
      excerpt: 'Pelajari perbedaan sistem On-Grid, Off-Grid, dan Hybrid agar Anda dapat memilih sistem solar yang paling efisien dan hemat biaya.',
      thumbnail: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
      category: 'Panduan & Edukasi',
      date: '2026-02-25',
    },
    {
      id: '2',
      title: 'Memahami Regulasi PLTS Atap Terbaru: Beban Biaya Kapasitas dan Penghematan PLN',
      slug: 'memahami-regulasi-plts-atap-terbaru',
      excerpt: 'Informasi menyeluruh terkait kebijakan Kementerian ESDM mengenai kuota pemasangan PLTS atap dan skema net-metering terupdate.',
      thumbnail: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=800&q=80',
      category: 'Teknologi & Regulasi',
      date: '2026-02-20',
    },
  ]

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Edukasi & Berita Tenaga Surya</h1>
          <p className="text-slate-600 text-sm mt-2">
            Wawasan teknis, analisis kebijakan energi terbarukan, dan panduan praktis pemeliharaan modul solar cell.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((art) => (
            <div key={art.id} className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <img src={art.thumbnail} alt={art.title} className="w-full aspect-video object-cover" />
                <div className="p-6 space-y-3">
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">{art.category}</span>
                  <h3 className="font-bold text-slate-900 text-base leading-snug hover:text-primary transition cursor-pointer">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{art.excerpt}</p>
                </div>
              </div>

              <div className="p-6 pt-0 flex justify-between items-center text-xs text-muted border-t border-slate-100 mt-4">
                <span>{formatDate(art.date)}</span>
                <span className="font-semibold text-primary hover:text-secondary flex items-center gap-1 cursor-pointer">
                  Baca Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
