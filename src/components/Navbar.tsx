import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Download, MessageCircle } from 'lucide-react';
import { VeralaqLogo } from './VeralaqLogo';
import { siteSettings } from '../data/siteSettings';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Ana Sayfa' },
    { path: '/modeller', label: 'Kapak Modelleri' },
    { path: '/renkler', label: 'Renk Koleksiyonu' },
    { path: '/ozellikler', label: 'Özellikler' },
    { path: '/galeri', label: 'Galeri' },
    { path: '/bayiler', label: 'Yetkili Bayiler' },
    { path: '/iletisim', label: 'İletişim' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-[#17191B] border-b border-[#2A2D30] transition-all">
      {/* Top Corporate Strip */}
      <div className="bg-[#0F1012] border-b border-[#2A2D30] py-1.5 px-4 text-[11px] tracking-wider text-gray-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-white tracking-wider uppercase text-[10px]">
              {siteSettings.parentBrand}
            </span>
            <span className="hidden md:inline text-gray-600">|</span>
            <span className="hidden md:inline text-gray-400 text-[11px]">
              {siteSettings.addressSummary}
            </span>
          </div>

          <div className="flex items-center gap-5 text-[11px] uppercase tracking-widest font-medium">
            <a
              href={`tel:${siteSettings.phone}`}
              className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-gray-300" />
              <span>{siteSettings.formattedPhone}</span>
            </a>
            <Link
              to="/katalog-indir"
              className="flex items-center gap-1 text-gray-300 hover:text-white font-semibold transition-colors"
            >
              <Download className="w-3 h-3 text-gray-300" />
              <span>Katalog İndir</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-22">
          {/* Logo */}
          <Link to="/" className="flex items-center py-1 px-1.5 rounded bg-[#000000] group" style={{ backgroundColor: '#000000' }}>
            <VeralaqLogo size="md" showSubtext={true} />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] uppercase tracking-widest font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`py-1 transition-all relative ${
                  isActive(link.path)
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/katalog-indir"
              className="border border-white/80 px-5 py-2 text-[10px] uppercase tracking-widest font-semibold text-white hover:bg-white hover:text-[#17191B] transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Katalog İndir</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white border border-[#3A3D44] hover:bg-[#25282C] transition-colors focus:outline-hidden"
              aria-label="Menü"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#17191B] border-b border-[#2A2D30] px-6 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 text-xs uppercase tracking-widest font-medium transition-all ${
                isActive(link.path)
                  ? 'text-white font-bold border-l-2 border-white pl-3'
                  : 'text-gray-300 hover:text-white pl-1'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-4 mt-2 border-t border-[#2A2D30] space-y-2">
            <Link
              to="/katalog-indir"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 border border-white bg-white text-[#17191B] text-[10px] uppercase tracking-widest font-bold hover:bg-gray-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Katalog İndir (PDF)</span>
            </Link>

            <a
              href={`tel:${siteSettings.phone}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#2A2D30] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#3A3D44] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Bizi Arayın: {siteSettings.formattedPhone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
