import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight, Download, ShieldCheck } from 'lucide-react';
import { VeralaqLogo } from './VeralaqLogo';
import { siteSettings } from '../data/siteSettings';
import { colorDisclaimerText } from '../data/colors';
import { veralaqFeatures } from '../data/features';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F5F5F0] border-t border-[#D1D1CB] text-[#1A1A1A]">
      {/* 6 Feature Callouts Strip */}
      <div className="w-full bg-[#EBEBE6] border-b border-[#D1D1CB] py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {veralaqFeatures.map((feature, idx) => (
            <div key={feature.id} className="flex items-center space-x-2.5">
              <span className="text-[11px] font-mono font-bold text-[#1A1A1A]">0{idx + 1}</span>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#1A1A1A] line-clamp-1">
                  {feature.shortDesc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-[#D1D1CB]">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="inline-block p-1.5 rounded bg-[#000000]" style={{ backgroundColor: '#000000' }}>
              <VeralaqLogo size="lg" showSubtext={true} />
            </div>
            <p className="text-xs leading-relaxed text-[#666666] pt-1">
              VERALAQ Premium Lake; mat yüzey dokusu, güçlü boya tutunması ve yüksek yüzey dayanımı ile standart lake kapaklardan ayrılır.
            </p>
            <div className="pt-1 flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[#1A1A1A]">
              <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
              <span>Türkiye’de İlk: Lakenin Ötesi Yüzey Teknolojisi</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-[#1A1A1A] tracking-widest uppercase border-b border-[#D1D1CB] pb-2">
              Hızlı Erişim
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/modeller" className="hover:text-gray-500 flex items-center gap-1.5 transition-colors">
                  <ArrowRight className="w-3 h-3 text-[#1A1A1A]" />
                  <span>Kapak Modelleri</span>
                </Link>
              </li>
              <li>
                <Link to="/renkler" className="hover:text-gray-500 flex items-center gap-1.5 transition-colors">
                  <ArrowRight className="w-3 h-3 text-[#1A1A1A]" />
                  <span>20 Renk Koleksiyonu</span>
                </Link>
              </li>
              <li>
                <Link to="/ozellikler" className="hover:text-gray-500 flex items-center gap-1.5 transition-colors">
                  <ArrowRight className="w-3 h-3 text-[#1A1A1A]" />
                  <span>VERALAQ Özellikleri</span>
                </Link>
              </li>
              <li>
                <Link to="/uretim-teknolojisi" className="hover:text-gray-500 flex items-center gap-1.5 transition-colors">
                  <ArrowRight className="w-3 h-3 text-[#1A1A1A]" />
                  <span>Üretim Gücü</span>
                </Link>
              </li>
              <li>
                <Link to="/galeri" className="hover:text-gray-500 flex items-center gap-1.5 transition-colors">
                  <ArrowRight className="w-3 h-3 text-[#1A1A1A]" />
                  <span>Uygulama Galerisi</span>
                </Link>
              </li>
              <li>
                <Link to="/katalog-indir" className="hover:text-gray-500 flex items-center gap-1.5 transition-colors font-semibold text-[#1A1A1A]">
                  <Download className="w-3 h-3 text-[#1A1A1A]" />
                  <span>Katalog İndir (PDF)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified Facility */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-[#1A1A1A] tracking-widest uppercase border-b border-[#D1D1CB] pb-2">
              Üretim Tesisi
            </h4>
            <div className="space-y-1 text-xs">
              <span className="font-semibold text-[#1A1A1A] block">VERALAQ ÜRETİM MERKEZİ</span>
              <p className="text-[#666666] leading-snug">{siteSettings.addressSummary}</p>
              <p className="text-[11px] text-[#666666] pt-1 font-mono">4.000 m² Kapalı Alan</p>
            </div>
          </div>

          {/* Col 4: Direct Contact & Working Hours */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-[#1A1A1A] tracking-widest uppercase border-b border-[#D1D1CB] pb-2">
              İletişim & Danışma
            </h4>
            <div className="space-y-2.5 text-xs">
              <a href={`tel:${siteSettings.phone}`} className="flex items-center gap-2 text-[#1A1A1A] font-semibold hover:text-gray-500 transition-colors">
                <Phone className="w-4 h-4 text-[#1A1A1A]" />
                <span>{siteSettings.formattedPhone}</span>
              </a>
              <a href={`mailto:${siteSettings.email}`} className="flex items-center gap-2 hover:text-gray-500 transition-colors text-[#555555]">
                <Mail className="w-4 h-4 text-[#1A1A1A]" />
                <span>{siteSettings.email}</span>
              </a>
              <div className="flex items-start gap-2 pt-1 text-[#666666]">
                <MapPin className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                <span>Mutfak ve mobilya imalatçılarına özel toptan kapak üretimi.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Notice Box */}
        <div className="my-6 p-3 bg-white border border-[#D1D1CB] text-[11px] text-[#666666] leading-relaxed text-center max-w-4xl mx-auto">
          * {colorDisclaimerText}
        </div>

        {/* Bottom Rights Bar */}
        <div className="pt-2 flex flex-col md:flex-row items-center justify-between text-[11px] uppercase tracking-wider text-[#777777] gap-3">
          <div>
            © {new Date().getFullYear()} <strong className="text-[#1A1A1A]">VERALAQ Premium Lake</strong>. Tüm Hakları Saklıdır.
          </div>
          <div className="font-semibold text-[#1A1A1A]">
            {siteSettings.parentBrand}
          </div>
        </div>
      </div>
    </footer>
  );
};
