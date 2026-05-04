'use client'

import { useState } from 'react'

const PRODUCTS = [
  { id: 1, name: 'Kahve', price: 45, emoji: '☕', category: 'İçecek' },
  { id: 2, name: 'Latte', price: 65, emoji: '🥛', category: 'İçecek' },
  { id: 3, name: 'Çay', price: 25, emoji: '🍵', category: 'İçecek' },
  { id: 4, name: 'Cappuccino', price: 65, emoji: '☕', category: 'İçecek' },
  { id: 5, name: 'Ayran', price: 20, emoji: '🥛', category: 'İçecek' },
  { id: 6, name: 'Cheesecake', price: 95, emoji: '🍰', category: 'Tatlı' },
  { id: 7, name: 'Brownie', price: 75, emoji: '🍫', category: 'Tatlı' },
  { id: 8, name: 'Tiramisu', price: 110, emoji: '🍮', category: 'Tatlı' },
  { id: 9, name: 'Hamburger', price: 185, emoji: '🍔', category: 'Yemek' },
  { id: 10, name: 'Pizza', price: 220, emoji: '🍕', category: 'Yemek' },
  { id: 11, name: 'Tost', price: 95, emoji: '🥪', category: 'Yemek' },
  { id: 12, name: 'Salata', price: 130, emoji: '🥗', category: 'Yemek' },
]

const TABLES = [
  { id: 1, name: 'M1', occupied: true, total: 245, time: '14:32' },
  { id: 2, name: 'M2', occupied: false, total: 0, time: null },
  { id: 3, name: 'M3', occupied: true, total: 580, time: '13:15' },
  { id: 4, name: 'M4', occupied: false, total: 0, time: null },
  { id: 5, name: 'M5', occupied: true, total: 125, time: '14:50' },
  { id: 6, name: 'M6', occupied: false, total: 0, time: null },
  { id: 7, name: 'M7', occupied: false, total: 0, time: null },
  { id: 8, name: 'M8', occupied: true, total: 420, time: '13:48' },
]

