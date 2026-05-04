'use client';

import Link from 'next/link';
import { useState } from 'react';

// ── Yüzen mock UI kart ──
function MockCard({ className = '', style = {}, children }: { className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div
      className={`absolute rounded-2xl shadow-2xl border border-white/20 p-3 ${className}`}
      style={{ backdropFilter: 'blur(16px)', background: 'rgba(255,255,255,.12)', ...style }}
    >
      {children}
    </div>
  );
}

// ── Özellikler ──
const FEATURES = [
  { icon: '🍽️', title: 'Masa & Adisyon', desc: 'Görsel masa planı, sürükle-bırak adisyon, dolu/boş takibi, transfer ve birleştirme.' },
  { icon: '🛒', title: 'Sipariş Yönetimi', desc: 'Tablet/telefondan sipariş, mutfağa anında yansıma, hızlı ekleme, modifier desteği.' },
  { icon: '👨‍🍳', title: 'Mutfak Ekranı (KDS)', desc: 'Mutfak için renkli sipariş ekranı, hazır oldu butonu, sıra takibi, gecikme uyarısı.' },
  { icon: '🚴', title: 'Kurye & Paket Servis', desc: 'Yemeksepeti, Getir, Trendyol Yemek entegrasyonu, kurye takibi, otomatik bilet basma.' },
  { icon: '💳', title: 'Çoklu Ödeme & Kasa', desc: 'Nakit, kart, ticket, multinet, sodexo, parçalı ödeme. Z raporu, X raporu otomatik.' },
  { icon: '🧾', title: 'e-Fatura & Fiş', desc: 'GİB onaylı e-Fatura/e-Arşiv, otomatik fiş, müşteriye SMS/WhatsApp gönderim.' },
  { icon: '⭐', title: 'Sadakat & Kampanya', desc: 'Müşteri kart sistemi, puan, indirim kuponu, doğum günü kampanyası, segment bazlı.' },
  { icon: '📦', title: 'Stok & Reçete', desc: 'Otomatik stok düşme (reçeteye göre), kritik stok uyarısı, tedarikçi sipariş, fire takibi.' },
  { icon: '👨‍💼', title: 'Personel & Vardiya', desc: 'Garson/aşçı vardiya, mesai takibi, prim hesaplama, performans raporu.' },
  { icon: '📱', title: 'QR Menü & Sipariş', desc: 'Müşteri QR ile menüyü görür, masadan sipariş verir. Çağrı butonu, hesap iste.' },
  { icon: '📊', title: 'Canlı Raporlar', desc: 'Anlık ciro, en çok satan ürün, saat bazlı yoğunluk, garson performansı dashboard.' },
  { icon: '🏪', title: 'Çoklu Şube', desc: 'Birden fazla restoranı tek panelden yönet. Şube karşılaştırma, çapraz rapor.' },
];

const TESTIMONIALS = [
  { name: 'Ahmet Yıldız', role: 'Restoran Sahibi — İstanbul', avatar: 'AY', rating: 5,
    text: 'kooza Servis ile günlük ciromu %40 artırdım. Yemeksepeti entegrasyonu sayesinde sipariş manuel girmek tarihte kaldı.' },
  { name: 'Selin Kaya', role: 'Kafe İşletmecisi — Ankara', avatar: 'SK', rating: 5,
    text: 'QR menü ekledim, garson çağırma azaldı, müşteri kendi sipariş veriyor. Hizmet hızı 2 katına çıktı.' },
  { name: 'Mustafa Demir', role: 'Fast Food Zinciri — İzmir', avatar: 'MD', rating: 5,
    text: 'Mutfak ekranı (KDS) inanılmaz. Mutfak hangi siparişi ne zaman hazırlayacak biliyor, gecikme oranımız %15\'ten %2\'ye indi.' },
  { name: 'Zeynep Aydın', role: 'Kahveci — Bursa', avatar: 'ZA', rating: 5,
    text: 'Sadakat sistemi sayesinde müşteri tekrar gelme oranım %35 arttı. Doğum günü kampanyası otomatik gidiyor.' },
  { name: 'Emre Şahin', role: 'Bar & Lounge — Antalya', avatar: 'EŞ', rating: 5,
    text: 'Stok takibi mucize. Reçeteye göre otomatik düşüyor, fire kayıpları %60 azaldı. Z raporu tek tıkla hazır.' },
  { name: 'Aylin Öztürk', role: 'Pizzacı Zinciri — Kayseri', avatar: 'AÖ', rating: 5,
    text: '5 şubeyi tek panelden yönetiyorum. Hangi şube ne kadar ciro yapmış, en iyi garson kim — anında görüyorum.' },
];

