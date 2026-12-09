import React from 'react'
import { formatDateES, formatLocation } from '../utils/fefo'

export default function FefoBlockedView({
  product,
  scannedExpiryISO,
  earliestBatch,
  onSelectCorrectBatch,
  onBackToScanner,
}) {
  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-error-container flex flex-col justify-between px-page-margin py-gutter-lg gap-gutter-lg">
      {/* Cabecera de alerta crítica FEFO */}
      <header className="flex items-center justify-between gap-gutter-sm">
        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container border border-coral-signal font-label"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            block
          </span>
          <span className="font-label text-label-sm">Bloqueo FEFO Activo</span>
        </span>

        <span className="font-mono text-mono-md text-light-on-error-container tabular-nums truncate">
          {product.name}
        </span>
      </header>

      {/* Contenido principal de alerta */}
      <main className="flex-1 flex flex-col justify-center gap-gutter-lg">
        <div className="flex flex-col items-center text-center gap-gutter-md">
          <div className="w-24 h-24 rounded-full bg-light-error text-light-on-error flex items-center justify-center border-4 border-light-surface-container-lowest">
            <span
              className="material-symbols-outlined text-[52px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              warning
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile text-light-on-error-container text-balance">
            ¡Alto! Hay otra opción que vence antes
          </h1>

          <p className="font-body text-body-lg text-light-on-error-container text-pretty">
            Escaneaste una caja con vencimiento{' '}
            <span className="font-mono font-bold tabular-nums">{formatDateES(scannedExpiryISO)}</span>,
            pero existe stock más antiguo en bodega.
          </p>
        </div>

        {/* Tarjeta destacada indicando exactamente qué buscar */}
        <article className="w-full bg-light-surface-container-lowest border-2 border-coral-signal rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <span className="font-label text-label-sm text-light-error">LOTE PRIORITARIO</span>
            <span
              role="status"
              className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label shrink-0"
            >
              <span className="font-label text-label-sm">Quedan {earliestBatch.boxes} cajas</span>
            </span>
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-error-container text-light-error shrink-0">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                event_busy
              </span>
            </span>
            <div>
              <span className="font-body text-body-md text-light-on-surface-variant block">
                Lote {earliestBatch.id}
              </span>
              <p className="font-mono text-mono-lg text-light-on-surface tabular-nums">
                Vence el {formatDateES(earliestBatch.expiryDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-md bg-light-warning-container rounded-md p-gutter-md border border-amber-signal">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-lowest text-light-warning shrink-0">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                shelves
              </span>
            </span>
            <div>
              <span className="font-label text-label-sm text-light-on-warning-container block">
                Ubicación exacta
              </span>
              <p className="font-headline text-headline-md text-light-on-warning-container">
                {formatLocation(earliestBatch)}
              </p>
            </div>
          </div>
        </article>
      </main>

      {/* Acciones */}
      <footer className="flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={() => onSelectCorrectBatch(earliestBatch)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[60px] px-gutter-lg py-gutter-md rounded-md bg-light-error text-light-on-error font-headline text-label-lg transition-colors active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            qr_code_scanner
          </span>
          <span>Entendido, usar lote prioritario</span>
        </button>

        <button
          type="button"
          onClick={onBackToScanner}
          className="w-full inline-flex items-center justify-center min-h-[44px] rounded-md text-light-on-error-container font-label text-label-sm hover:underline"
        >
          Volver al escáner
        </button>
      </footer>
    </div>
  )
}
