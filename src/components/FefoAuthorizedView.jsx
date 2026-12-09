import React, { useState } from 'react'
import { formatDateES, formatLocation } from '../utils/fefo'

export default function FefoAuthorizedView({
  product,
  batch,
  initialBoxes = 1,
  onConfirmExit,
  onBackToScanner,
}) {
  const maxBoxes = Math.max(1, batch.boxes)
  const [boxes, setBoxes] = useState(Math.min(Math.max(1, initialBoxes), maxBoxes))

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between px-page-margin py-gutter-lg gap-gutter-lg">
      {/* Cabecera con botón atrás */}
      <header className="flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={onBackToScanner}
          aria-label="Volver al escáner"
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-optimal-container text-light-on-optimal-container font-label"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-signal" aria-hidden="true" />
          <span className="font-label text-label-sm">Salida Autorizada</span>
        </span>
      </header>

      {/* Confirmación en Verde con check grande */}
      <main className="flex-1 flex flex-col justify-center gap-gutter-lg">
        <div className="bg-light-optimal-container border-2 border-emerald-signal rounded-lg p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
          <div className="w-20 h-20 rounded-full bg-light-optimal text-light-on-optimal flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[48px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              check_circle
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile text-light-on-optimal-container text-balance">
            Lote correcto — Prioridad FEFO
          </h1>

          <p className="font-body text-body-lg text-light-on-optimal-container">
            {product.name} • Lote {batch.id} verificado
          </p>
        </div>

        {/* Detalles de ubicación y fecha */}
        <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md">
          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="bg-light-surface-container-low rounded p-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-gutter-xs">
                Ubicación
              </span>
              <p className="font-title text-title-lg text-light-on-surface">
                {formatLocation(batch)}
              </p>
            </div>
            <div className="bg-light-surface-container-low rounded p-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-gutter-xs">
                Vencimiento
              </span>
              <p className="font-mono text-mono-lg text-light-optimal tabular-nums">
                {formatDateES(batch.expiryDate)}
              </p>
            </div>
          </div>

          {/* Contador rápido para confirmar cuántas cajas se retiran */}
          <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
            <div>
              <span id="stp-auth-label" className="font-label text-label-lg text-light-on-surface block">
                Cajas a retirar
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Disponibles: {batch.boxes} cajas
              </span>
            </div>

            <div
              role="group"
              aria-labelledby="stp-auth-label"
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
                onClick={() => setBoxes((b) => Math.min(maxBoxes, b + 1))}
                aria-label="Aumentar cajas"
                className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]"
              >
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  add
                </span>
              </button>
            </div>
          </div>
        </article>
      </main>

      {/* Botón grande de Confirmar Salida */}
      <footer>
        <button
          type="button"
          onClick={() => onConfirmExit(batch.id, boxes)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[60px] px-gutter-lg py-gutter-md rounded-md bg-light-optimal text-light-on-optimal font-headline text-label-lg transition-colors active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            check_circle
          </span>
          <span>Confirmar Salida</span>
        </button>
      </footer>
    </div>
  )
}
