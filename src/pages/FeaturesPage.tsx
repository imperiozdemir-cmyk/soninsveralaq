import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, FlaskConical, Droplets, Thermometer, ShieldCheck, Sun, ArrowRight, CheckCircle2 } from 'lucide-react';
import { veralaqFeatures } from '../data/features';

export const FeaturesPage: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6" />;
      case 'FlaskConical':
        return <FlaskConical className="w-6 h-6" />;
      case 'Droplets':
        return <Droplets className="w-6 h-6" />;
      case 'Thermometer':
        return <Thermometer className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Sun':
        return <Sun className="w-6 h-6" />;
      default:
        return <ShieldCheck className="w-6 h-6" />;
    }
  };

  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="border-b border-[#D1D1CB] pb-8 space-y-2 text-center max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-widest text-gray-500 block font-semibold">
            TÜRKİYE’DE İLK
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] uppercase tracking-wide">
            VERALAQ Üstün Yüzey Teknolojisi
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
            VERALAQ, LAKENİN ÖTESİ. Mat yüzey dokusu, güçlü boya tutunması ve yüksek yüzey dayanımı ile standart lake kapakların çok daha fazlasını sunar.
          </p>
        </div>

        {/* 1. PRIORITY FEATURE: DARBEYE KARŞI DAYANIM */}
        <div className="bg-white border border-[#D1D1CB] p-8 sm:p-12 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block">
                1. Öncelikli Performans Alanı
              </span>
              <h2 className="text-2xl font-bold text-[#1A1A1A] uppercase tracking-wide">
                DARBEYE KARŞI YÜZEY DAYANIMI YÜKSEK
              </h2>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed max-w-4xl">
            Günlük temas ve darbelere karşı yüzey dayanımını yüksek tutar, uzun ömürlü kullanım sağlar. Yüksek yoğunluklu MDF paneller üzerine işlenen özel moleküler astar ve boya katmanı, mikroskobik darbe emilimi sağlayarak kapak kenar ve yüzeylerinde boya dökülmesini ve çatlamayı engeller.
          </p>
        </div>

        {/* 2. PRIORITY FEATURE: KİMYASALLARA KARŞI DAYANIM */}
        <div className="bg-white border border-[#D1D1CB] p-8 sm:p-12 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block">
                2. Öncelikli Performans Alanı
              </span>
              <h2 className="text-2xl font-bold text-[#1A1A1A] uppercase tracking-wide">
                KİMYASALLARA KARŞI DAYANIMLI
              </h2>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed max-w-4xl">
            Temizlik ürünleri ve benzeri dış etkenlere karşı direnç gösteren güçlü yüzey koruması. Mutfak ve ıslak hacim temizliğinde sıklıkla kullanılan deterjan, sirke ve evsel hijyen sıvılarına karşı yüzey matlığı ve renk parlaklığı ilk günkü gibi korunur.
          </p>
        </div>

        {/* ALL 6 FEATURES GRID */}
        <div className="space-y-6 pt-4">
          <h2 className="text-xl font-bold text-[#1A1A1A] uppercase tracking-wide text-center">
            Tüm 6 VERALAQ Özellikleri
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {veralaqFeatures.map((feature, idx) => (
              <div
                key={feature.id}
                className="bg-white p-8 border border-[#D1D1CB] hover:border-[#1A1A1A] transition-all duration-300 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
                      {getIcon(feature.iconName)}
                    </div>
                    <span className="text-lg font-mono font-bold text-[#1A1A1A]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#1A1A1A] uppercase tracking-wide">
                    {feature.title}
                  </h3>

                  <p className="text-xs text-[#666666] leading-relaxed">
                    {feature.fullDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D1D1CB] text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest">
                  {feature.shortDesc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-8 bg-white border border-[#D1D1CB] text-center space-y-4 max-w-3xl mx-auto">
          <h3 className="text-xl font-bold text-[#1A1A1A] uppercase tracking-wide">
            Üretim Teknolojimizi Keşfedin
          </h3>
          <p className="text-xs text-[#666666]">
            VERALAQ kapaklar 4.000 m² kapalı alana sahip modern tesislerimizde 5 eksenli robotik boya hatlarında imal edilir.
          </p>
          <div className="pt-2">
            <Link
              to="/uretim-teknolojisi"
              className="border border-[#1A1A1A] bg-[#1A1A1A] text-white px-6 py-3.5 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#333333] transition-colors inline-flex items-center gap-2"
            >
              <span>Üretim Teknolojisi Sayfası</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