const FAQ = [
  { q: 'Kredi kartı olmadan deneyebilir miyim?', a: '14 gün boyunca tüm özellikleri kredi kartı vermeden deneyebilirsiniz. Deneme sonunda size uygun planı seçmezseniz hesabınız otomatik kapanır.' },
  { q: 'Hangi tür işletmeler için uygun?', a: 'Restoran, kafe, bar, fast food, kahveci, fırın, pastane, dondurmacı, lokanta, pizzacı, lounge, beach club. Tek tezgah veya 50+ şube.' },
  { q: 'Yemeksepeti / Getir entegrasyonu var mı?', a: 'Evet, Yemeksepeti, Getir Yemek, Trendyol Yemek, Migros Yemek API entegrasyonu hazır. Sipariş otomatik mutfağa düşer.' },
  { q: 'QR menü nasıl çalışıyor?', a: 'Her masaya QR yapıştırırsınız. Müşteri telefonu ile okutur, menüyü görür, sipariş verir, garson çağırır, hesabı görür.' },
  { q: 'Mutfak ekranı (KDS) nedir?', a: 'Mutfak için tablet/TV ekranı. Yeni siparişler renkli kartlar olarak gelir, hazır oldu butonuna basıldığında garsona bildirilir.' },
  { q: 'e-Fatura / e-Arşiv entegrasyonu?', a: 'GİB onaylı entegratörler ile çalışır. Adisyon kapatıldığında otomatik e-Arşiv keser ve müşteriye SMS/WhatsApp gönderir.' },
  { q: 'Mevcut menümü aktarabilir miyim?', a: 'Evet. Excel/CSV ile menü içe aktarılır. Destek ekibimiz bu konuda yardımcı olur.' },
  { q: 'WhatsApp bildirim ücretsiz mi?', a: 'Tüm planlarda WhatsApp ücretsiz. SMS Profesyonel ve üzeri planlara dahil.' },
  { q: 'İptal etmek istersem?', a: 'Abonelik taahhüdü yok. Tek tık ile iptal, dönem sonuna kadar kullanmaya devam.' },
];

const STATS = [
  { value: '420+', label: 'Aktif Restoran/Kafe' },
  { value: '380K+', label: 'Aylık Sipariş' },
  { value: '%40', label: 'Ortalama Ciro Artışı' },
  { value: '5 dk', label: 'Kurulum Süresi' },
];

const PLANS = [
  { key: 'basic', name: 'Başlangıç', price: 499, popular: false, desc: 'Tek tezgah / küçük kafe',
    features: ['1 şube', '10 masa', 'Adisyon + kasa', 'QR menü', 'WhatsApp 1.000 adet/ay', 'Temel raporlar'] },
  { key: 'pro', name: 'Profesyonel', price: 999, popular: true, desc: 'Orta ölçek için en popüler',
    features: ['3 şubeye kadar', 'Sınırsız masa', 'Mutfak ekranı (KDS)', 'Yemeksepeti+Getir entegre', 'Sadakat sistemi', 'Stok+reçete', 'e-Fatura entegre'] },
  { key: 'enterprise', name: 'Kurumsal', price: null, popular: false, desc: 'Restoran zinciri, 5+ şube',
    features: ['Sınırsız şube', 'Sınırsız masa', 'API erişimi', 'White-label menü', 'Custom raporlar', '7/24 öncelikli destek', 'SLA garanti'] },
];

