import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Factory, ArrowRight, CheckCircle2 } from 'lucide-react';
import { VeralaqLogo } from '../components/VeralaqLogo';
import { siteSettings } from '../data/siteSettings';
import { veralaqFeatures } from '../data/features';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="border-b border-[#D1D1CB] pb-8 space-y-2 text-center max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-widest text-gray-500 block font-semibold">
            Bir HEDEF KAPAK Markasıdır
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] uppercase tracking-wide">
            Hakkımızda & Kurumsal
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
            VERALAQ, LAKENİN ÖTESİ. Mat yüzey dokusu, güçlü boya tutunması ve yüksek yüzey dayanımı ile standart lake kapakların ötesinde bir kalite sunuyoruz.
          </p>
        </div>

        {/* Brand Content Box */}
        <div className="bg-white p-8 sm:p-12 border border-[#D1D1CB] space-y-8 max-w-4xl mx-auto shadow-xs">
          <div className="flex justify-center pb-6 border-b border-[#D1D1CB]">
            <div className="inline-block p-2 rounded bg-[#000000]" style={{ backgroundColor: '#000000' }}>
              <VeralaqLogo size="xl" showSubtext={true} />
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#555555] leading-relaxed">
            <h2 className="text-xl font-bold text-[#1A1A1A] tracking-wide uppercase">
              VERALAQ Premium Lake Hakkında
            </h2>
            <p>
              <strong className="text-[#1A1A1A]">VERALAQ Premium Lake</strong>; mat yüzey dokusu, güçlü boya tutunması, yüksek yüzey dayanımı ve 20 özel renk seçeneğiyle standart lake kapaklardan ayrılır. Darbe, kimyasal, nem, ısı ve UV etkilerine karşı geliştirilmiş yapısı sayesinde mobilya ve mutfak kapaklarına yalnızca estetik değil, uzun ömürlü bir yüzey gücü kazandırır.
            </p>
            <p>
              Tüm kapaklarımız yüksek yoğunluklu MDF levhalar üzerine tek parça CNC işleme teknolojisi ile üretilmekte olup sonradan yapıştırma çıta veya lambri birleşimi içermez. 4.000 m² kapalı üretim alanımız ve 12.000 m²/ay üretim kapasitemizle mobilya imalatçılarına zamanında teslimat garantisi sunuyoruz.
            </p>
          </div>

          {/* 6 Core Features List */}
          <div className="pt-4 border-t border-[#D1D1CB] space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">
              VERALAQ Üstün Yüzey Teknolojisi Özellikleri:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {veralaqFeatures.map((f, i) => (
                <div key={f.id} className="p-4 bg-[#F5F5F0] border border-[#D1D1CB] space-y-1">
                  <span className="text-[10px] font-mono font-bold text-[#1A1A1A]">0{i + 1}</span>
                  <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">{f.title}</h4>
                  <p className="text-[11px] text-[#666666] leading-snug">{f.fullDesc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Production Strengths */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#D1D1CB]">
            <div className="p-4 bg-[#F5F5F0] border border-[#D1D1CB] space-y-2 text-center">
              <Award className="w-6 h-6 text-[#1A1A1A] mx-auto" />
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-widest">Mat Yüzey Dayanımı</h4>
              <p className="text-[10px] text-gray-500">Pürüzsüz mat görünüm ve yüksek darbe direnci.</p>
            </div>
            <div className="p-4 bg-[#F5F5F0] border border-[#D1D1CB] space-y-2 text-center">
              <Factory className="w-6 h-6 text-[#1A1A1A] mx-auto" />
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-widest">4.000 m² Üretim Alanı</h4>
              <p className="text-[10px] text-gray-500">5 eksenli robotik boya hatları ve CNC otomasyonu.</p>
            </div>
            <div className="p-4 bg-[#F5F5F0] border border-[#D1D1CB] space-y-2 text-center">
              <ShieldCheck className="w-6 h-6 text-[#1A1A1A] mx-auto" />
              <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-widest">Toptan Üretim Gücü</h4>
              <p className="text-[10px] text-gray-500">Aylık 12.000 m² kapak üretim kapasitesi ve 20 iş günü teslim.</p>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link
              to="/modeller"
              className="border border-[#1A1A1A] bg-[#1A1A1A] text-white px-6 py-3.5 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#333333] transition-colors inline-flex items-center gap-2"
            >
              <span>Kapak Modellerimizi İnceleyin</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
