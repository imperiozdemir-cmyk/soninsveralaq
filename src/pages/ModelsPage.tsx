import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Filter, Search } from 'lucide-react';
import { veralaqProducts } from '../data/products';
import { veralaqColors } from '../data/colors';
import { DoorRenderer } from '../components/DoorRenderer';

export const ModelsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Tüm Modeller' },
    { id: 'modern', label: 'Modern Modeller' },
    { id: 'classic', label: 'Klasik & Neoklasik' },
    { id: 'grooved', label: 'Oluklu & Frezeli' },
    { id: 'glass', label: 'Camlı Modeller' },
    { id: 'accessory', label: 'Aksesuar & Baza & Taç' },
  ];

  const filteredProducts = veralaqProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.modelName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="border-b border-[#D1D1CB] pb-8 space-y-2">
          <span className="text-[11px] uppercase tracking-widest text-gray-400 block font-semibold">
            VERALAQ Lake Katalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-light text-[#1A1A1A]">
            Kapak Modelleri & Aksesuarlar
          </h1>
          <p className="text-xs sm:text-sm text-[#666666] max-w-3xl">
            Tüm VERALAQ kapak modelleri, varyasyon seçenekleri ve renk kartelası ile birlikte detaylandırılmıştır.
          </p>
        </div>

        {/* Filter and Search Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 border border-[#D1D1CB]">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <Filter className="w-4 h-4 text-[#1A1A1A] shrink-0 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-[10px] uppercase tracking-widest font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-[#F5F5F0] text-[#555555] border border-[#D1D1CB] hover:bg-white hover:text-[#1A1A1A]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[#666666] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Model Ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#F5F5F0] border border-[#D1D1CB] text-xs focus:outline-hidden focus:border-[#1A1A1A] transition-colors"
            />
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const defaultColor =
                veralaqColors.find((c) => c.displayName === product.heroColor) ||
                veralaqColors[0];

              return (
                <div
                  key={product.id}
                  className="group bg-white border border-[#D1D1CB] p-6 hover:border-[#1A1A1A] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Interactive CNC Door Preview */}
                    <div className="mb-4">
                      <DoorRenderer
                        modelSlug={product.slug}
                        colorHex={defaultColor.colorHex}
                        colorName={defaultColor.displayName}
                        aspectRatio="standard"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2 mb-1 border-b border-[#D1D1CB] pb-2">
                      <h3 className="text-xl font-bold text-[#1A1A1A] group-hover:text-gray-600 transition-colors">
                        {product.modelName}
                      </h3>
                    </div>

                    <span className="inline-block text-[10px] font-bold text-gray-400 tracking-widest uppercase my-1">
                      {product.seriesName}
                    </span>

                    <p className="text-xs text-[#666666] line-clamp-2 leading-relaxed mb-4">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Technical Summary Bar */}
                  <div className="pt-3 border-t border-[#D1D1CB] space-y-3">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-gray-500">
                      <span>Kalınlık: {product.thickness || '0'}</span>
                      <span>Varyasyon: {product.variations.length}</span>
                    </div>

                    <Link
                      to={`/modeller/${product.slug}`}
                      className="w-full flex items-center justify-center gap-1.5 py-2.5 border border-[#1A1A1A] bg-[#F5F5F0] text-[#1A1A1A] text-[10px] uppercase tracking-widest font-semibold hover:bg-[#1A1A1A] hover:text-white transition-colors"
                    >
                      <span>Model Detayı ve Renk Değiştir</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-[#D1D1CB] space-y-3">
            <p className="text-xs text-[#666666] font-semibold uppercase tracking-wider">
              Aradığınız kriterlere uygun model bulunamadı.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2 border border-[#1A1A1A] bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#333333]"
            >
              Filtreleri Temizle
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
