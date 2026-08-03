import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import { siteSettings } from '../data/siteSettings';
import { veralaqDealers } from '../data/dealers';
import { veralaqProducts } from '../data/products';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    selectedModel: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F5F5F0] text-[#1A1A1A] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="border-b border-[#D1D1CB] pb-8 space-y-2 text-center max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-widest text-gray-400 block font-semibold">
            Bize Ulaşın
          </span>
          <h1 className="text-3xl sm:text-4xl font-light text-[#1A1A1A]">
            İletişim & Danışma Hatları
          </h1>
          <p className="text-xs sm:text-sm text-[#666666]">
            Toptan kapak siparişleriniz, projelendirme ve yetkili bayilik talepleriniz için ekibimizle doğrudan iletişime geçebilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT: Contact Form (Col 7) */}
          <div className="lg:col-span-7 bg-white p-8 border border-[#D1D1CB] space-y-6">
            <h2 className="text-xl font-light text-[#1A1A1A] border-b border-[#D1D1CB] pb-4">
              İletişim Formu
            </h2>

            {submitted ? (
              <div className="p-6 bg-[#F5F5F0] border border-[#D1D1CB] text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#1A1A1A] mx-auto" />
                <h3 className="text-base font-bold text-[#1A1A1A] uppercase tracking-wider">
                  Mesajınız Başarıyla Alındı!
                </h3>
                <p className="text-xs text-[#666666]">
                  Talebiniz ekibimize iletilmiştir. En kısa sürede belirttiğiniz iletişim numarasından size geri dönüş sağlanacaktır.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ fullName: '', phone: '', email: '', selectedModel: '', message: '' });
                  }}
                  className="px-4 py-2 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-semibold hover:bg-[#333333] cursor-pointer"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Adınız ve Soyadınız"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#D1D1CB] text-xs focus:outline-hidden focus:border-[#1A1A1A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                      Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="05XX XXX XX XX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#D1D1CB] text-xs focus:outline-hidden focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                      E-Posta Adresi
                    </label>
                    <input
                      type="email"
                      placeholder="eposta@ornek.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#D1D1CB] text-xs focus:outline-hidden focus:border-[#1A1A1A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                      İlgilendiğiniz Model
                    </label>
                    <select
                      value={formData.selectedModel}
                      onChange={(e) => setFormData({ ...formData, selectedModel: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#D1D1CB] text-xs focus:outline-hidden focus:border-[#1A1A1A]"
                    >
                      <option value="">Seçiniz...</option>
                      {veralaqProducts.map((p) => (
                        <option key={p.id} value={p.modelName}>
                          {p.modelName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                    Mesajınız *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Talebiniz, miktar veya proje detaylarınızı yazınız..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#D1D1CB] text-xs focus:outline-hidden focus:border-[#1A1A1A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#1A1A1A] hover:bg-[#333333] text-white text-[10px] uppercase tracking-widest font-bold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>Mesajı Gönder</span>
                </button>
              </form>
            )}
          </div>

          {/* RIGHT: Direct Contact Info (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 border border-[#D1D1CB] space-y-4">
              <h3 className="text-base font-bold text-[#1A1A1A] uppercase tracking-widest border-b border-[#D1D1CB] pb-3 text-xs">
                Doğrudan İletişim Hatları
              </h3>

              <div className="space-y-3 text-xs">
                <a
                  href={`tel:${siteSettings.phone}`}
                  className="flex items-center gap-3 p-3 bg-[#F5F5F0] border border-[#D1D1CB] font-semibold text-[#1A1A1A] hover:border-[#1A1A1A] transition-all"
                >
                  <Phone className="w-5 h-5 text-[#1A1A1A]" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase tracking-widest">Müşteri Hizmetleri</span>
                    <span>{siteSettings.formattedPhone}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteSettings.email}`}
                  className="flex items-center gap-3 p-3 bg-[#F5F5F0] border border-[#D1D1CB] font-semibold text-[#1A1A1A] hover:border-[#1A1A1A] transition-all"
                >
                  <Mail className="w-5 h-5 text-[#1A1A1A]" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase tracking-widest">E-Posta</span>
                    <span>{siteSettings.email}</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-white p-6 border border-[#D1D1CB] space-y-4">
              <h3 className="text-base font-bold text-[#1A1A1A] uppercase tracking-widest border-b border-[#D1D1CB] pb-3 text-xs">
                Fabrika & Showroom Adresleri
              </h3>

              <div className="space-y-4 text-xs">
                {veralaqDealers.map((d) => (
                  <div key={d.id} className="space-y-1">
                    <span className="font-bold text-[#1A1A1A] uppercase tracking-wider block text-[11px]">{d.title}</span>
                    <p className="text-[#666666] leading-snug">{d.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
