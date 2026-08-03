import React from 'react';
import { Store, PhoneCall, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteSettings } from '../data/siteSettings';

export const DealersPage: React.FC = () => {
  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-center">
        {/* Header */}
        <div className="border-b border-[#D1D1CB] pb-8 space-y-3">
          <span className="text-[11px] uppercase tracking-widest text-gray-500 block font-semibold">
            Satış Ağımız
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] uppercase tracking-wide">
            Yetkili Bayiler
          </h1>
        </div>

        {/* Clean Corporate Empty State */}
        <div className="bg-white border border-[#D1D1CB] p-12 sm:p-16 space-y-6 shadow-xs">
          <div className="w-16 h-16 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center mx-auto text-[#1A1A1A]">
            <Store className="w-8 h-8" />
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] tracking-wide">
            VERALAQ yetkili satış noktaları yakında yayınlanacaktır.
          </h2>

          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed max-w-xl mx-auto">
            Türkiye genelindeki kurumsal bayi ağımızın yapılandırması devam etmektedir. Mutfak ve mobilya imalatçılarına özel toptan kapak siparişleriniz ve doğrudan fabrika tedarik süreçleri için merkezimizle iletişime geçebilirsiniz.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${siteSettings.phone}`}
              className="bg-[#1A1A1A] text-white px-6 py-3.5 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#333333] transition-colors inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Fabrika İletişim: {siteSettings.formattedPhone}</span>
            </a>

            <Link
              to="/katalog-indir"
              className="border border-[#1A1A1A] bg-white text-[#1A1A1A] px-6 py-3.5 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#1A1A1A] hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Katalog İndir (PDF)</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
