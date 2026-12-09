import React from 'react'

export default function EmployeeHome({ userName, onSwitchToAdmin, onOpenScanner }) {
  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between px-page-margin py-gutter-lg">
      {/* Encabezado con saludo, rol activo y acceso rápido a cambio de usuario */}
      <header className="flex items-start justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container">
            <span className="w-2 h-2 rounded-full bg-emerald-signal" aria-hidden="true" />
            <span className="font-label text-label-sm">Modo Empleado</span>
          </div>
          <h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">
            Hola, {userName}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            La Alegría • Bodega 2×2m
          </p>
        </div>

        <button
          type="button"
          onClick={onSwitchToAdmin}
          aria-label="Cambiar a modo administrador"
          className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface transition-colors hover:bg-light-surface-container-low active:scale-[0.97]"
        >
          <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant" aria-hidden="true">
            switch_account
          </span>
          <span className="font-label text-label-sm text-light-on-surface">Admin</span>
        </button>
      </header>

      {/* Centro de la pantalla: Solo dos botones gigantes, claros y táctiles */}
      <main className="flex-1 flex flex-col justify-center gap-gutter-lg my-gutter-xl">
        <button
          type="button"
          onClick={() => onOpenScanner('entrada')}
          className="w-full min-h-[176px] text-left bg-light-primary-container border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md text-light-on-primary-container transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center justify-between w-full">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant">
              <span className="material-symbols-outlined text-[34px]" aria-hidden="true">
                qr_code_scanner
              </span>
            </span>
            <span className="material-symbols-outlined text-[28px] text-light-on-primary-container" aria-hidden="true">
              arrow_forward
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-light-on-primary-container">
              Recibir Mercancía
            </h2>
            <p className="font-body text-body-lg text-light-on-primary-container">
              Escanear Entrada
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenScanner('salida')}
          className="w-full min-h-[176px] text-left bg-light-warning-container border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md text-light-on-warning-container transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center justify-between w-full">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-md bg-light-surface-container-lowest text-light-warning border border-light-outline-variant">
              <span className="material-symbols-outlined text-[34px]" aria-hidden="true">
                outbox
              </span>
            </span>
            <span className="material-symbols-outlined text-[28px] text-light-on-warning-container" aria-hidden="true">
              arrow_forward
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-light-on-warning-container">
              Sacar de Bodega
            </h2>
            <p className="font-body text-body-lg text-light-on-warning-container">
              Escanear Salida
            </p>
          </div>
        </button>
      </main>

      {/* Pie minimalista de estado FEFO */}
      <footer className="flex items-center justify-center gap-gutter-sm py-gutter-sm px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
        <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
          verified_user
        </span>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Control estricto FEFO activo
        </p>
      </footer>
    </div>
  )
}
