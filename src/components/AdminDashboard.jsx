import React, { useState } from 'react'
import { LEVELS, SHELVES } from '../data/initialInventory'
import {
  daysUntilExpiry,
  exportInventoryCSV,
  formatDateES,
  formatLocation,
  getBatchStatus,
} from '../utils/fefo'

export default function AdminDashboard({
  products,
  batches,
  logs,
  activeUser,
  onSwitchToEmployee,
  onOpenScanner,
  onAddProduct,
  onResetDemo,
  onSwitchUser,
}) {
  const [tab, setTab] = useState('dashboard') // dashboard | ubicaciones | logs
  const [filter, setFilter] = useState('todos') // todos | optimo | proximo | critico
  const [newProdName, setNewProdName] = useState('')
  const [newProdBarcode, setNewProdBarcode] = useState('')
  const [newProdUnit, setNewProdUnit] = useState('Caja x 12 uds')
  const [newProdMin, setNewProdMin] = useState(4)

  const activeBatches = batches.filter((b) => b.boxes > 0)

  // Cálculo de métricas para tarjetas resumen
  const totalBoxes = activeBatches.reduce((sum, b) => sum + b.boxes, 0)
  const lowStockProducts = products.filter((p) => {
    const sum = activeBatches
      .filter((b) => b.productId === p.id)
      .reduce((s, b) => s + b.boxes, 0)
    return sum <= p.minStockBoxes
  })
  const expiringUnder5Days = activeBatches.filter((b) => daysUntilExpiry(b.expiryDate) <= 5).length

  const statusBadge = (status) => {
    if (status === 'critico') {
      return (
        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container font-label shrink-0">
          <span className="w-2 h-2 rounded-full bg-coral-signal" aria-hidden="true" />
          <span className="font-label text-label-sm">Crítico</span>
        </span>
      )
    }
    if (status === 'proximo') {
      return (
        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label shrink-0">
          <span className="w-2 h-2 rounded-full bg-amber-signal" aria-hidden="true" />
          <span className="font-label text-label-sm">Próximo</span>
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-optimal-container text-light-on-optimal-container font-label shrink-0">
        <span className="w-2 h-2 rounded-full bg-emerald-signal" aria-hidden="true" />
        <span className="font-label text-label-sm">Óptimo</span>
      </span>
    )
  }

  const handleCreateProduct = (e) => {
    e.preventDefault()
    if (!newProdName.trim()) return
    onAddProduct({
      name: newProdName.trim(),
      barcode: newProdBarcode.trim() || String(7700000000000 + Math.floor(Math.random() * 9999999)),
      unitLabel: newProdUnit.trim() || 'Caja x 12 uds',
      minStockBoxes: Number(newProdMin) || 4,
    })
    setNewProdName('')
    setNewProdBarcode('')
  }

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between pb-24">
      <div className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-md">
        {/* Encabezado */}
        <header className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <span className="font-label text-label-sm text-light-primary">
                Modo Administrador • {activeUser}
              </span>
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                {tab === 'dashboard'
                  ? 'Auditoría Sanitaria'
                  : tab === 'ubicaciones'
                    ? 'Bodega 2×2m y Catálogo'
                    : 'Usuarios y Logs FEFO'}
              </h1>
            </div>
            <button
              type="button"
              onClick={onSwitchToEmployee}
              aria-label="Cambiar a modo empleado"
              className="no-print inline-flex items-center gap-gutter-xs min-h-[40px] px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                switch_account
              </span>
              <span className="font-label text-label-sm">Empleado</span>
            </button>
          </div>

          {tab === 'dashboard' && (
            <div className="no-print grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => exportInventoryCSV(products, batches)}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-headline text-label-sm active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  download
                </span>
                <span>Exportar CSV</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-headline text-label-sm active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  print
                </span>
                <span>Imprimir PDF</span>
              </button>
            </div>
          )}
        </header>

        {/* TAB 1: DASHBOARD AUDITORÍA */}
        {tab === 'dashboard' && (
          <>
            <nav aria-label="Filtros por estado de semáforo" className="no-print flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs">
              {[
                { key: 'todos', label: 'Todos', dot: null },
                { key: 'optimo', label: 'Óptimo', dot: 'bg-emerald-signal' },
                { key: 'proximo', label: 'Próximo', dot: 'bg-amber-signal' },
                { key: 'critico', label: 'Crítico', dot: 'bg-coral-signal' },
              ].map((item) => {
                const active = filter === item.key
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    className={`shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-sm ${
                      active
                        ? 'bg-light-inverse-surface text-light-inverse-on-surface'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface'
                    }`}
                  >
                    {item.dot && <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`} aria-hidden="true" />}
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </nav>

            <section aria-label="Resumen rápido" className="grid grid-cols-3 gap-gutter-sm items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Total cajas</span>
                <p className="font-mono text-mono-lg text-light-on-surface tabular-nums">{totalBoxes}</p>
              </article>
              <article className="h-full bg-light-warning-container border border-amber-signal rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-warning-container">Stock mínimo</span>
                <p className="font-mono text-mono-lg text-light-on-warning-container tabular-nums">
                  {lowStockProducts.length}
                </p>
              </article>
              <article className="h-full bg-light-error-container border border-coral-signal rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-error-container">Vencen ≤ 5d</span>
                <p className="font-mono text-mono-lg text-light-on-error-container tabular-nums">
                  {expiringUnder5Days}
                </p>
              </article>
            </section>

            <main className="flex flex-col gap-gutter-md">
              {products.map((product) => {
                const prodBatches = activeBatches
                  .filter((b) => b.productId === product.id)
                  .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
                  .filter((b) => filter === 'todos' || getBatchStatus(b.expiryDate) === filter)

                if (prodBatches.length === 0) return null

                const totalProdBoxes = activeBatches
                  .filter((b) => b.productId === product.id)
                  .reduce((s, b) => s + b.boxes, 0)
                const isLow = totalProdBoxes <= product.minStockBoxes

                return (
                  <section key={product.id} className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <h2 className="font-title text-title-lg text-light-on-surface">{product.name}</h2>
                      {isLow && (
                        <span className="px-gutter-sm py-0.5 rounded-full bg-light-warning-container text-light-on-warning-container font-label text-label-sm">
                          Stock bajo ({totalProdBoxes}/{product.minStockBoxes})
                        </span>
                      )}
                    </div>

                    {prodBatches.map((batch) => {
                      const status = getBatchStatus(batch.expiryDate)
                      return (
                        <article
                          key={batch.id}
                          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm"
                        >
                          <div className="flex flex-col gap-gutter-xs">
                            <div className="flex items-center gap-gutter-xs flex-wrap">
                              <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low font-label text-label-sm text-light-on-surface">
                                {formatLocation(batch)}
                              </span>
                              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                                {batch.boxes} cajas
                              </span>
                            </div>
                            <p
                              className={`font-mono text-mono-md tabular-nums ${
                                status === 'critico'
                                  ? 'text-light-error'
                                  : status === 'proximo'
                                    ? 'text-light-warning'
                                    : 'text-light-on-surface-variant'
                              }`}
                            >
                              Caduca: {formatDateES(batch.expiryDate)} • {batch.id}
                            </p>
                          </div>
                          {statusBadge(status)}
                        </article>
                      )
                    })}
                  </section>
                )
              })}
            </main>
          </>
        )}

        {/* TAB 2: UBICACIONES 2x2m Y CATÁLOGO */}
        {tab === 'ubicaciones' && (
          <main className="flex flex-col gap-gutter-lg">
            <section className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Distribución física de la bodega 2×2m por Estante (A, B, C) y Nivel (1, 2, 3).
              </p>

              {SHELVES.map((shelf) => (
                <div
                  key={shelf}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <h2 className="font-headline text-title-lg text-light-primary">Estante {shelf}</h2>
                  <div className="flex flex-col gap-gutter-xs">
                    {LEVELS.map((level) => {
                      const cellBatches = activeBatches.filter(
                        (b) => b.shelf === shelf && b.level === level
                      )
                      return (
                        <div
                          key={level}
                          className="bg-light-surface-container-low rounded p-gutter-sm flex flex-col gap-gutter-xs"
                        >
                          <span className="font-label text-label-sm text-light-on-surface-variant">
                            Nivel {level}
                          </span>
                          {cellBatches.length === 0 ? (
                            <span className="font-body text-body-md text-light-outline">Espacio libre</span>
                          ) : (
                            cellBatches.map((b) => {
                              const p = products.find((pr) => pr.id === b.productId)
                              return (
                                <div
                                  key={b.id}
                                  className="flex items-center justify-between gap-gutter-xs text-body-md"
                                >
                                  <span className="font-medium text-light-on-surface">
                                    {p?.name} ({b.boxes} cajas)
                                  </span>
                                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                                    {formatDateES(b.expiryDate)}
                                  </span>
                                </div>
                              )
                            })
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </section>

            {/* Alta rápida de producto al catálogo */}
            <form
              onSubmit={handleCreateProduct}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm"
            >
              <h2 className="font-headline text-title-lg text-light-on-surface">Nuevo producto al catálogo</h2>
              <input
                type="text"
                placeholder="Nombre (ej. Leche de Avena 1L)"
                value={newProdName}
                onChange={(e) => setNewProdName(e.target.value)}
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm"
                required
              />
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input
                  type="text"
                  placeholder="Código barras (opcional)"
                  value={newProdBarcode}
                  onChange={(e) => setNewProdBarcode(e.target.value)}
                  className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm"
                />
                <input
                  type="number"
                  min="1"
                  placeholder="Stock mín."
                  value={newProdMin}
                  onChange={(e) => setNewProdMin(e.target.value)}
                  className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Presentación (ej. Caja x 12 uds)"
                value={newProdUnit}
                onChange={(e) => setNewProdUnit(e.target.value)}
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm"
              />
              <button
                type="submit"
                className="w-full min-h-[48px] rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg"
              >
                Agregar Producto
              </button>
            </form>
          </main>
        )}

        {/* TAB 3: USUARIOS Y LOGS */}
        {tab === 'logs' && (
          <main className="flex flex-col gap-gutter-md">
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">Usuario activo</h2>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {['Sofía (Empleada)', 'Carlos (Admin)'].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => onSwitchUser(u)}
                    className={`min-h-[44px] rounded-md px-gutter-sm font-label text-label-sm border ${
                      activeUser === u
                        ? 'bg-light-primary-container text-light-on-primary-container border-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onResetDemo}
                className="mt-gutter-xs min-h-[40px] rounded-md border border-coral-signal text-light-error font-label text-label-sm"
              >
                Restablecer datos de prueba iniciales
              </button>
            </section>

            <section className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">Historial de movimientos</h2>
              {logs.map((log) => (
                <article
                  key={log.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span
                      className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${
                        log.type === 'BLOQUEO_FEFO'
                          ? 'bg-light-error-container text-light-on-error-container'
                          : log.type === 'ENTRADA'
                            ? 'bg-light-primary-container text-light-on-primary-container'
                            : 'bg-light-optimal-container text-light-on-optimal-container'
                      }`}
                    >
                      {log.type}
                    </span>
                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                      {log.timestamp}
                    </span>
                  </div>
                  <p className="font-title text-body-lg text-light-on-surface">{log.productName}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{log.details}</p>
                  <span className="font-label text-label-sm text-light-outline">{log.user}</span>
                </article>
              ))}
            </section>
          </main>
        )}
      </div>

      {/* Barra de navegación inferior para el Administrador */}
      <nav
        aria-label="Navegación de Administrador"
        className="no-print fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-sm py-gutter-sm grid grid-cols-4 gap-gutter-xs"
      >
        <button
          type="button"
          onClick={() => setTab('dashboard')}
          className={`min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded ${
            tab === 'dashboard' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            dashboard
          </span>
          <span className="font-label text-label-sm text-center">Dashboard</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('ubicaciones')}
          className={`min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded ${
            tab === 'ubicaciones' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            shelves
          </span>
          <span className="font-label text-label-sm text-center">Ubicaciones</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenScanner('salida')}
          className="min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded text-light-on-surface-variant"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            qr_code_scanner
          </span>
          <span className="font-label text-label-sm text-center">Escáner</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('logs')}
          className={`min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded ${
            tab === 'logs' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            group
          </span>
          <span className="font-label text-label-sm text-center">Logs</span>
        </button>
      </nav>
    </div>
  )
}