const SECTORS = [
  { icon: '🍽️', label: 'Restoran' },
  { icon: '☕', label: 'Kafe' },
  { icon: '🍺', label: 'Bar & Pub' },
  { icon: '🍔', label: 'Fast Food' },
  { icon: '🥖', label: 'Fırın & Pastane' },
  { icon: '🍕', label: 'Pizzacı' },
  { icon: '🍦', label: 'Dondurmacı' },
  { icon: '🥘', label: 'Ev Yemeği' },
  { icon: '🏖️', label: 'Beach Club' },
  { icon: '🌃', label: 'Lounge & Club' },
];

const HERO_CHIPS = [
  '🍽️ Restoran', '☕ Kafe', '🍺 Bar', '🍔 Fast Food', '🥖 Fırın',
  '🍕 Pizzacı', '🍦 Dondurmacı', '🥘 Lokanta', '🏖️ Beach', '🌃 Lounge',
];



export default function HomePage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ═══ NAVBAR ═══ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <KoozaLogo />
            <span className="font-bold text-gray-900 text-lg tracking-tight">
              kooza <span className="text-gray-500 font-normal">Servis</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-600 hover:text-sky-600 font-medium transition-colors">Özellikler</a>
            <a href="#how" className="text-sm text-gray-600 hover:text-sky-600 font-medium transition-colors">Nasıl Çalışır?</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-sky-600 font-medium transition-colors">Fiyatlar</a>
            <a href="#faq" className="text-sm text-gray-600 hover:text-sky-600 font-medium transition-colors">SSS</a>
            <a href="#contact" className="text-sm text-gray-600 hover:text-sky-600 font-medium transition-colors">İletişim</a>
          </div>

          <div className="flex items-center gap-2">
            <Link href="https://kooza.tr/kayit" className="hidden sm:inline-flex h-9 items-center px-4 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
              Giriş Yap
            </Link>
            <Link href="https://kooza.tr/kayit" className="inline-flex h-9 items-center px-4 rounded-lg text-sm font-semibold bg-gradient-to-r from-sky-600 to-blue-600 text-white hover:opacity-90 shadow-md shadow-sky-500/25 transition-all">
              Ücretsiz Başla
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden h-9 px-3 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100">☰</button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
            <a href="#features" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium">Özellikler</a>
            <a href="#how" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium">Nasıl Çalışır?</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium">Fiyatlar</a>
            <a href="#faq" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium">SSS</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium">İletişim</a>
            <Link href="https://kooza.tr/kayit" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium">Giriş Yap</Link>
          </div>
        )}
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #1e40af 100%)' }}>
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center w-full">
          <div className="text-white space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Türkiye'nin yeni nesil Restoran & Kafe POS Sistemi
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
              Restoranınızı<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-white">
                Akıllı Yönetin
              </span>
            </h1>

            <p className="text-lg text-white/80 max-w-lg leading-relaxed">
              Adisyon, masa, mutfak ekranı, kurye, sadakat, e-Fatura — hepsi tek panelde.
              Excel ve karmaşaya veda edin, sadece işinize odaklanın.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="https://kooza.tr/kayit" className="inline-flex items-center px-7 py-3.5 rounded-xl text-base font-bold text-white bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-sm hover:-translate-y-0.5 transition-all shadow-lg">
                🚀 14 Gün Ücretsiz Dene
              </Link>
              <a href="#features" className="inline-flex items-center px-7 py-3.5 rounded-xl text-base font-semibold text-white/80 hover:text-white border border-white/15 hover:border-white/30 hover:-translate-y-0.5 transition-all">
                ▶ Özellikleri Keşfet
              </a>
            </div>

            <p className="text-white/60 text-sm flex items-center gap-2 flex-wrap">
              <span>✓</span> Kredi kartı gerekmez &nbsp;·&nbsp;
              <span>✓</span> 5 dakikada kurulum &nbsp;·&nbsp;
              <span>✓</span> İstediğin zaman iptal
            </p>

            <div className="flex items-center gap-2 pt-2 flex-wrap">
              {HERO_CHIPS.map(l => (
                <span key={l} className="px-3 py-1 rounded-lg bg-white/10 text-white/70 text-xs border border-white/10 hover:bg-white/15 transition-colors">{l}</span>
              ))}
            </div>
          </div>

          {/* Sağ — mock UI */}
          <div className="hidden lg:flex justify-center items-center relative h-[520px]">
            <div className="w-80 rounded-3xl overflow-hidden shadow-2xl border border-white/15" style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,.1)' }}>
              <div className="bg-gradient-to-r from-sky-600/80 to-blue-700/80 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-white/70 text-xs ml-2">servis.kooza.tr/panel</span>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex gap-2">
                  {[['📞', '142', 'Aktif Masa'], ['📞', '23', 'Bugün Sipariş'], ['⏰', '2', 'Bekleyen']].map(([ic, val, lbl]) => (
                    <div key={lbl} className="flex-1 rounded-xl p-2.5 text-center" style={{ background: 'rgba(255,255,255,.08)' }}>
                      <p className="text-base">{ic}</p>
                      <p className="text-white text-sm font-bold">{val}</p>
                      <p className="text-white/50 text-xs">{lbl}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,.06)' }}>
                  <p className="text-white/60 text-xs mb-2">Açık Masalar</p>
                  {[['09:00', 'İş #1', 'Aktif'], ['10:30', 'İş #2', 'Devam'], ['13:00', 'İş #3', 'Bekliyor'], ['15:00', 'İş #4', 'Tamamlandı']].map(([t, n, s]) => (
                    <div key={t} className="flex items-center gap-2 py-1.5 border-b border-white/5 last:border-0">
                      <span className="text-sky-300 text-xs font-mono">{t}</span>
                      <span className="text-white text-xs flex-1">{n}</span>
                      <span className="text-white/50 text-xs">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <MockCard className="-top-6 -left-10" style={{ animation: 'float 3s ease-in-out infinite' }}>
              <p className="text-white text-xs font-semibold">✅ Yeni Çağrı</p>
              <p className="text-white/60 text-xs mt-0.5">Masa 12 · Karışık ızgara</p>
            </MockCard>
            <MockCard className="bottom-10 -right-8" style={{ animation: 'float 3s ease-in-out infinite 1.5s' }}>
              <p className="text-green-400 text-sm font-bold">₺18.450</p>
              <p className="text-white/60 text-xs">SLA uyumu (%)</p>
            </MockCard>
            <MockCard className="top-1/2 -right-12" style={{ animation: 'float 3s ease-in-out infinite 1s' }}>
              <p className="text-white text-xs">💬 WhatsApp gönderildi</p>
              <p className="text-white/50 text-xs mt-0.5">Masa 7 · 4 kişilik</p>
            </MockCard>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 80L1440 80L1440 20C1200 80 900 0 720 20C540 40 240 80 0 20Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ═══ İSTATİSTİKLER ═══ */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ SEKTÖR ŞERIDI ═══ */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center text-sm font-semibold text-gray-500 mb-6 uppercase tracking-wider">
            Tüm sektörler için
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SECTORS.map(cat => (
              <div key={cat.label} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-700 shadow-sm">
                <span className="text-base">{cat.icon}</span>
                <span className="font-medium">{cat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ÖZELLİKLER ═══ */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-4">✨ ÖZELLİKLER</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Tek Panelde Her Şey</h2>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
              İşinizi büyütmek için ihtiyacınız olan tüm araçlar — dağıtık sistemler ve Excel dosyalarına veda edin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="group bg-white border border-gray-100 rounded-2xl p-6 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-500/5 hover:-translate-y-1 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NASIL ÇALIŞIR ═══ */}
      <section id="how" className="py-20 bg-gradient-to-br from-sky-50 to-blue-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-4">🚀 HIZLI BAŞLANGIÇ</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">3 Adımda Dijitalleşin</h2>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">5 dakikada kurulumdan ilk kayıda — aynı gün kullanıma hazır.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: '🏫', title: 'Kaydolun', desc: 'İşletme adınız, telefonunuz ve e-postanızla 1 dakikada hesap oluşturun. Kredi kartı istenmez.' },
              { step: '02', icon: '⚙️', title: 'Ayarlayın', desc: 'Menünüzü, masa planını, kasa ayarlarını girin. İsterseniz kurulum desteğimizden yararlanın.' },
              { step: '03', icon: '🚀', title: 'Başlayın', desc: 'Müşterilerinizi içe aktarın, müşterilere portal linkini gönderin. Tüm işletmeniz dijital!' },
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="text-6xl font-black text-sky-100 absolute -top-4 left-1/2 -translate-x-1/2 select-none">{item.step}</div>
                <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
                {i < 2 && <div className="hidden md:block absolute top-1/2 -right-4 text-gray-300 text-2xl z-10">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NEDEN KOOZA SERVİS ═══ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-4">💎 NEDEN KOOZA SERVİS?</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Excel ve WhatsApp'a Veda</h2>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
              Geleneksel yöntemlerin dertlerinden kurtulun. İşte kooza Servis'in farkı:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {[
              ['❌ Excel / WhatsApp', '✅ kooza Servis'],
              ['Müşteri WhatsApp grubu kafa karışıklığı', 'Müşteri portalı + birebir WhatsApp, %90 memnuniyet'],
              ['Personel/program takvimi kağıtta', 'Dijital takvim, otomatik hatırlatma'],
              ['Tahsilat takibi defterde, gecikme yüzde 30 normal', 'Otomatik fatura + hatırlatma, %92 tahsilat'],
              ['Raporlama elle yazılır, kayıp olur', 'Otomatik raporlama, PDF arşiv, dashboard'],
              ['Müşteri talep WhatsApp grupta dağılır', 'Form ile talep, müşteriye canlı durum'],
              ['Yıllık kapanış raporu Excel cehennemi', 'Tek tıkla yıllık rapor, gelir-gider, denetim'],
            ].map((row, i) => (
              <div key={i} className="contents">
                {i === 0 ? (
                  <>
                    <div className="p-4 rounded-2xl bg-red-50 text-red-700 font-bold text-center">{row[0]}</div>
                    <div className="p-4 rounded-2xl bg-green-50 text-green-700 font-bold text-center">{row[1]}</div>
                  </>
                ) : (
                  <>
                    <div className="p-4 rounded-2xl bg-gray-50 text-gray-600 text-sm flex items-start gap-2">
                      <span className="text-red-400 flex-shrink-0">✕</span> {row[0]}
                    </div>
                    <div className="p-4 rounded-2xl bg-sky-50 text-gray-800 text-sm flex items-start gap-2 border border-sky-100">
                      <span className="text-green-500 flex-shrink-0">✓</span> {row[1]}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FİYATLANDIRMA ═══ */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-4">💰 FİYATLANDIRMA</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Şeffaf Fiyat, Gizli Maliyet Yok</h2>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">KDV dahildir. İstediğiniz zaman iptal edebilir, plan değiştirebilirsiniz.</p>

            <div className="mt-6 inline-flex items-center gap-3 p-1.5 rounded-2xl bg-white shadow-sm">
              {[
                { key: 'monthly' as const, label: 'Aylık' },
                { key: 'yearly' as const, label: 'Yıllık', badge: '%25 indirim' },
              ].map(c => (
                <button
                  key={c.key}
                  onClick={() => setBillingCycle(c.key)}
                  className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    billingCycle === c.key
                      ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {c.label}
                    {c.badge && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${billingCycle === c.key ? 'bg-white/25' : 'bg-green-100 text-green-700'}`}>
                        {c.badge}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {PLANS.map((plan, i) => {
              const basePrice = plan.price;
              const isCustom = basePrice === null;
              const finalPrice = !isCustom && billingCycle === 'yearly'
                ? Math.round((basePrice as number) * 0.75) : basePrice;
              const yearlyTotal = !isCustom && billingCycle === 'yearly'
                ? Math.round((basePrice as number) * 0.75) * 12 : null;
              return (
                <div
                  key={plan.key}
                  className={`relative rounded-3xl p-8 transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-br from-sky-600 to-blue-700 text-white shadow-2xl shadow-sky-500/30 scale-105 -mt-4 border border-sky-400'
                      : 'bg-white border border-gray-200 hover:border-sky-200 hover:shadow-xl'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                      ⭐ EN ÇOK TERCİH EDİLEN
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className={`text-2xl font-black mb-1 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                      {plan.name}
                    </h3>
                    {plan.desc && (
                      <p className={`text-sm ${plan.popular ? 'text-white/70' : 'text-gray-500'}`}>
                        {plan.desc}
                      </p>
                    )}
                  </div>

                  <div className="mb-6">
                    {isCustom ? (
                      <>
                        <span className={`text-4xl font-black ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                          Özel Fiyat
                        </span>
                        <p className={`text-xs mt-1 ${plan.popular ? 'text-white/60' : 'text-gray-500'}`}>
                          İletişime geçin
                        </p>
                      </>
                    ) : (
                      <>
                        <span className={`text-5xl font-black ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                          ₺{Number(finalPrice).toLocaleString('tr-TR')}
                        </span>
                        <span className={`text-sm ml-1 ${plan.popular ? 'text-white/60' : 'text-gray-400'}`}>/ay</span>
                        {billingCycle === 'yearly' && (
                          <>
                            <span className={`ml-2 text-xs line-through ${plan.popular ? 'text-white/40' : 'text-gray-300'}`}>
                              ₺{Number(basePrice).toLocaleString('tr-TR')}
                            </span>
                            <p className={`text-xs mt-1 ${plan.popular ? 'text-white/70' : 'text-gray-500'}`}>
                              Yıllık toplam ₺{Number(yearlyTotal).toLocaleString('tr-TR')} · tek seferde ödeme
                            </p>
                          </>
                        )}
                      </>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className={`flex items-center gap-2.5 text-sm ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${plan.popular ? 'bg-white/20 text-white' : 'bg-green-100 text-green-600'}`}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={isCustom ? '#contact' : '/login'}
                    className={`w-full text-center block py-3.5 rounded-2xl font-bold text-sm transition-all hover:-translate-y-0.5 ${
                      plan.popular
                        ? 'bg-white text-sky-700 hover:bg-gray-50 shadow-lg'
                        : 'bg-sky-600 text-white hover:bg-sky-700 shadow-lg shadow-sky-500/25'
                    }`}
                  >
                    {isCustom ? 'Teklif Al' : '14 Gün Ücretsiz Dene'}
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            kooza Bundle (10 ürün) ile ₺1.499/ay'a tüm ürünlere sahip ol →&nbsp;
            <a href="https://kooza.tr/fiyatlandirma" className="text-sky-600 font-semibold hover:underline">Detay</a>
          </p>
        </div>
      </section>

      {/* ═══ YORUMLAR ═══ */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-4">⭐ KULLANICI YORUMLARI</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Yüzlerce İşletme Güveniyor</h2>
            <p className="text-lg text-gray-600 mt-4">Gerçek kullanıcılarımızın deneyimleri</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((tm) => (
              <div key={tm.name} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(tm.rating)].map((_, s) => <span key={s} className="text-yellow-400 text-sm">★</span>)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{tm.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                    {tm.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{tm.name}</p>
                    <p className="text-xs text-gray-500">{tm.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SSS ═══ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-4">❓ SIKÇA SORULANLAR</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Aklınızdaki Sorular</h2>
            <p className="text-lg text-gray-600 mt-4">Cevabı burada bulamadığınız soru varsa bize yazın.</p>
          </div>

          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-gray-50 transition"
                >
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">{item.q}</span>
                  <span className={`text-sky-500 text-xl flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA + İLETİŞİM ═══ */}
      <section id="contact" className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #1e40af 100%)' }}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Restoranınızı Büyütmeye<br />
            <span className="text-yellow-300">Bugün Başlayın</span>
          </h2>
          <p className="text-white/80 text-lg mb-8">
            14 gün boyunca tüm özellikler ücretsiz — kredi kartı istenmez, istediğiniz zaman iptal edebilirsiniz.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Link href="https://kooza.tr/kayit" className="inline-flex items-center px-8 py-4 rounded-xl text-base font-bold bg-white text-sky-700 hover:bg-gray-50 shadow-2xl hover:-translate-y-1 transition-all">
              🚀 Hemen Ücretsiz Dene
            </Link>
            <a href="tel:+905414142942" className="inline-flex items-center px-8 py-4 rounded-xl text-base font-bold text-white border-2 border-white/30 hover:border-white/60 hover:-translate-y-1 transition-all">
              📞 Bizi Arayın
            </a>
          </div>

          {/* İletişim kartları */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 max-w-3xl mx-auto">
            <a href="tel:+905414142942" className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 hover:bg-white/15 transition">
              <div className="text-2xl mb-1">📱</div>
              <p className="text-white/70 text-xs">Telefon</p>
              <p className="text-white font-semibold text-sm">+90 541 414 29 42</p>
            </a>
            <a href="mailto:info@kooza.tr" className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 hover:bg-white/15 transition">
              <div className="text-2xl mb-1">📧</div>
              <p className="text-white/70 text-xs">E-posta</p>
              <p className="text-white font-semibold text-sm">info@kooza.tr</p>
            </a>
            <a href="https://wa.me/905414142942" target="_blank" rel="noreferrer" className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 hover:bg-white/15 transition">
              <div className="text-2xl mb-1">💬</div>
              <p className="text-white/70 text-xs">WhatsApp</p>
              <p className="text-white font-semibold text-sm">Anında yanıt</p>
            </a>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-gray-950 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <KoozaLogo small dark />
                <span className="text-white font-bold">kooza Servis</span>
              </div>
              <p className="text-sm leading-relaxed">
                Türkiye.nin yeni nesil kooza Servis. Binlerce işletme bize güveniyor. kooza ekosistemi.
              </p>
              <div className="flex gap-2 mt-4">
                {['📘', '📸', '🐦', '💼'].map((ic, i) => (
                  <a key={i} href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition">{ic}</a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Ürün</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition">Özellikler</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Fiyatlar</a></li>
                <li><a href="#how" className="hover:text-white transition">Nasıl Çalışır</a></li>
                <li><Link href="https://kooza.tr/kayit" className="hover:text-white transition">Demo</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-sm font-semibold mb-3">kooza Ekosistemi</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://kooza.tr" target="_blank" rel="noreferrer" className="hover:text-white transition">kooza.tr ↗</a></li>
                <li><a href="https://randevu.kooza.tr" target="_blank" rel="noreferrer" className="hover:text-white transition">Randevu</a></li>
                <li><a href="https://mesken.kooza.tr" target="_blank" rel="noreferrer" className="hover:text-white transition">Mesken</a></li>
                <li><a href="https://hukuk.kooza.tr" target="_blank" rel="noreferrer" className="hover:text-white transition">Hukuk</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Destek</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#faq" className="hover:text-white transition">SSS</a></li>
                <li><a href="mailto:info@kooza.tr" className="hover:text-white transition">info@kooza.tr</a></li>
                <li><a href="tel:+905414142942" className="hover:text-white transition">+90 541 414 29 42</a></li>
                <li><Link href="https://kooza.tr/kayit" className="hover:text-white transition">Giriş Yap</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
            <p>© {new Date().getFullYear()} kooza Servis. Tüm hakları saklıdır.</p>
            <div className="flex flex-wrap gap-4">
              <a href="https://kooza.tr/gizlilik-politikasi" className="hover:text-white transition">Gizlilik Politikası</a>
              <a href="https://kooza.tr/cerez-politikasi" className="hover:text-white transition">Çerezler</a>
              <a href="https://kooza.tr/kvkk" className="hover:text-white transition">KVKK</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
}

function KoozaLogo({ small = false, dark = false }: { small?: boolean; dark?: boolean }) {
  const color = dark ? '#FFFFFF' : '#714B67';
  const accentColor = dark ? '#FFC0CB' : '#875A7B';
  const className = small ? 'h-7' : 'h-9';
  return (
    <svg viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="18" cy="20" r="14" fill={color} />
      <circle cx="18" cy="20" r="6" fill={dark ? '#0A0A0A' : 'white'} />
      <circle cx="42" cy="20" r="14" fill="none" stroke={color} strokeWidth="5" />
      <circle cx="58" cy="6" r="3" fill={accentColor} />
    </svg>
  );
}
