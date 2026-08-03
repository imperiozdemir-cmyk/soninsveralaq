import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Download, ChevronRight, PhoneCall, CheckCircle2, ShieldAlert, FlaskConical, Droplets, Thermometer, Sun } from 'lucide-react';
import { veralaqProducts } from '../data/products';
import { veralaqColors, colorDisclaimerText } from '../data/colors';
import { veralaqFeatures } from '../data/features';
import { DoorRenderer } from '../components/DoorRenderer';
import { siteSettings } from '../data/siteSettings';

export const HomePage: React.FC = () => {
  // Select featured verified door models
  const featuredModels = veralaqProducts.filter((p) => p.isFeatured).slice(0, 6);
  // Select sample colors
  const previewColors = veralaqColors.slice(0, 10);

  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen">
      {/* 2. GİRİŞ ALANI (HERO) */}
      <section className="relative overflow-hidden bg-white pt-16 pb-20 border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest bg-[#1A1A1A] text-white px-2.5 py-1 font-semibold">
                  TÜRKİYE’DE İLK
                </span>
                <span className="text-[11px] uppercase tracking-widest text-[#666666] font-semibold">
                  Bir HEDEF KAPAK Markasıdır
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1A1A1A] leading-tight uppercase">
                VERALAQ, <br />
                <span className="font-light border-b-2 border-[#1A1A1A]">LAKENİN ÖTESİ.</span>
              </h1>

              <p className="text-xs sm:text-base text-[#555555] leading-relaxed max-w-2xl font-normal tracking-wide">
                Mat yüzey dokusu, güçlü boya tutunması ve yüksek yüzey dayanımıyla VERALAQ; standart lake kapaklardan çok daha fazlasını sunar.
              </p>

              {/* Hero Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/modeller"
                  className="bg-[#1A1A1A] text-white px-6 py-4 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#333333] transition-colors inline-flex items-center gap-2"
                >
                  <span>Kapak Modellerini İncele</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ozellikler"
                  className="border border-[#1A1A1A] px-6 py-4 text-[10px] uppercase tracking-widest font-semibold text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <span>VERALAQ Özelliklerini Keşfet</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Hero Right Visual: Single MDF CNC Door Sample */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-md bg-[#F5F5F0] p-6 border border-[#D1D1CB]">
                <div className="flex items-center justify-between pb-3 border-b border-[#D1D1CB] text-[11px] uppercase tracking-widest font-medium">
                  <span className="text-[#666666]">Örnek Model: <strong className="text-[#1A1A1A]">DAMLATAŞ</strong></span>
                </div>
                <div className="py-6">
                  <DoorRenderer
                    modelSlug="damlatas"
                    colorHex="#D2C8BC"
                    colorName="NEBBIA"
                  />
                </div>
                <div className="pt-3 border-t border-[#D1D1CB] flex justify-between items-center text-[10px] uppercase tracking-widest">
                  <span className="text-gray-500 font-semibold">Tek Parça CNC İşleme</span>
                  <Link
                    to="/modeller/damlatas"
                    className="font-bold text-[#1A1A1A] hover:text-gray-500 transition-colors inline-flex items-center gap-1"
                  >
                    <span>Model Detayı</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TÜRKİYE'DE İLK VURGUSU */}
      <section className="py-16 bg-[#F5F5F0] border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D1D1CB] p-8 sm:p-12 space-y-6">
            <div className="inline-block bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1">
              Türkiye’de İlk ve Tek
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-[#1A1A1A] leading-snug">
              Standart Lake Kapakların Çok Ötesinde Bir Yüzey Gücü
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed max-w-4xl">
              VERALAQ Premium Lake kapaklar; mat yüzey dokusu, güçlü boya tutunması ve yüksek yüzey dayanımı ile sıradan lake kapaklarda karşılaşılan sararma, kolay çizilme ve kimyasal hassasiyeti sorunlarını tamamen ortadan kaldırır. Türkiye’de ilk defa uygulanan özel yüzey koruma formülasyonu sayesinde mutfak ve mobilya kapaklarınız ilk günkü duruşunu yıllarca korur.
            </p>
          </div>
        </div>
      </section>

      {/* 4. DARBEYE KARŞI YÜZEY DAYANIMI (BÜYÜK VE ÖNCELİKLİ BÖLÜM) */}
      <section className="py-16 bg-white border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="w-12 h-12 bg-[#F5F5F0] border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#666666] block">
                Öncelikli Performans Testi
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] tracking-wide uppercase">
                Darbeye Karşı Yüzey Dayanımı Yüksek
              </h2>
              <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                Günlük temas, çarpma ve mekanik darbelere karşı özel olarak geliştirilmiş yüzey mukavemetine sahiptir. Yüksek yoğunluklu MDF paneller üzerine işlenen VERALAQ yüzey katmanı, darbe emilimini maksimum seviyeye çıkararak pul dökülmelerini ve mikroskobik çatlakları önler.
              </p>
            </div>
            <div className="lg:col-span-7 bg-[#F5F5F0] border border-[#D1D1CB] p-8 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">
                Darbe Dayanımı Avantajları:
              </h3>
              <ul className="space-y-3 text-xs text-[#555555]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                  <span>Yoğun mutfak kullanımında oluşan darbe ve temaslara karşı üstün direnç.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                  <span>Kenar ve köşe bölgesindeki boya atması ve dökülme risklerini ortadan kaldırır.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                  <span>Sert nesne temaslarında pürüzsüz mat görünümünü ve bütünlüğünü korur.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. KİMYASALLARA KARŞI DAYANIM (BÜYÜK VE ÖNCELİKLİ BÖLÜM) */}
      <section className="py-16 bg-[#F5F5F0] border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 bg-white border border-[#D1D1CB] p-8 space-y-4 order-2 lg:order-1">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">
                Kimyasal Direnç Avantajları:
              </h3>
              <ul className="space-y-3 text-xs text-[#555555]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                  <span>Evsel temizlik maddeleri, yağ sökücüler ve leke çıkarıcılar yüzey yapısını bozmaz.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                  <span>Yüzeyde matlık kaybı veya kimyasal lekelenme oluşmaz.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                  <span>Kolay temizlenebilir yüzeyi sayesinde hijyenik ve zahmetsiz kullanım imkanı sunar.</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
              <div className="w-12 h-12 bg-white border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A]">
                <FlaskConical className="w-6 h-6" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#666666] block">
                Öncelikli Performans Testi
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] tracking-wide uppercase">
                Kimyasallara Karşı Dayanımlı
              </h2>
              <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                Temizlik ürünleri ve günlük kimyasal dış etkenlere karşı yüksek direnç gösteren güçlü yüzey koruması. Mutfak hijyeninde sıklıkla kullanılan deterjan ve temizlik kimyasallarından etkilenmeyen moleküler yapıya sahiptir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ALTI VERALAQ ÖZELLİĞİ */}
      <section className="py-20 bg-white border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-[11px] uppercase tracking-widest text-gray-400 block font-semibold">
              Kusursuz Yüzey Teknolojisi
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-[#1A1A1A] uppercase tracking-wide">
              6 Temel VERALAQ Özelliği
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {veralaqFeatures.map((feature, idx) => (
              <div
                key={feature.id}
                className="bg-[#F5F5F0] p-6 border border-[#D1D1CB] hover:border-[#1A1A1A] transition-all space-y-3"
              >
                <div className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center font-mono text-xs font-bold text-[#1A1A1A]">
                  0{idx + 1}
                </div>
                <h3 className="text-sm font-bold text-[#1A1A1A] tracking-wide uppercase">
                  {feature.title}
                </h3>
                <p className="text-xs text-[#666666] leading-relaxed">
                  {feature.fullDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. KAPAK MODELLERİ */}
      <section className="py-20 bg-[#F5F5F0] border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b border-[#D1D1CB] pb-6">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-gray-400 block mb-1">
                Tek Parça CNC İşleme
              </span>
              <h2 className="text-2xl sm:text-3xl font-light text-[#1A1A1A]">
                VERALAQ Kapak Modelleri
              </h2>
            </div>
            <Link
              to="/modeller"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] hover:text-gray-500 transition-colors"
            >
              <span>Tüm Katalog Modellerini İncele</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredModels.map((product) => {
              const defaultColor = veralaqColors.find(c => c.displayName === product.heroColor) || veralaqColors[0];
              return (
                <div
                  key={product.id}
                  className="group bg-white border border-[#D1D1CB] p-6 hover:border-[#1A1A1A] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4">
                      <DoorRenderer
                        modelSlug={product.slug}
                        colorHex={defaultColor.colorHex}
                        colorName={defaultColor.displayName}
                        aspectRatio="standard"
                      />
                    </div>
                    <div className="flex items-center justify-between pt-2 mb-1 border-b border-[#D1D1CB] pb-2">
                      <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-gray-600 transition-colors">
                        {product.modelName}
                      </h3>
                    </div>
                    <p className="text-xs text-[#666666] line-clamp-2 leading-relaxed my-3">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D1D1CB] flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
                      MAT YÜZEY
                    </span>
                    <Link
                      to={`/modeller/${product.slug}`}
                      className="border border-[#1A1A1A] px-3.5 py-1.5 text-[10px] uppercase tracking-widest font-semibold text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      <span>İncele</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. 20 ÖZEL RENK */}
      <section className="py-20 bg-white border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-[11px] uppercase tracking-widest text-gray-400 block font-semibold">
              Koleksiyon
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-[#1A1A1A] uppercase tracking-wide">
              VERALAQ 20 Renk Koleksiyonu
            </h2>
            <p className="text-xs sm:text-sm text-[#666666]">
              Yalnızca orijinal VERALAQ özel renk isimleri ile sunulur.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3 mb-8">
            {previewColors.map((color) => (
              <div
                key={color.id}
                className="flex flex-col items-center p-3 bg-[#F5F5F0] border border-[#D1D1CB] hover:border-[#1A1A1A] transition-all"
              >
                <div
                  className="w-full aspect-square border border-[#D1D1CB] mb-2"
                  style={{ backgroundColor: color.colorHex }}
                />
                <span className="text-[10px] font-bold text-[#1A1A1A] text-center tracking-widest uppercase">
                  {color.displayName}
                </span>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[#777777] text-center max-w-3xl mx-auto mb-6 italic">
            * {colorDisclaimerText}
          </p>

          <div className="text-center">
            <Link
              to="/renkler"
              className="border border-[#1A1A1A] px-6 py-3 text-[10px] uppercase tracking-widest font-semibold text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <span>20 Rengin Tamamını İncele</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. ÜRETİM GÜCÜ */}
      <section className="py-20 bg-[#F5F5F0] border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-[11px] uppercase tracking-widest text-gray-400 block font-semibold">
              Endüstriyel Üretim Tesisleri
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-[#1A1A1A] uppercase tracking-wide">
              VERALAQ Üretim Gücü ve Teknolojisi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 border border-[#D1D1CB] space-y-2">
              <span className="text-2xl font-bold font-mono text-[#1A1A1A]">4.000 m²</span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Kapalı Üretim Alanı</h3>
              <p className="text-[11px] text-[#666666] leading-relaxed">
                Modern endüstriyel tesislerimizde tam otomatik hatlarla kesintisiz üretim.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#D1D1CB] space-y-2">
              <span className="text-2xl font-bold font-mono text-[#1A1A1A]">5 Eksenli</span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Otomatik Boya Robotu</h3>
              <p className="text-[11px] text-[#666666] leading-relaxed">
                Tam otomatik zımpara ve robotik boya teknolojisi ile kusursuz yüzey kalitesi.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#D1D1CB] space-y-2">
              <span className="text-2xl font-bold font-mono text-[#1A1A1A]">12.000 m²/ay</span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Lake Üretim Kapasitesi</h3>
              <p className="text-[11px] text-[#666666] leading-relaxed">
                Yüksek hacimli mobilya projelerine özel yüksek kapasiteli üretim gücü.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#D1D1CB] space-y-2">
              <span className="text-2xl font-bold font-mono text-[#1A1A1A]">20 İş Günü</span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Teslim Süresi</h3>
              <p className="text-[11px] text-[#666666] leading-relaxed">
                Tüm siparişlerde planlı ve zamanında teslim garantisi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. KATALOG VE İLETİŞİM */}
      <section className="py-16 bg-[#EBEBE6] border-b border-[#D1D1CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] uppercase tracking-wide">
              VERALAQ Ürün Kataloğunu İndirin
            </h3>
            <p className="text-xs sm:text-sm text-[#666666]">
              Tüm kapak modellerini, teknik ölçüleri ve renk kartelasını dijital PDF kataloğumuzda inceleyin.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/katalog-indir"
              className="bg-[#1A1A1A] text-white px-6 py-4 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#333333] transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Katalog İndir (PDF)</span>
            </Link>
            <Link
              to="/iletisim"
              className="border border-[#1A1A1A] bg-white text-[#1A1A1A] px-6 py-4 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#1A1A1A] hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>İletişime Geçin</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
