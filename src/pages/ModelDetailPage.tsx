import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Download, Info, MessageCircle, Shield, Sparkles } from 'lucide-react';
import { veralaqProducts } from '../data/products';
import { veralaqColors, colorDisclaimerText } from '../data/colors';
import { DoorRenderer } from '../components/DoorRenderer';
import { siteSettings } from '../data/siteSettings';

export const ModelDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  // Find product by slug
  const product = veralaqProducts.find((p) => p.slug === slug) || veralaqProducts[0];

  // Selected color state (defaults to product's hero color or first color)
  const defaultColorObj =
    veralaqColors.find((c) => c.displayName === product.heroColor) || veralaqColors[0];
  const [selectedColor, setSelectedColor] = useState(defaultColorObj);
  const [selectedVariation, setSelectedVariation] = useState(
    product.variations[0] || null
  );

  const handleWhatsAppClick = () => {
    if (siteSettings.phone && siteSettings.phone !== '') {
      const text = `Merhaba, VERALAQ ${product.modelName} modeli ve ${selectedColor.displayName} rengi hakkında bilgi almak istiyorum.`;
      const url = `https://wa.me/${siteSettings.phone.replace(
        /[^0-9]/g,
        ''
      )}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    } else {
      navigate('/iletisim');
    }
  };

  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 border-b border-[#D1D1CB] pb-4">
          <Link to="/" className="hover:text-[#1A1A1A] transition-colors">
            Ana Sayfa
          </Link>
          <span>/</span>
          <Link to="/modeller" className="hover:text-[#1A1A1A] transition-colors">
            Kapak Modelleri
          </Link>
          <span>/</span>
          <span className="font-bold text-[#1A1A1A]">{product.modelName}</span>
        </div>

        <Link
          to="/modeller"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-semibold text-[#1A1A1A] hover:text-gray-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#1A1A1A]" />
          <span>Tüm Modellere Dön</span>
        </Link>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 sm:p-8 border border-[#D1D1CB]">
          {/* LEFT: Dynamic Interactive Door Previewer (Col 6) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-between space-y-6 bg-[#F5F5F0] p-6 border border-[#D1D1CB]">
            <div className="w-full flex items-center justify-between border-b border-[#D1D1CB] pb-3 text-[11px] uppercase tracking-widest font-medium text-[#1A1A1A]">
              <span className="flex items-center gap-1.5 font-bold">
                <Sparkles className="w-4 h-4 text-[#1A1A1A]" />
                <span>Model Görünümü</span>
              </span>
            </div>

            {/* Interactive Door Render Engine */}
            <div className="w-full py-2">
              <DoorRenderer
                modelSlug={product.slug}
                colorHex={selectedColor.colorHex}
                colorName={selectedColor.displayName}
                aspectRatio="standard"
              />
            </div>

            {/* Selected Color Confirmation Bar */}
            <div className="w-full p-3 bg-white border border-[#D1D1CB] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-5 h-5 border border-[#D1D1CB]"
                  style={{ backgroundColor: selectedColor.colorHex }}
                />
                <div>
                  <span className="font-bold text-[#1A1A1A] block uppercase text-[10px] tracking-wider">
                    {selectedColor.displayName}
                  </span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                    VERALAQ Mat Yüzey Lake
                  </span>
                </div>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-[#1A1A1A] px-2.5 py-1">
                Aktif Renk
              </span>
            </div>
          </div>

          {/* RIGHT: Product Details & Color Selector (Col 6) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Header Info */}
            <div className="space-y-2 border-b border-[#D1D1CB] pb-4">
              <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block">
                {product.seriesName}
              </span>
              <h1 className="text-3xl font-bold text-[#1A1A1A] tracking-tight">
                {product.modelName}
              </h1>
              <p className="text-xs text-[#666666] leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Color Switcher Palette */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-widest border-b border-[#D1D1CB] pb-1.5">
                <label className="font-bold text-[#1A1A1A]">
                  Renk Seçimi ({veralaqColors.length} Renk):
                </label>
                <span className="font-bold text-[#1A1A1A]">
                  {selectedColor.displayName}
                </span>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {veralaqColors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color)}
                    title={color.displayName}
                    className={`relative w-full aspect-square border transition-all cursor-pointer flex items-center justify-center ${
                      selectedColor.id === color.id
                        ? 'border-2 border-[#1A1A1A] scale-105 shadow-md'
                        : 'border-[#D1D1CB] hover:border-gray-500'
                    }`}
                    style={{ backgroundColor: color.colorHex }}
                  >
                    {selectedColor.id === color.id && (
                      <Check className="w-4 h-4 text-gray-800 drop-shadow-xs" />
                    )}
                  </button>
                ))}
              </div>

              <p className="text-[10px] text-[#777777] italic">
                * {colorDisclaimerText}
              </p>
            </div>

            {/* Model Variations Table */}
            <div className="space-y-3 pt-2">
              <h3 className="text-[11px] font-bold text-[#1A1A1A] tracking-widest uppercase border-b border-[#D1D1CB] pb-1">
                Model Çeşitleri & Varyasyonlar
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {product.variations.map((v) => (
                  <div
                    key={v.id}
                    onClick={() => setSelectedVariation(v)}
                    className={`p-3 border text-xs cursor-pointer transition-all flex items-center justify-between ${
                      selectedVariation?.id === v.id
                        ? 'bg-[#F5F5F0] border-[#1A1A1A] font-bold text-[#1A1A1A]'
                        : 'bg-white border-[#D1D1CB] text-[#555555] hover:border-gray-400'
                    }`}
                  >
                    <div>
                      <span className="block font-semibold text-[#1A1A1A]">{v.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#1A1A1A] font-bold">
                      {v.thickness || '0'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="space-y-3 pt-2">
              <h3 className="text-[11px] font-bold text-[#1A1A1A] tracking-widest uppercase border-b border-[#D1D1CB] pb-1">
                Teknik Ölçüler & Üretim Sınırları
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-[#F5F5F0] border border-[#D1D1CB]">
                  <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Genişlik Sınırları</span>
                  <span className="font-bold text-[#1A1A1A]">0</span>
                </div>
                <div className="p-3 bg-[#F5F5F0] border border-[#D1D1CB]">
                  <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Yükseklik Sınırları</span>
                  <span className="font-bold text-[#1A1A1A]">0</span>
                </div>
                <div className="p-3 bg-[#F5F5F0] border border-[#D1D1CB]">
                  <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Kapak Kalınlıkları</span>
                  <span className="font-bold text-[#1A1A1A]">0</span>
                </div>
                <div className="p-3 bg-[#F5F5F0] border border-[#D1D1CB]">
                  <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Yüzey Kaplama</span>
                  <span className="font-bold text-[#1A1A1A]">VERALAQ Mat Yüzey Lake</span>
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleWhatsAppClick}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 bg-[#1A1A1A] text-white font-bold text-[10px] uppercase tracking-widest hover:bg-[#333333] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>WhatsApp İle Teklif Al ({selectedColor.displayName})</span>
              </button>

              <Link
                to="/katalog-indir"
                className="flex items-center justify-center gap-2 py-3.5 px-4 border border-[#1A1A1A] bg-white hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] font-bold text-[10px] uppercase tracking-widest transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Katalog İndir</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
