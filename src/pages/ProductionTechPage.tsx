import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, Cpu, Layers, Clock, ArrowRight, Download, ShieldCheck } from 'lucide-react';
import { siteSettings } from '../data/siteSettings';

export const ProductionTechPage: React.FC = () => {
  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="border-b border-[#D1D1CB] pb-8 space-y-2 text-center max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-widest text-gray-500 block font-semibold">
            Tesis & Otomasyon
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] uppercase tracking-wide">
            Üretim Teknolojisi & Kapasite
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
            VERALAQ Premium Lake kapakların üretiminde kullanılan yüksek kapasiteli endüstriyel otomasyon ve teknik altyapı.
          </p>
        </div>

        {/* Verified Technical Facts Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 border border-[#D1D1CB] space-y-4">
            <div className="w-12 h-12 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
              <Factory className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">01 / TESİS</span>
            <h3 className="text-xl font-bold text-[#1A1A1A]">4.000 m² Kapalı Üretim Alanı</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Modern endüstriyel tesislerimizde ham MDF kabulünden paketlemeye kadar tüm süreçler entegre üretim alanımızda gerçekleştirilmektedir.
            </p>
          </div>

          <div className="bg-white p-8 border border-[#D1D1CB] space-y-4">
            <div className="w-12 h-12 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">02 / ROBOTİK</span>
            <h3 className="text-xl font-bold text-[#1A1A1A]">5 Eksenli Otomatik Boya Robotu</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Kapak yüzeylerinde ve CNC profil derinliklerinde milimetrik mikro kalınlık homojenliği sağlayan 5 eksenli otomatik robotik uygulama.
            </p>
          </div>

          <div className="bg-white p-8 border border-[#D1D1CB] space-y-4">
            <div className="w-12 h-12 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">03 / ZIMPARA</span>
            <h3 className="text-xl font-bold text-[#1A1A1A]">Tam Otomatik Boya ve Zımpara Sistemleri</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Katmanlar arası tam otomatik zımparalama ile pürüzsüz mat yüzey dokusu ve yüksek tutunma mukavemeti elde edilir.
            </p>
          </div>

          <div className="bg-white p-8 border border-[#D1D1CB] space-y-4">
            <div className="w-12 h-12 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">04 / KAPASİTE</span>
            <h3 className="text-xl font-bold text-[#1A1A1A]">12.000 m²/ay Lake Üretim Kapasitesi</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Büyük ölçekli konut projeleri, toplu mutfak ve mobilya imalatçılarına kesintisiz yüksek hacimli tedarik gücü.
            </p>
          </div>

          <div className="bg-white p-8 border border-[#D1D1CB] space-y-4 lg:col-span-2">
            <div className="w-12 h-12 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">05 / TESLİMAT</span>
            <h3 className="text-xl font-bold text-[#1A1A1A]">20 İş Günü Sipariş ve Teslim Süresi</h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Sipariş onayından paketli sevkiyata kadar tüm siparişleriniz hassas takvimlendirme ile tam 20 iş günü içerisinde teslimata hazır hale getirilir.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-8 bg-white border border-[#D1D1CB] text-center space-y-4 max-w-3xl mx-auto">
          <h3 className="text-xl font-bold text-[#1A1A1A] uppercase tracking-wide">
            Kataloğumuzu İnceleyin
          </h3>
          <p className="text-xs text-[#666666]">
            Tüm kapak modelleri, varyasyonlar ve 20 özel renk seçeneği dijital kataloğumuzda mevcuttur.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link
              to="/katalog-indir"
              className="border border-[#1A1A1A] bg-[#1A1A1A] text-white px-6 py-3.5 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#333333] transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Katalog İndir (PDF)</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
