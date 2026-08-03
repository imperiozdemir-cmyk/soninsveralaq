import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { veralaqColors, colorDisclaimerText } from '../data/colors';
import { veralaqProducts } from '../data/products';
import { DoorRenderer } from '../components/DoorRenderer';

export const ColorCollectionPage: React.FC = () => {
  const [activeColor, setActiveColor] = useState(veralaqColors[0]);
  const [selectedSampleModel, setSelectedSampleModel] = useState(veralaqProducts[0]);

  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="border-b border-[#D1D1CB] pb-8 space-y-2 text-center max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-widest text-gray-500 block font-semibold">
            TÜRKİYE’DE İLK
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] uppercase tracking-wide">
            20 Özel VERALAQ Renk Koleksiyonu
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
            VERALAQ markası için özenle hazırlanan 20 zengin renk seçeneği. Tüm renklerimiz mat yüzey dokusu, güçlü boya tutunması ve yüksek yüzey dayanımı ile sunulmaktadır.
          </p>
        </div>

        {/* Mandatory Official Disclaimer Box */}
        <div className="p-4 bg-white border border-[#D1D1CB] max-w-4xl mx-auto flex items-start gap-3 text-xs text-[#666666] leading-relaxed">
          <AlertCircle className="w-5 h-5 text-[#1A1A1A] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[#1A1A1A] block mb-0.5 uppercase tracking-wider text-[11px]">Önemli Renk Uyarısı:</span>
            {colorDisclaimerText}
          </div>
        </div>

        {/* Dynamic Color Tester Stage */}
        <div className="bg-white p-6 sm:p-8 border border-[#D1D1CB] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest bg-[#1A1A1A] text-white px-2.5 py-0.5 font-semibold">
                Canlı Renk & Model Simülatörü
              </span>
            </div>

            <h2 className="text-2xl font-bold text-[#1A1A1A]">
              Seçilen Renk: <span className="underline text-[#1A1A1A]">{activeColor.displayName}</span>
            </h2>

            <p className="text-xs text-[#666666] leading-relaxed">
              Yanda seçtiğiniz rengin VERALAQ kapak profilleri üzerindeki canlı mat yüzey görünümünü inceleyebilirsiniz.
            </p>

            {/* Model Selector Selector for Color Testing */}
            <div className="space-y-2 pt-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] block">
                Örnek Kapak Modeli Değiştir:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {veralaqProducts.slice(0, 6).map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedSampleModel(model)}
                    className={`px-3 py-1.5 text-[10px] uppercase tracking-widest font-semibold transition-all cursor-pointer ${
                      selectedSampleModel.id === model.id
                        ? 'bg-[#1A1A1A] text-white'
                        : 'bg-[#F5F5F0] text-[#555555] border border-[#D1D1CB] hover:bg-white'
                    }`}
                  >
                    {model.modelName}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Link
                to={`/modeller/${selectedSampleModel.slug}`}
                className="border border-[#1A1A1A] px-5 py-2.5 text-[10px] uppercase tracking-widest font-semibold text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <span>{selectedSampleModel.modelName} Detayına Git</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center bg-[#F5F5F0] border border-[#D1D1CB] p-4">
            <div className="w-full max-w-sm">
              <DoorRenderer
                modelSlug={selectedSampleModel.slug}
                colorHex={activeColor.colorHex}
                colorName={activeColor.displayName}
                aspectRatio="standard"
              />
            </div>
          </div>
        </div>

        {/* Full 20 Color Palette Swatch Grid */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#1A1A1A] uppercase tracking-widest border-b border-[#D1D1CB] pb-2">
            Tüm VERALAQ Renkleri (20 Ton)
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
            {veralaqColors.map((color) => (
              <div
                key={color.id}
                onClick={() => setActiveColor(color)}
                className={`group bg-white p-4 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  activeColor.id === color.id
                    ? 'border-2 border-[#1A1A1A] shadow-md'
                    : 'border-[#D1D1CB] hover:border-gray-500'
                }`}
              >
                <div>
                  <div
                    className="w-full aspect-square border border-[#D1D1CB] mb-3 transition-transform group-hover:scale-98"
                    style={{ backgroundColor: color.colorHex }}
                  />
                  <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">
                    {color.displayName}
                  </h4>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest block">
                    VERALAQ Mat Yüzey Lake
                  </span>
                </div>

                <div className="mt-3 pt-2 border-t border-[#D1D1CB] flex items-center justify-between text-[10px] uppercase tracking-widest">
                  <span className="text-[#1A1A1A] font-bold group-hover:underline">
                    Dokusunu Gör
                  </span>
                  {activeColor.id === color.id && (
                    <span className="w-4 h-4 bg-[#1A1A1A] text-white flex items-center justify-center text-[10px] font-mono font-bold">
                      ✓
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
