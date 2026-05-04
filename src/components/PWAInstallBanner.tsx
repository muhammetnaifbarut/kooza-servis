'use client'

import { useState, useEffect } from 'react'

declare global {
  interface Window {
    deferredInstallPrompt?: any
  }
}

const STORAGE_KEY = 'kooza_pwa_dismissed_at'

export function PWAInstallBanner({
  productName = 'kooza',
  productEmoji = '🦋',
}: {
  productName?: string
  productEmoji?: string
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [isIOS, setIsIOS] = useState(false)
  const [showIOSGuide, setShowIOSGuide] = useState(false)
  const [installEvent, setInstallEvent] = useState<any>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Check if already installed (running as PWA)
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return
    }

    // Check if user dismissed recently (last 7 days)
    const dismissed = localStorage.getItem(STORAGE_KEY)
    if (dismissed) {
      const dismissedAt = parseInt(dismissed)
      const sevenDaysMs = 7 * 24 * 60 * 60 * 1000
      if (Date.now() - dismissedAt < sevenDaysMs) return
    }

    // Detect device type
    const ua = navigator.userAgent.toLowerCase()
    const isIOSDevice = /iphone|ipad|ipod/.test(ua) && !/crios|fxios/.test(ua)
    setIsIOS(isIOSDevice)

    if (isIOSDevice) {
      // iOS - show after 3 seconds (Safari has no install API)
      setTimeout(() => setIsVisible(true), 3000)
      return
    }

    // Chrome/Edge (mobile or desktop) - listen for beforeinstallprompt
    // Bu event hem Android Chrome hem Windows/Mac Chrome+Edge'de çalışır
    const handler = (e: any) => {
      e.preventDefault()
      setInstallEvent(e)
      window.deferredInstallPrompt = e
      setIsVisible(true)
    }
    window.addEventListener('beforeinstallprompt', handler)

    // Fallback: after 5 seconds show banner anyway
    const timeout = setTimeout(() => {
      setIsVisible(true)
    }, 5000)

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
      clearTimeout(timeout)
    }
  }, [])

  const handleInstall = async () => {
    if (isIOS) {
      setShowIOSGuide(true)
      return
    }

    if (installEvent) {
      installEvent.prompt()
      const { outcome } = await installEvent.userChoice
      if (outcome === 'accepted') {
        setIsVisible(false)
        localStorage.setItem(STORAGE_KEY, '0') // mark as installed
      }
      return
    }

    // Fallback - open guide
    window.location.href = `https://kooza.tr/mobil-kurulum?app=${productName.toLowerCase().replace('kooza ', '')}`
  }

  const handleDismiss = () => {
    setIsVisible(false)
    localStorage.setItem(STORAGE_KEY, Date.now().toString())
  }

  if (!isVisible && !showIOSGuide) return null

  // iOS Guide Modal
  if (showIOSGuide) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
        onClick={() => setShowIOSGuide(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'white',
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            padding: 24,
            maxWidth: 500,
            width: '100%',
            maxHeight: '85vh',
            overflowY: 'auto',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 48, marginBottom: 8 }}>📱</div>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: '#1f2937', margin: 0 }}>
              {productEmoji} {productName} kurulumu
            </h2>
            <p style={{ color: '#6b7280', fontSize: 14, marginTop: 4 }}>iPhone için 3 adım</p>
          </div>

          <Step num={1} title="Aşağıdaki paylaş ikonuna bas">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: '#f0f9ff',
                padding: 12,
                borderRadius: 12,
                marginTop: 8,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 36,
                  border: '2px solid #0284c7',
                  borderRadius: 6,
                  position: 'relative',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 2,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    color: '#0284c7',
                    fontSize: 16,
                  }}
                >
                  ↑
                </div>
              </div>
              <div style={{ fontSize: 13, color: '#0c4a6e' }}>
                Safari&apos;nin <strong>alt menüsünde</strong> ortadaki kutu+yukarı ok
              </div>
            </div>
          </Step>

          <Step num={2} title="'Ana Ekrana Ekle' seç">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: '#f9fafb',
                padding: 12,
                borderRadius: 12,
                marginTop: 8,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  background: '#dbeafe',
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                }}
              >
                ➕
              </div>
              <span style={{ fontWeight: 600, color: '#1f2937' }}>Ana Ekrana Ekle</span>
            </div>
          </Step>

          <Step num={3} title="'Ekle' bas, bitti! 🎉">
            <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>
              Telefon ana ekranında <strong>{productEmoji} {productName}</strong> ikonu çıkar.
            </p>
          </Step>

          <button
            onClick={() => setShowIOSGuide(false)}
            style={{
              width: '100%',
              padding: 14,
              background: '#714B67',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 14,
              marginTop: 16,
              cursor: 'pointer',
            }}
          >
            Anladım, deneyeceğim
          </button>
        </div>
      </div>
    )
  }

  // Banner
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 16,
        left: 16,
        right: 16,
        zIndex: 9999,
        background: 'white',
        border: '1px solid #e9d5ff',
        borderRadius: 18,
        boxShadow: '0 12px 40px rgba(113,75,103,0.25)',
        padding: 14,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        maxWidth: 480,
        margin: '0 auto',
        animation: 'slideUp 0.3s ease-out',
      }}
    >
      <style>{`@keyframes slideUp { from { transform: translateY(100px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`}</style>

      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          background: 'linear-gradient(135deg, #714B67, #FFC0CB)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          flexShrink: 0,
        }}
      >
        {productEmoji}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#1f2937' }}>
          💻 PC veya 📱 Telefonuna kur
        </div>
        <div style={{ fontSize: 12, color: '#6b7280' }}>
          Tek tık → masaüstü/ana ekranda app gibi
        </div>
      </div>

      <button
        onClick={handleInstall}
        style={{
          padding: '10px 16px',
          background: '#714B67',
          color: 'white',
          border: 'none',
          borderRadius: 10,
          fontWeight: 700,
          fontSize: 13,
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        Kur
      </button>

      <button
        onClick={handleDismiss}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#9ca3af',
          fontSize: 20,
          cursor: 'pointer',
          padding: 4,
        }}
        aria-label="Kapat"
      >
        ×
      </button>
    </div>
  )
}

function Step({
  num,
  title,
  children,
}: {
  num: number
  title: string
  children?: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
      <div
        style={{
          flexShrink: 0,
          width: 32,
          height: 32,
          borderRadius: 999,
          background: '#714B67',
          color: 'white',
          fontWeight: 800,
          fontSize: 13,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {num}
      </div>
      <div style={{ flex: 1 }}>
        <h4 style={{ fontWeight: 700, color: '#1f2937', margin: 0, fontSize: 14 }}>{title}</h4>
        {children}
      </div>
    </div>
  )
}
