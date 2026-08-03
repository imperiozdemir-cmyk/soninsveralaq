import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';
import { siteSettings } from '../data/siteSettings';

export const DownloadCatalogPage: React.FC = () => {
  const [downloadStarted, setDownloadStarted] = useState(false);

  const handleDownload = () => {
    setDownloadStarted(true);
    // Trigger catalog download or opening PDF in view window
    const link = document.createElement('a');
    link.href = siteSettings.catalogPdfUrl;
    link.download = 'VERALAQ_Premium_Lake_Katalog.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="border-b border-[#D1D1CB] pb-8 space-y-2 text-center max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-widest text-gray-400 block font-semibold">
            Dijital Ürün Kataloğu
          </span>
          <h1 className="text-3xl sm:text-4xl font-light text-[#1A1A1A]">
            VERALAQ Katalog İndir
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
            13 kapak modeli, kapaklar hariç özel aksesuarlar, 20 VERALAQ renk kartelası ve detaylı teknik ölçüleri içeren resmi VERALAQ kataloğu.
          </p>
        </div>

        {/* Download Box */}
        <div className="bg-white p-8 sm:p-12 border border-[#D1D1CB] max-w-2xl mx-auto space-y-8 text-center">
          <div className="w-16 h-16 border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A] mx-auto">
            <BookOpen className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-light text-[#1A1A1A]">
              VERALAQ Ürün Kataloğu (PDF)
            </h2>
            <p className="text-xs text-[#666666] uppercase tracking-wider">
              Format: PDF • Yüksek Çözünürlük • Türkçe & İngilizce Ürün Tanımları
            </p>
          </div>

          {downloadStarted && (
            <div className="p-4 bg-[#F5F5F0] border border-[#D1D1CB] text-xs text-[#1A1A1A] flex items-center justify-center gap-2 font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-[#1A1A1A]" />
              <span>İndirme başlatıldı. Dosyanız indirilenler klasörünüze kaydediliyor.</span>
            </div>
          )}

          <div className="pt-2 space-y-3">
            <button
              onClick={handleDownload}
              className="w-full flex items-center justify-center gap-2 py-4 bg-[#1A1A1A] hover:bg-[#333333] text-white text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer"
            >
              <Download className="w-5 h-5 text-white" />
              <span>Doğrudan PDF Kataloğunu İndir</span>
            </button>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">
              Form doldurma zorunluluğu yoktur. Katalog ücretsiz olarak erişilebilir.
            </p>
          </div>

          <div className="pt-6 border-t border-[#D1D1CB] grid grid-cols-2 gap-4 text-xs text-[#666666] text-left">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
              <span className="uppercase tracking-wider text-[10px]">20 Orijinal Renk Kodlaması</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
              <span className="uppercase tracking-wider text-[10px]">Hassas Ölçü Tabloları</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
