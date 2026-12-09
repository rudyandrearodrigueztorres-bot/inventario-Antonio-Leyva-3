import React, { useEffect, useState } from 'react'
import AdminDashboard from './components/AdminDashboard'
import DualScanner from './components/DualScanner'
import EmployeeHome from './components/EmployeeHome'
import FefoAuthorizedView from './components/FefoAuthorizedView'
import FefoBlockedView from './components/FefoBlockedView'
import { INITIAL_BATCHES, INITIAL_LOGS, INITIAL_PRODUCTS } from './data/initialInventory'
import { formatDateES, formatLocation, validateFefoExit } from './utils/fefo'

const STORAGE_KEY = 'la_alegria_fefo_v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed.products?.length && parsed.batches) {
        return parsed
      }
    }
  } catch {
    // Usar estado inicial si localStorage falla
  }
  return {
    products: INITIAL_PRODUCTS,
    batches: INITIAL_BATCHES,
    logs: INITIAL_LOGS,
  }
}

function nowStamp() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function App() {
  const [store, setStore] = useState(loadState)
  const [role, setRole] = useState('employee') // employee | admin
  const [activeUser, setActiveUser] = useState('Sofía (Empleada)')
  const [screen, setScreen] = useState('home') // home | scanner | fefo_blocked | fefo_authorized
  const [scannerMode, setScannerMode] = useState('salida') // entrada | salida
  const [validationContext, setValidationContext] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch {
      // Ignorar si cuota llena
    }
  }, [store])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3500)
  }

  const handleOpenScanner = (mode) => {
    setScannerMode(mode)
    setScreen('scanner')
  }

  const handleValidateExit = (productId, scannedExpiryISO, requestedBoxes) => {
    const product = store.products.find((p) => p.id === productId)
    if (!product) return

    const result = validateFefoExit(store.batches, productId, scannedExpiryISO)
    if (result.reason === 'no_stock') {
      showToast(`Sin stock disponible para ${product.name}`)
      return
    }

    if (!result.authorized) {
      setStore((prev) => ({
        ...prev,
        logs: [
          {
            id: `log-${Date.now()}`,
            timestamp: nowStamp(),
            user: activeUser,
            type: 'BLOQUEO_FEFO',
            productName: product.name,
            details: `Escaneó ${formatDateES(scannedExpiryISO)}; bloqueado por lote ${formatDateES(result.earliestBatch.expiryDate)} (${formatLocation(result.earliestBatch)})`,
          },
          ...prev.logs,
        ],
      }))

      setValidationContext({
        product,
        scannedExpiryISO,
        earliestBatch: result.earliestBatch,
        requestedBoxes,
      })
      setScreen('fefo_blocked')
      return
    }

    setValidationContext({
      product,
      batch: result.targetBatch,
      requestedBoxes,
    })
    setScreen('fefo_authorized')
  }

  const handleConfirmExit = (batchId, boxesRemoved) => {
    const targetBatch = store.batches.find((b) => b.id === batchId)
    const product = store.products.find((p) => p.id === targetBatch?.productId)
    if (!targetBatch || !product) return

    setStore((prev) => ({
      ...prev,
      batches: prev.batches.map((b) =>
        b.id === batchId ? { ...b, boxes: Math.max(0, b.boxes - boxesRemoved) } : b
      ),
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: nowStamp(),
          user: activeUser,
          type: 'SALIDA',
          productName: product.name,
          details: `-${boxesRemoved} cajas • Lote ${targetBatch.id} (${formatDateES(targetBatch.expiryDate)}) • ${formatLocation(targetBatch)}`,
        },
        ...prev.logs,
      ],
    }))

    showToast(`Salida confirmada: -${boxesRemoved} cajas de ${product.name}`)
    setScreen('home')
  }

  const handleRegisterEntry = ({ productId, expiryDate, boxes, shelf, level, position }) => {
    const product = store.products.find((p) => p.id === productId)
    if (!product) return

    const newBatch = {
      id: `L-${String(Date.now()).slice(-4)}`,
      productId,
      expiryDate,
      boxes,
      shelf,
      level,
      position,
    }

    setStore((prev) => ({
      ...prev,
      batches: [...prev.batches, newBatch],
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: nowStamp(),
          user: activeUser,
          type: 'ENTRADA',
          productName: product.name,
          details: `+${boxes} cajas • Vence ${formatDateES(expiryDate)} • ${formatLocation(newBatch)}`,
        },
        ...prev.logs,
      ],
    }))

    showToast(`Entrada registrada: +${boxes} cajas de ${product.name}`)
    setScreen('home')
  }

  const handleAddProduct = (prod) => {
    const newProd = {
      id: `prod-${Date.now()}`,
      ...prod,
    }
    setStore((prev) => ({
      ...prev,
      products: [...prev.products, newProd],
    }))
    showToast(`Producto agregado: ${newProd.name}`)
  }

  const handleResetDemo = () => {
    const fresh = {
      products: INITIAL_PRODUCTS,
      batches: INITIAL_BATCHES,
      logs: INITIAL_LOGS,
    }
    setStore(fresh)
    showToast('Datos de prueba restablecidos')
  }

  return (
    <div className="min-h-screen bg-light-surface-container-low">
      {toast && (
        <div
          role="status"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-[390px] w-[90%] bg-light-inverse-surface text-light-inverse-on-surface px-gutter-md py-gutter-sm rounded-md shadow-lg font-label text-label-sm text-center"
        >
          {toast}
        </div>
      )}

      {screen === 'scanner' && (
        <DualScanner
          mode={scannerMode}
          products={store.products}
          batches={store.batches}
          onBack={() => setScreen('home')}
          onValidateExit={handleValidateExit}
          onRegisterEntry={handleRegisterEntry}
        />
      )}

      {screen === 'fefo_blocked' && validationContext && (
        <FefoBlockedView
          product={validationContext.product}
          scannedExpiryISO={validationContext.scannedExpiryISO}
          earliestBatch={validationContext.earliestBatch}
          onSelectCorrectBatch={(batch) => {
            setValidationContext({
              product: validationContext.product,
              batch,
              requestedBoxes: validationContext.requestedBoxes,
            })
            setScreen('fefo_authorized')
          }}
          onBackToScanner={() => setScreen('scanner')}
        />
      )}

      {screen === 'fefo_authorized' && validationContext && (
        <FefoAuthorizedView
          product={validationContext.product}
          batch={validationContext.batch}
          initialBoxes={validationContext.requestedBoxes}
          onConfirmExit={handleConfirmExit}
          onBackToScanner={() => setScreen('scanner')}
        />
      )}

      {screen === 'home' && role === 'employee' && (
        <EmployeeHome
          userName={activeUser.split(' ')[0]}
          onSwitchToAdmin={() => {
            setRole('admin')
            setActiveUser('Carlos (Admin)')
          }}
          onOpenScanner={handleOpenScanner}
        />
      )}

      {screen === 'home' && role === 'admin' && (
        <AdminDashboard
          products={store.products}
          batches={store.batches}
          logs={store.logs}
          activeUser={activeUser}
          onSwitchToEmployee={() => {
            setRole('employee')
            setActiveUser('Sofía (Empleada)')
          }}
          onOpenScanner={handleOpenScanner}
          onAddProduct={handleAddProduct}
          onResetDemo={handleResetDemo}
          onSwitchUser={setActiveUser}
        />
      )}
    </div>
  )
}
