import React, { useEffect, useRef, useState } from 'react'
import { LEVELS, SHELVES } from '../data/initialInventory'
import { formatDateES, parseDateESToISO } from '../utils/fefo'

export default function DualScanner({
  mode,
  products,
  batches,
  onBack,
  onValidateExit,
  onRegisterEntry,
}) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const [cameraState, setCameraState] = useState('initializing') // initializing | active | denied | unavailable
  const [torchOn, setTorchOn] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '')
  const [ocrDateText, setOcrDateText] = useState('15/02/2027')
  const [boxes, setBoxes] = useState(2)
  const [shelf, setShelf] = useState('B')
  const [level, setLevel] = useState(2)
  const [position, setPosition] = useState('Adelante')
  const [dateError, setDateError] = useState('')
  const [detectedBanner, setDetectedBanner] = useState('Código de barras + OCR listo')

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0]

  useEffect(() => {
    let cancelled = false
    let barcodeInterval = null

    async function startCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (!cancelled) setCameraState('unavailable')
        return
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop())
          return
        }
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
        setCameraState('active')

        if ('BarcodeDetector' in window) {
          try {
            const detector = new window.BarcodeDetector({
              formats: ['ean_13', 'ean_8', 'code_128', 'qr_code'],
            })
            barcodeInterval = setInterval(async () => {
              if (!videoRef.current || videoRef.current.readyState < 2) return
              try {
                const codes = await detector.detect(videoRef.current)
                if (codes.length > 0) {
                  const raw = codes[0].rawValue
                  const match = products.find((p) => p.barcode === raw)
                  if (match) {
                    setSelectedProductId(match.id)
                    setDetectedBanner(`Código detectado: ${raw}`)
                  } else {
                    setDetectedBanner(`Lectura: ${raw}`)
                  }
                }
              } catch {
                // Ignorar errores puntuales de frame
              }
            }, 900)
          } catch {
            // BarcodeDetector no disponible para estos formatos
          }
        }
      } catch {
        if (!cancelled) setCameraState('denied')
      }
    }

    startCamera()

    return () => {
      cancelled = true
      if (barcodeInterval) clearInterval(barcodeInterval)
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
      }
    }
  }, [products])

  const toggleTorch = async () => {
    const track = streamRef.current?.getVideoTracks?.()[0]
    if (!track || !track.getCapabilities) {
      setTorchOn((v) => !v)
      return
    }
    const caps = track.getCapabilities()
    if (caps.torch) {
      const next = !torchOn
      try {
        await track.applyConstraints({ advanced: [{ torch: next }] })
        setTorchOn(next)
      } catch {
        setTorchOn(next)
      }
    } else {
      setTorchOn((v) => !v)
    }
  }

  const applyPreset = (productId, dateES, label) => {
    setSelectedProductId(productId)
    setOcrDateText(dateES)
    setDateError('')
    setDetectedBanner(label)
  }

  const handleSubmit = () => {
    const iso = parseDateESToISO(ocrDateText)
    if (!iso) {
      setDateError('Ingresa una fecha válida en formato DD/MM/AAAA')
      return
    }
    setDateError('')
    if (mode === 'salida') {
      onValidateExit(selectedProduct.id, iso, boxes)
    } else {
      onRegisterEntry({
        productId: selectedProduct.id,
        expiryDate: iso,
        boxes,
        shelf,
        level: Number(level),
        position,
      })
    }
  }

  // Lotes disponibles del producto seleccionado para mostrar referencia rápida
  const productBatches = batches
    .filter((b) => b.productId === selectedProduct?.id && b.boxes > 0)
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-inverse-surface flex flex-col justify-between relative">
      {/* 55% Superior: Vista de cámara real + retículas código de barras y OCR */}
      <section className="relative w-full min-h-[340px] flex-1 overflow-hidden flex flex-col justify-between p-page-margin">
        {cameraState === 'active' ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        )}

        <div className="absolute inset-0 bg-light-inverse-surface/45" aria-hidden="true" />

        {/* Barra superior flotante */}
        <header className="relative z-10 flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver a inicio"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <div className="px-gutter-md py-gutter-xs rounded-full bg-light-inverse-surface/85 border border-light-outline-variant/40 text-light-inverse-on-surface">
            <span className="font-label text-label-sm">
              Escáner Dual • {mode === 'salida' ? 'Salida FEFO' : 'Entrada Bodega'}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleTorch}
            aria-label="Activar linterna"
            className={`inline-flex items-center justify-center w-12 h-12 rounded-full border ${
              torchOn
                ? 'bg-amber-signal text-light-on-warning-container border-amber-signal'
                : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              flashlight_on
            </span>
          </button>
        </header>

        {/* Guías de escaneo */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-gutter-sm my-auto py-gutter-sm">
          <div className="w-full max-w-[290px] h-28 rounded-md border-2 border-emerald-signal bg-light-inverse-surface/25 relative flex flex-col items-center justify-center p-gutter-sm">
            <span className="material-symbols-outlined text-[30px] text-emerald-signal mb-gutter-xs" aria-hidden="true">
              barcode_scanner
            </span>
            <span className="px-gutter-sm py-gutter-xs rounded bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-label-sm text-center">
              {detectedBanner}
            </span>
          </div>

          <div className="w-full max-w-[260px] rounded bg-light-inverse-surface/85 border-2 border-amber-signal px-gutter-md py-gutter-xs flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-[18px] text-amber-signal" aria-hidden="true">
                document_scanner
              </span>
              <span className="font-label text-label-sm text-light-inverse-on-surface">
                OCR Fecha
              </span>
            </div>
            <span className="font-mono text-mono-md text-amber-signal tabular-nums">
              {ocrDateText || 'DD/MM/AAAA'}
            </span>
          </div>

          {cameraState !== 'active' && (
            <p className="font-label text-label-sm text-slate-300 text-center bg-light-inverse-surface/75 px-gutter-sm py-gutter-xs rounded-full">
              {cameraState === 'denied'
                ? 'Cámara sin permiso — usa los accesos rápidos o entrada manual'
                : 'Vista previa lista — selecciona producto o usa cámara en dispositivo'}
            </p>
          )}
        </div>
      </section>

      {/* Tarjeta inferior deslizable */}
      <main className="relative z-20 w-full bg-light-surface-container-lowest rounded-t-xl border-t border-light-outline-variant px-page-margin pt-gutter-sm pb-gutter-lg flex flex-col gap-gutter-md">
        <div className="w-10 h-1.5 rounded-full bg-light-surface-container-high mx-auto" aria-hidden="true" />

        {/* Simulador rápido para probar FEFO en localhost al instante */}
        {mode === 'salida' && (
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Pruebas rápidas FEFO:
            </span>
            <div className="flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs">
              <button
                type="button"
                onClick={() => applyPreset('prod-leche', '15/02/2027', 'Leche lote nuevo (Bloqueo FEFO)')}
                className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container border border-coral-signal font-label text-label-sm"
              >
                Leche 15/02/2027 (Alerta)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('prod-leche', '12/12/2026', 'Leche lote prioritario (OK)')}
                className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-optimal-container text-light-on-optimal-container border border-emerald-signal font-label text-label-sm"
              >
                Leche 12/12/2026 (OK)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('prod-vainilla', '10/08/2027', 'Vainilla lote nuevo (Alerta)')}
                className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container border border-amber-signal font-label text-label-sm"
              >
                Vainilla 10/08/2027
              </button>
            </div>
          </div>
        )}

        {/* Selector de Producto */}
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between">
            <label htmlFor="scanner-product" className="font-label text-label-sm text-light-primary">
              Producto detectado
            </label>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-light-optimal-container text-light-on-optimal-container font-label text-label-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-signal" aria-hidden="true" />
              OCR OK
            </span>
          </div>
          <select
            id="scanner-product"
            value={selectedProductId}
            onChange={(e) => {
              const id = e.target.value
              setSelectedProductId(id)
              const first = batches
                .filter((b) => b.productId === id && b.boxes > 0)
                .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))[0]
              if (first && mode === 'salida') {
                setOcrDateText(formatDateES(first.expiryDate))
              }
            }}
            className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant font-headline text-title-lg text-light-on-surface py-gutter-sm px-gutter-md"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.unitLabel})
              </option>
            ))}
          </select>
          {productBatches[0] && (
            <p className="font-body text-body-md text-light-on-surface-variant">
              Lote más próximo: {formatDateES(productBatches[0].expiryDate)} • Estante {productBatches[0].shelf} - Nivel {productBatches[0].level}
            </p>
          )}
        </div>

        {/* Campo editable con la fecha leída por OCR */}
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="ocr-fecha" className="font-label text-label-sm text-light-on-surface-variant">
            Fecha de vencimiento (DD/MM/AAAA)
          </label>
          <div className="flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm">
            <span className="material-symbols-outlined text-[22px] text-light-on-surface-variant" aria-hidden="true">
              calendar_today
            </span>
            <input
              id="ocr-fecha"
              type="text"
              value={ocrDateText}
              onChange={(e) => setOcrDateText(e.target.value)}
              placeholder="DD/MM/AAAA"
              className="w-full bg-transparent border-0 p-0 font-mono text-mono-lg text-light-on-surface tabular-nums focus:ring-0"
            />
            <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
              edit
            </span>
          </div>
          {dateError && <span className="font-label text-label-sm text-light-error">{dateError}</span>}
        </div>

        {/* Ubicación en bodega 2x2m solo en modo Entrada */}
        {mode === 'entrada' && (
          <div className="grid grid-cols-3 gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="entry-shelf" className="font-label text-label-sm text-light-on-surface-variant">
                Estante
              </label>
              <select
                id="entry-shelf"
                value={shelf}
                onChange={(e) => setShelf(e.target.value)}
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant font-label text-label-lg text-light-on-surface py-gutter-sm"
              >
                {SHELVES.map((s) => (
                  <option key={s} value={s}>
                    Estante {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="entry-level" className="font-label text-label-sm text-light-on-surface-variant">
                Nivel
              </label>
              <select
                id="entry-level"
                value={level}
                onChange={(e) => setLevel(Number(e.target.value))}
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant font-label text-label-lg text-light-on-surface py-gutter-sm"
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    Nivel {l}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="entry-pos" className="font-label text-label-sm text-light-on-surface-variant">
                Posición
              </label>
              <select
                id="entry-pos"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant font-label text-label-lg text-light-on-surface py-gutter-sm"
              >
                <option value="Adelante">Adelante</option>
                <option value="Atrás">Atrás</option>
              </select>
            </div>
          </div>
        )}

        {/* Selector numérico grande con botones - y + */}
        <div className="flex items-center justify-between gap-gutter-md">
          <div>
            <span id="stp-scanner-label" className="font-label text-label-lg text-light-on-surface block">
              {mode === 'salida' ? 'Cajas a retirar' : 'Cajas recibidas'}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">Toca - o +</span>
          </div>

          <div
            role="group"
            aria-labelledby="stp-scanner-label"
            className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xs"
          >
            <button
              type="button"
              onClick={() => setBoxes((b) => Math.max(1, b - 1))}
              aria-label="Disminuir cajas"
              className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                remove
              </span>
            </button>
            <span className="w-12 text-center font-mono text-mono-lg text-light-on-surface tabular-nums">
              {boxes}
            </span>
            <button
              type="button"
              onClick={() => setBoxes((b) => Math.min(50, b + 1))}
              aria-label="Aumentar cajas"
              className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                add
              </span>
            </button>
          </div>
        </div>

        {/* Acción principal */}
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[56px] px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg transition-colors active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {mode === 'salida' ? 'fact_check' : 'inventory'}
          </span>
          <span>{mode === 'salida' ? 'Validar Lote FEFO' : 'Registrar Entrada en Bodega'}</span>
        </button>
      </main>
    </div>
  )
}