export default function DemoPOS() {
  const [selectedTable, setSelectedTable] = useState(1)
  const [cart, setCart] = useState<Array<{ id: number; name: string; price: number; emoji: string; qty: number }>>([
    { id: 1, name: 'Kahve', price: 45, emoji: '☕', qty: 2 },
    { id: 9, name: 'Hamburger', price: 185, emoji: '🍔', qty: 1 },
  ])
  const [activeCategory, setActiveCategory] = useState('Hepsi')

  const categories = ['Hepsi', 'İçecek', 'Tatlı', 'Yemek']
  const filteredProducts = activeCategory === 'Hepsi' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory)

  const addToCart = (product: typeof PRODUCTS[0]) => {
    const existing = cart.find(c => c.id === product.id)
    if (existing) {
      setCart(cart.map(c => c.id === product.id ? { ...c, qty: c.qty + 1 } : c))
    } else {
      setCart([...cart, { ...product, qty: 1 }])
    }
  }

  const updateQty = (id: number, delta: number) => {
    setCart(cart.map(c => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c).filter(c => c.qty > 0))
  }

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0)

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <header style={{
        background: 'linear-gradient(90deg, #714B67, #875A7B)',
        color: 'white',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 24 }}>🍽️</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>kooza Servis · Demo POS</div>
            <div style={{ fontSize: 11, opacity: 0.85 }}>Demo Restoran · Vardiya: 09:00-22:00</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(255,255,255,0.2)', borderRadius: 999, fontWeight: 700 }}>
            ⚠️ DEMO MOD · Veriler kaydedilmez
          </span>
          <a href="/" style={{ color: 'white', fontSize: 13, textDecoration: 'underline', opacity: 0.9 }}>← Ana Sayfa</a>
        </div>
      </header>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '180px 1fr 380px', gap: 0 }}>
        {/* Tables (left sidebar) */}
        <aside style={{ background: 'white', padding: 16, borderRight: '1px solid #e5e7eb' }}>
          <h3 style={{ fontSize: 11, fontWeight: 800, color: '#6b7280', letterSpacing: 1, marginBottom: 12 }}>MASALAR</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {TABLES.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTable(t.id)}
                style={{
                  padding: '12px 4px',
                  borderRadius: 10,
                  border: selectedTable === t.id ? '2px solid #714B67' : '1px solid #e5e7eb',
                  background: t.occupied ? '#fef3c7' : '#f0fdf4',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 800, color: t.occupied ? '#92400e' : '#166534' }}>{t.name}</div>
                {t.occupied ? (
                  <>
                    <div style={{ fontSize: 10, color: '#92400e' }}>{t.time}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#92400e' }}>{t.total} ₺</div>
                  </>
                ) : (
                  <div style={{ fontSize: 10, color: '#166534' }}>BOŞ</div>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Products grid (center) */}
        <main style={{ padding: 24 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                style={{
                  padding: '8px 18px',
                  borderRadius: 999,
                  border: 'none',
                  background: activeCategory === c ? '#714B67' : 'white',
                  color: activeCategory === c ? 'white' : '#374151',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                }}
              >
                {c}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
            {filteredProducts.map(p => (
              <button
                key={p.id}
                onClick={() => addToCart(p)}
                style={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: 12,
                  padding: 16,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#714B67'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(113,75,103,0.15)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#e5e7eb'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 6 }}>{p.emoji}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1f2937', marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#714B67' }}>{p.price} ₺</div>
              </button>
            ))}
          </div>
        </main>

        {/* Cart (right) */}
        <aside style={{ background: 'white', padding: 20, borderLeft: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
            padding: 14,
            borderRadius: 12,
            marginBottom: 16,
            border: '1px solid #f59e0b40',
          }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#92400e', letterSpacing: 1 }}>AKTİF MASA</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#92400e', fontFamily: 'monospace' }}>
              MASA M{selectedTable}
            </div>
            <div style={{ fontSize: 11, color: '#92400e' }}>{cart.length} ürün · {cart.reduce((s, c) => s + c.qty, 0)} adet</div>
          </div>

          <h3 style={{ fontSize: 11, fontWeight: 800, color: '#6b7280', letterSpacing: 1, marginBottom: 12 }}>ADİSYON</h3>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#9ca3af', fontSize: 13 }}>
                Adisyon boş<br/>Ürün ekle →
              </div>
            ) : cart.map(item => (
              <div key={item.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 0',
                borderBottom: '1px solid #f3f4f6',
              }}>
                <span style={{ fontSize: 22 }}>{item.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#1f2937' }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: '#6b7280' }}>{item.price} ₺ × {item.qty}</div>
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    style={{ width: 26, height: 26, borderRadius: 6, border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer' }}
                  >−</button>
                  <span style={{ width: 24, textAlign: 'center', fontWeight: 700, fontSize: 13, alignSelf: 'center' }}>{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    style={{ width: 26, height: 26, borderRadius: 6, border: '1px solid #714B67', background: '#714B67', color: 'white', cursor: 'pointer' }}
                  >+</button>
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#714B67', minWidth: 60, textAlign: 'right' }}>
                  {item.price * item.qty} ₺
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div style={{ borderTop: '2px dashed #e5e7eb', paddingTop: 16, marginTop: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#374151' }}>Toplam</span>
              <span style={{ fontSize: 28, fontWeight: 900, color: '#714B67', fontFamily: 'monospace' }}>{total} ₺</span>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{
                flex: 1,
                padding: '12px 0',
                background: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: 10,
                fontWeight: 800,
                fontSize: 14,
                cursor: 'pointer',
              }}>💳 Öde</button>
              <button style={{
                padding: '12px 14px',
                background: '#f3f4f6',
                color: '#374151',
                border: 'none',
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}>🖨️ Adisyon Yazdır</button>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom: features */}
      <div style={{ background: '#714B67', color: 'white', padding: 16, textAlign: 'center', fontSize: 13 }}>
        <strong>kooza Servis</strong> — Restoran/kafe POS · Adisyon · Masa yönetimi · Mutfak ekranı · Kurye · Garson sipariş ·
        <a href="https://kooza.tr/kayit?product=servis&plan=baslangic" style={{ color: '#FFC0CB', marginLeft: 8, fontWeight: 700, textDecoration: 'underline' }}>Şimdi başla →</a>
      </div>
    </div>
  )
}
