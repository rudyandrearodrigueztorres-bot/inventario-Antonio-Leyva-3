const { useState, useEffect, useRef } = React
const html = htm.bind(React.createElement)

const SHELVES = ['A', 'B', 'C']
const LEVELS = [1, 2, 3]

const USERS = [
  { username: 'Leidy', password: '2620', role: 'employee', label: 'Leidy (Empleada)' },
  { username: 'Fanny', password: '2025', role: 'employee', label: 'Fanny (Empleada)' },
  { username: 'Andrea', password: 'contrasena1234', role: 'admin', label: 'Andrea (Admin)' },
]

// Productos precargados: 4 productos clave de cafetería + inventario real del Excel Control Cafetería
const INITIAL_PRODUCTS = [
  { id: 'prod-leche-entera', supplier: 'MOCAY', category: 'Lácteos', name: 'Leche Entera 1L', barcode: '7701234567890', unitLabel: 'Cajas', shelf: 'B', level: 2, minStockBoxes: 3, stockNote: '2 lotes FEFO', shortage: false },
  { id: 'prod-cafe-grano', supplier: 'MOCAY', category: 'Café', name: 'Café en Grano 1kg', barcode: '7709876543210', unitLabel: 'Cajas', shelf: 'A', level: 1, minStockBoxes: 2, stockNote: '2 lotes FEFO', shortage: false },
  { id: 'prod-jarabe-vainilla', supplier: 'MOCAY', category: 'Jarabes', name: 'Jarabe de Vainilla', barcode: '7705554443332', unitLabel: 'Cajas', shelf: 'B', level: 2, minStockBoxes: 2, stockNote: '2 lotes FEFO', shortage: false },
  { id: 'prod-leche-deslac', supplier: 'MOCAY', category: 'Lácteos', name: 'Leche Deslactosada 1L', barcode: '7702223334441', unitLabel: 'Cajas', shelf: 'C', level: 3, minStockBoxes: 2, stockNote: '2 lotes FEFO', shortage: false },

  { id: 'prod-queso', supplier: 'CIFUENTES', category: 'Refrigerados', name: 'Queso en lonchas / tajado', barcode: '8410001000011', unitLabel: 'Cajas', shelf: 'A', level: 1, minStockBoxes: 2, stockNote: '3 cajas', shortage: false },
  { id: 'prod-jamon-pavo', supplier: 'DIA', category: 'Refrigerados', name: 'Jamón de pavo', barcode: '8410001000028', unitLabel: 'Paquetes', shelf: 'A', level: 2, minStockBoxes: 2, stockNote: 'hay 3', shortage: false },
  { id: 'prod-jamon-york', supplier: 'DIA', category: 'Refrigerados', name: 'Jamón York', barcode: '8410001000035', unitLabel: 'Paquetes', shelf: 'A', level: 3, minStockBoxes: 2, stockNote: 'hay 3', shortage: false },
  { id: 'prod-alfajores', supplier: 'ECUAPAN', category: 'Panadería', name: 'Alfajores', barcode: '8410001000042', unitLabel: 'Cajas', shelf: 'B', level: 1, minStockBoxes: 1, stockNote: '2 lotes', shortage: false },
  { id: 'prod-tres-leches', supplier: 'ECUAPAN', category: 'Postres', name: 'Tres leches', barcode: '8410001000066', unitLabel: 'Unidades', shelf: 'B', level: 3, minStockBoxes: 10, stockNote: 'hay 38 unidades', shortage: false },
  { id: 'prod-palmera-choc', supplier: 'PASCOMA', category: 'Bollería', name: 'Palmera Chocolate', barcode: '8410001000097', unitLabel: 'Cajas', shelf: 'C', level: 1, minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-sin-gluten', supplier: 'PASCOMA', category: 'Bollería', name: 'Galletas Sin Gluten', barcode: '8410001000127', unitLabel: 'Cajas', shelf: 'C', level: 3, minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-empanadas-col', supplier: 'ECUAPAN', category: 'Salados', name: 'Empanadas Colombianas', barcode: '8410001000165', unitLabel: 'Cajas x 30 uds', shelf: 'B', level: 2, minStockBoxes: 1, stockNote: 'hay 2 Cajas', shortage: false },
  { id: 'prod-pulpa-pina', supplier: 'PULPAS', category: 'Pulpas', name: 'Pulpa Piña', barcode: '8410001000271', unitLabel: 'Cajas', shelf: 'A', level: 3, minStockBoxes: 1, stockNote: 'hay 2 cajas', shortage: false },
  { id: 'prod-mahou-tercio', supplier: 'BEBIDAS', category: 'Bebidas', name: 'Tercio Mahou', barcode: '8410001000295', unitLabel: 'Cajas', shelf: 'C', level: 1, minStockBoxes: 2, stockNote: 'hay 3 Cajas', shortage: false },

  // Faltantes / Pedir del Excel
  { id: 'prod-leche-avena', supplier: 'MOCAY', category: 'Lácteos', name: 'Leche de avena', barcode: '8410001000301', unitLabel: 'Cajas', shelf: 'B', level: 2, minStockBoxes: 2, stockNote: 'no hay', shortage: true },
  { id: 'prod-agua', supplier: 'BEBIDAS', category: 'Bebidas', name: 'Agua', barcode: '8410001000479', unitLabel: 'Cajas', shelf: 'C', level: 1, minStockBoxes: 2, stockNote: 'comprar', shortage: true },
  { id: 'prod-cocacola', supplier: 'BEBIDAS', category: 'Bebidas', name: 'Cocacola', barcode: '8410001000486', unitLabel: 'Cajas', shelf: 'C', level: 1, minStockBoxes: 2, stockNote: 'comprar', shortage: true },
]

const INITIAL_BATCHES = [
  // 4 productos principales con 2 lotes de distintas fechas cada uno
  { id: 'L-101', productId: 'prod-leche-entera', expiryDate: '2026-12-12', boxes: 4, entryDate: '2026-12-01', status: 'activo', shelf: 'B', level: 2, position: 'Adelante' },
  { id: 'L-102', productId: 'prod-leche-entera', expiryDate: '2027-02-15', boxes: 12, entryDate: '2026-12-08', status: 'activo', shelf: 'B', level: 2, position: 'Atrás' },
  { id: 'C-201', productId: 'prod-cafe-grano', expiryDate: '2026-12-18', boxes: 3, entryDate: '2026-11-20', status: 'activo', shelf: 'A', level: 1, position: 'Adelante' },
  { id: 'C-202', productId: 'prod-cafe-grano', expiryDate: '2027-06-20', boxes: 8, entryDate: '2026-12-05', status: 'activo', shelf: 'A', level: 1, position: 'Atrás' },
  { id: 'J-301', productId: 'prod-jarabe-vainilla', expiryDate: '2026-12-13', boxes: 2, entryDate: '2026-11-15', status: 'activo', shelf: 'B', level: 2, position: 'Adelante' },
  { id: 'J-302', productId: 'prod-jarabe-vainilla', expiryDate: '2027-08-10', boxes: 6, entryDate: '2026-12-02', status: 'activo', shelf: 'B', level: 2, position: 'Atrás' },
  { id: 'D-401', productId: 'prod-leche-deslac', expiryDate: '2026-12-16', boxes: 3, entryDate: '2026-11-28', status: 'activo', shelf: 'C', level: 3, position: 'Adelante' },
  { id: 'D-402', productId: 'prod-leche-deslac', expiryDate: '2027-03-25', boxes: 7, entryDate: '2026-12-06', status: 'activo', shelf: 'C', level: 3, position: 'Atrás' },

  // Lotes reales del Excel
  { id: 'CF-01', productId: 'prod-queso', expiryDate: '2026-05-01', boxes: 1, entryDate: '2026-04-01', status: 'activo', shelf: 'A', level: 1, position: 'Adelante' },
  { id: 'CF-02', productId: 'prod-queso', expiryDate: '2026-05-29', boxes: 2, entryDate: '2026-04-15', status: 'activo', shelf: 'A', level: 1, position: 'Atrás' },
  { id: 'DP-01', productId: 'prod-jamon-pavo', expiryDate: '2026-04-19', boxes: 1, entryDate: '2026-04-01', status: 'activo', shelf: 'A', level: 2, position: 'Adelante' },
  { id: 'DP-02', productId: 'prod-jamon-pavo', expiryDate: '2026-05-07', boxes: 2, entryDate: '2026-04-12', status: 'activo', shelf: 'A', level: 2, position: 'Atrás' },
  { id: 'DY-01', productId: 'prod-jamon-york', expiryDate: '2026-05-27', boxes: 1, entryDate: '2026-05-01', status: 'activo', shelf: 'A', level: 3, position: 'Adelante' },
  { id: 'DY-02', productId: 'prod-jamon-york', expiryDate: '2026-05-31', boxes: 2, entryDate: '2026-05-10', status: 'activo', shelf: 'A', level: 3, position: 'Atrás' },
  { id: 'EC-01', productId: 'prod-alfajores', expiryDate: '2026-04-26', boxes: 1, entryDate: '2026-04-01', status: 'activo', shelf: 'B', level: 1, position: 'Adelante' },
  { id: 'EC-02', productId: 'prod-alfajores', expiryDate: '2026-06-12', boxes: 1, entryDate: '2026-05-15', status: 'activo', shelf: 'B', level: 1, position: 'Atrás' },
  { id: 'EC-03', productId: 'prod-tres-leches', expiryDate: '2026-08-14', boxes: 38, entryDate: '2026-08-01', status: 'activo', shelf: 'B', level: 3, position: 'Adelante' },
  { id: 'PS-02', productId: 'prod-palmera-choc', expiryDate: '2026-09-12', boxes: 1, entryDate: '2026-08-20', status: 'activo', shelf: 'C', level: 1, position: 'Atrás' },
  { id: 'PS-05', productId: 'prod-sin-gluten', expiryDate: '2027-01-28', boxes: 1, entryDate: '2026-12-01', status: 'activo', shelf: 'C', level: 3, position: 'Adelante' },
  { id: 'EC-04', productId: 'prod-empanadas-col', expiryDate: '2027-01-15', boxes: 2, entryDate: '2026-12-01', status: 'activo', shelf: 'B', level: 2, position: 'Adelante' },
  { id: 'PL-01', productId: 'prod-pulpa-pina', expiryDate: '2027-04-01', boxes: 2, entryDate: '2026-12-01', status: 'activo', shelf: 'A', level: 3, position: 'Adelante' },
  { id: 'BB-01', productId: 'prod-mahou-tercio', expiryDate: '2027-07-01', boxes: 3, entryDate: '2026-12-01', status: 'activo', shelf: 'C', level: 1, position: 'Atrás' },
]

const INITIAL_LOGS = [
  {
    id: 'log-1',
    timestamp: '09/12/2026 08:30',
    user: 'Leidy (Empleada)',
    type: 'ENTRADA',
    productId: 'prod-leche-entera',
    loteId: 'L-102',
    cantidad: 12,
    productName: 'Leche Entera 1L (MOCAY)',
    details: '+12 cajas • Vence 15/02/2027 • Estante B - Nivel 2',
  },
  {
    id: 'log-2',
    timestamp: '09/12/2026 09:15',
    user: 'Andrea (Admin)',
    type: 'ENTRADA',
    productId: 'prod-cafe-grano',
    loteId: 'C-202',
    cantidad: 8,
    productName: 'Café en Grano 1kg (MOCAY)',
    details: '+8 cajas • Vence 20/06/2027 • Estante A - Nivel 1',
  },
]

function formatDateES(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || ''
  const [y, m, d] = isoDate.split('-')
  return `${d}/${m}/${y}`
}

function parseDateESToISO(ddmmyyyy) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((ddmmyyyy || '').trim())
  if (!match) return null
  const [, d, m, y] = match
  const day = Number(d)
  const month = Number(m)
  const year = Number(y)
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  const dt = new Date(year, month - 1, day)
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) return null
  return `${y}-${m}-${d}`
}

/**
 * Extrae fechas desde texto OCR soportando:
 * - DD/MM/AAAA, DD-MM-AAAA, DD.MM.AAAA
 * - AAAA-MM-DD, AAAA/MM/DD
 * - MM/AA, MM/AAAA
 */
function extractDateFromOCRText(text) {
  if (!text) return null
  const clean = text.replace(/\s+/g, ' ').trim()

  // 1) DD/MM/YYYY, DD-MM-YYYY, DD.MM.YYYY o DD MM YYYY
  const dmy4 = /\b(0?[1-9]|[12]\d|3[01])[\/\-. ](0?[1-9]|1[0-2])[\/\-. ](20\d{2})\b/.exec(clean)
  if (dmy4) {
    return `${dmy4[1].padStart(2, '0')}/${dmy4[2].padStart(2, '0')}/${dmy4[3]}`
  }

  // 2) DD/MM/YY, DD-MM-YY, DD.MM.YY o DD MM YY (muy común en envases)
  const dmy2 = /\b(0?[1-9]|[12]\d|3[01])[\/\-. ](0?[1-9]|1[0-2])[\/\-. ](\d{2})\b/.exec(clean)
  if (dmy2) {
    return `${dmy2[1].padStart(2, '0')}/${dmy2[2].padStart(2, '0')}/20${dmy2[3]}`
  }

  // 3) DD MES YYYY / DD-MES-YY (ENE/JAN, FEB, MAR, ABR/APR, MAY, JUN, JUL, AGO/AUG, SEP, OCT, NOV, DIC/DEC)
  const months = {
    ene: '01', jan: '01', feb: '02', mar: '03', abr: '04', apr: '04',
    may: '05', jun: '06', jul: '07', ago: '08', aug: '08', sep: '09',
    oct: '10', nov: '11', dic: '12', dec: '12',
  }
  const dmon = /\b(0?[1-9]|[12]\d|3[01])[\s\-./]*(ene|jan|feb|mar|abr|apr|may|jun|jul|ago|aug|sep|oct|nov|dic|dec)[\s\-./]*(\d{2,4})\b/i.exec(clean)
  if (dmon) {
    const mm = months[dmon[2].toLowerCase()]
    const yy = dmon[3].length === 2 ? `20${dmon[3]}` : dmon[3]
    if (mm) return `${dmon[1].padStart(2, '0')}/${mm}/${yy}`
  }

  // 4) YYYY-MM-DD o YYYY/MM/DD
  const ymd = /\b(20\d{2})[\/\-.](0?[1-9]|1[0-2])[\/\-.](0?[1-9]|[12]\d|3[01])\b/.exec(clean)
  if (ymd) {
    return `${ymd[3].padStart(2, '0')}/${ymd[2].padStart(2, '0')}/${ymd[1]}`
  }

  // 5) MM/YYYY
  const my4 = /\b(0?[1-9]|1[0-2])[\/\-.](20\d{2})\b/.exec(clean)
  if (my4) {
    return `01/${my4[1].padStart(2, '0')}/${my4[2]}`
  }

  // 6) MM/YY
  const my2 = /\b(0[1-9]|1[0-2])[\/\-.](\d{2})\b/.exec(clean)
  if (my2) {
    return `01/${my2[1]}/20${my2[2]}`
  }

  // 7) DDMMYYYY compacto (ej. 15022027)
  const compact8 = /\b(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])(20\d{2})\b/.exec(clean)
  if (compact8) {
    return `${compact8[1]}/${compact8[2]}/${compact8[3]}`
  }

  return null
}

function daysUntilExpiry(isoDate) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const [y, m, d] = isoDate.split('-').map(Number)
  const exp = new Date(y, m - 1, d)
  return Math.round((exp - today) / (1000 * 60 * 60 * 24))
}

function getBatchStatus(isoDate) {
  const days = daysUntilExpiry(isoDate)
  if (days < 5) return 'critico'
  if (days <= 15) return 'proximo'
  return 'optimo'
}

function validateFefoExit(batches, productId, scannedExpiryISO) {
  if (!productId) return { authorized: false, reason: 'no_stock' }

  // 1. Filtrar únicamente los lotes activos del mismo producto con cantidad > 0
  const productBatches = batches.filter(
    (b) =>
      b.productId === productId &&
      Number(b.boxes) > 0 &&
      b.status !== 'agotado' &&
      /^\d{4}-\d{2}-\d{2}$/.test(b.expiryDate || '')
  )

  if (productBatches.length === 0) return { authorized: false, reason: 'no_stock' }

  // 2. Ordenar solo los lotes de este producto por fecha de vencimiento ascendente
  const sortedBatches = [...productBatches].sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))

  // 3. Comparar únicamente contra el primer lote del mismo producto
  const earliestBatch = sortedBatches[0]
  const exactMatch = sortedBatches.find((b) => b.expiryDate === scannedExpiryISO)

  if (scannedExpiryISO > earliestBatch.expiryDate) {
    return {
      authorized: false,
      reason: 'older_batch_exists',
      earliestBatch,
      scannedExpiryISO,
    }
  }

  return {
    authorized: true,
    targetBatch: exactMatch || earliestBatch,
    earliestBatch,
  }
}

function formatLocation(batch) {
  return `Estante ${batch.shelf} - Nivel ${batch.level}${batch.position ? ` (${batch.position})` : ''}`
}

function exportInventoryCSV(products, batches, logs) {
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]))
  const header = ['Empresa', 'Categoria', 'Producto', 'Codigo_Barras', 'Lote_ID', 'Cajas', 'Fecha_Vencimiento', 'Estado_Semaforo', 'Estante', 'Nivel', 'Posicion', 'Ultimo_Movimiento']
  const rows = batches
    .filter((b) => b.boxes > 0)
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
    .map((b) => {
      const p = productMap[b.productId]
      const status = getBatchStatus(b.expiryDate)
      const statusLabel = status === 'critico' ? 'Crítico (<5d/Vencido)' : status === 'proximo' ? 'Próximo (5-15d)' : 'Óptimo (>15d)'
      const last = p?.lastActivity ? `${p.lastActivity.user} (${p.lastActivity.action} ${p.lastActivity.detail})` : ''
      return [p?.supplier || '', p?.category || '', p?.name || b.productId, p?.barcode || '', b.id, b.boxes, formatDateES(b.expiryDate), statusLabel, b.shelf, b.level, b.position || 'Adelante', last]
    })

  const logHeader = ['', '--- HISTORIAL DE MOVIMIENTOS ---']
  const logCols = ['Fecha_Hora', 'Tipo', 'Producto', 'Cantidad', 'Lote', 'Usuario', 'Detalle']
  const logRows = logs.map((l) => [l.timestamp, l.type, l.productName, l.cantidad || '', l.loteId || '', l.user, l.details])

  const csvContent =
    '\uFEFF' +
    [header, ...rows, [], logHeader, logCols, ...logRows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'reporte-sanitario-fefo-la-alegria.csv'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function exportDatabaseJSON(store) {
  const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'cafestock-fefo-backup.json'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('Leidy')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = USERS.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    )
    if (!found) {
      setError('Usuario o contraseña incorrectos')
      return
    }
    setError('')
    onLogin(found)
  }

  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-center px-page-margin py-gutter-lg">
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-lg">
        <header className="flex flex-col gap-gutter-xs text-center items-center">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-md bg-light-primary-container text-light-primary mb-gutter-xs">
            <span className="material-symbols-outlined text-[32px]" aria-hidden="true">coffee</span>
          </span>
          <span className="font-label text-label-sm text-light-primary">Cafetería La Alegría</span>
          <h1 className="font-display text-display-lg-mobile text-light-on-surface">CaféStock FEFO</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Control de inventario con escáner dual y rotación FEFO
          </p>
        </header>

        <form onSubmit=${handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="login-user" className="font-label text-label-sm text-light-on-surface-variant">Usuario</label>
            <select
              id="login-user"
              value=${username}
              onChange=${(e) => { setUsername(e.target.value); setError('') }}
              className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant font-headline text-body-lg text-light-on-surface py-gutter-sm px-gutter-md"
            >
              ${USERS.map((u) => html`
                <option key=${u.username} value=${u.username}>
                  ${u.username} (${u.role === 'admin' ? 'Administrador' : 'Empleado'})
                </option>
              `)}
            </select>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="login-pass" className="font-label text-label-sm text-light-on-surface-variant">Contraseña</label>
            <div className="flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md px-gutter-md py-gutter-xs">
              <input
                id="login-pass"
                type=${showPass ? 'text' : 'password'}
                value=${password}
                onChange=${(e) => { setPassword(e.target.value); setError('') }}
                placeholder="Ingresa tu contraseña"
                className="w-full bg-transparent border-0 p-0 py-gutter-xs font-mono text-body-lg text-light-on-surface focus:ring-0"
                required
              />
              <button
                type="button"
                onClick=${() => setShowPass((v) => !v)}
                aria-label="Mostrar u ocultar contraseña"
                className="text-light-on-surface-variant p-1"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">${showPass ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
          </div>

          ${error && html`
            <div role="alert" className="px-gutter-md py-gutter-sm rounded-md bg-light-error-container text-light-on-error-container font-label text-label-sm text-center">
              ${error}
            </div>
          `}

          <button type="submit" className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[54px] rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg active:scale-[0.98]">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">login</span>
            <span>Entrar</span>
          </button>
        </form>
      </div>
    </div>
  `
}

function EmployeeHome({ userName, onLogout, onOpenScanner, onOpenModify }) {
  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between px-page-margin py-gutter-lg">
      <header className="flex items-start justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container">
            <span className="w-2 h-2 rounded-full bg-emerald-signal" aria-hidden="true" />
            <span className="font-label text-label-sm">Modo Empleado</span>
          </div>
          <h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">Hola, ${userName}</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">La Alegría • Bodega 2×2m</p>
        </div>

        <button
          type="button"
          onClick=${onLogout}
          aria-label="Cerrar sesión"
          className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.97]"
        >
          <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant" aria-hidden="true">logout</span>
          <span className="font-label text-label-sm text-light-on-surface">Salir</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col justify-center gap-gutter-md my-gutter-lg">
        <button
          type="button"
          onClick=${() => onOpenScanner('entrada')}
          className="w-full min-h-[144px] text-left bg-light-primary-container border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm text-light-on-primary-container transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center justify-between w-full">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant">
              <span className="material-symbols-outlined text-[30px]" aria-hidden="true">qr_code_scanner</span>
            </span>
            <span className="material-symbols-outlined text-[26px] text-light-on-primary-container" aria-hidden="true">arrow_forward</span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-light-on-primary-container">Recibir Mercancía</h2>
            <p className="font-body text-body-md text-light-on-primary-container">Escanear Entrada</p>
          </div>
        </button>

        <button
          type="button"
          onClick=${() => onOpenScanner('salida')}
          className="w-full min-h-[144px] text-left bg-light-warning-container border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm text-light-on-warning-container transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center justify-between w-full">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-lowest text-light-warning border border-light-outline-variant">
              <span className="material-symbols-outlined text-[30px]" aria-hidden="true">outbox</span>
            </span>
            <span className="material-symbols-outlined text-[26px] text-light-on-warning-container" aria-hidden="true">arrow_forward</span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-light-on-warning-container">Sacar de Bodega</h2>
            <p className="font-body text-body-md text-light-on-warning-container">Escanear Salida (FEFO)</p>
          </div>
        </button>

        <button
          type="button"
          onClick=${onOpenModify}
          className="w-full min-h-[104px] text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md text-light-on-surface transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center gap-gutter-md">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-secondary-container text-light-secondary border border-light-outline-variant shrink-0">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">edit_note</span>
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">Modificar Unidades</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">Ajustar conteo de un lote</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-[26px] text-light-on-surface-variant" aria-hidden="true">arrow_forward</span>
        </button>
      </main>

      <footer className="flex items-center justify-center gap-gutter-sm py-gutter-sm px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
        <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">verified_user</span>
        <p className="font-body text-body-md text-light-on-surface-variant">Control estricto FEFO activo</p>
      </footer>
    </div>
  `
}

function ModifyUnitsView({ products, batches, onBack, onSaveUnits }) {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '')
  const productBatches = batches.filter((b) => b.productId === selectedProductId).sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
  const [selectedBatchId, setSelectedBatchId] = useState(productBatches[0]?.id || '')
  const activeBatch = productBatches.find((b) => b.id === selectedBatchId) || productBatches[0]
  const [units, setUnits] = useState(activeBatch ? activeBatch.boxes : 0)
  const selectedProduct = products.find((p) => p.id === selectedProductId)

  const handleProductChange = (id) => {
    setSelectedProductId(id)
    const list = batches.filter((b) => b.productId === id).sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
    const first = list[0]
    setSelectedBatchId(first?.id || '')
    setUnits(first ? first.boxes : 0)
  }

  const handleBatchChange = (bid) => {
    setSelectedBatchId(bid)
    const found = productBatches.find((b) => b.id === bid)
    setUnits(found ? found.boxes : 0)
  }

  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between px-page-margin py-gutter-lg gap-gutter-lg">
      <header className="flex items-center justify-between gap-gutter-sm">
        <button type="button" onClick=${onBack} aria-label="Volver" className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
        </button>
        <span className="px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">Modificar Unidades</span>
      </header>

      <main className="flex-1 flex flex-col gap-gutter-md">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="mod-prod" className="font-label text-label-sm text-light-on-surface-variant">Producto</label>
            <select id="mod-prod" value=${selectedProductId} onChange=${(e) => handleProductChange(e.target.value)} className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant font-headline text-body-lg text-light-on-surface py-gutter-sm px-gutter-md">
              ${products.map((p) => html`<option key=${p.id} value=${p.id}>${p.supplier} • ${p.name}</option>`)}
            </select>
          </div>

          ${selectedProduct?.lastActivity && html`
            <div className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low font-body text-body-md text-light-on-surface-variant">
              Último mov.: <strong>${selectedProduct.lastActivity.user}</strong> (${selectedProduct.lastActivity.action} ${selectedProduct.lastActivity.detail}) • ${selectedProduct.lastActivity.timestamp}
            </div>
          `}

          ${productBatches.length === 0
      ? html`<p className="font-body text-body-md text-light-error">Sin lotes registrados. Usa "Recibir Mercancía".</p>`
      : html`
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="mod-batch" className="font-label text-label-sm text-light-on-surface-variant">Lote y ubicación</label>
                  <select id="mod-batch" value=${activeBatch?.id || ''} onChange=${(e) => handleBatchChange(e.target.value)} className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-body-md text-light-on-surface py-gutter-sm px-gutter-md">
                    ${productBatches.map((b) => html`
                      <option key=${b.id} value=${b.id}>${b.id} • Vence ${formatDateES(b.expiryDate)} • ${formatLocation(b)} (Actual: ${b.boxes})</option>
                    `)}
                  </select>
                </div>

                <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                  <div>
                    <span className="font-label text-label-lg text-light-on-surface block">Nueva cantidad</span>
                    <span className="font-body text-body-md text-light-on-surface-variant">${selectedProduct?.unitLabel}</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xs">
                    <button type="button" onClick=${() => setUnits((u) => Math.max(0, u - 1))} aria-label="Disminuir" className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">remove</span>
                    </button>
                    <input type="number" min="0" value=${units} onChange=${(e) => setUnits(Math.max(0, Number(e.target.value) || 0))} className="w-16 text-center bg-transparent border-0 font-mono text-mono-lg text-light-on-surface tabular-nums focus:ring-0" />
                    <button type="button" onClick=${() => setUnits((u) => u + 1)} aria-label="Aumentar" className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">add</span>
                    </button>
                  </div>
                </div>
              `}
        </div>
      </main>

      <footer>
        <button type="button" disabled=${!activeBatch} onClick=${() => activeBatch && onSaveUnits(selectedProduct.id, activeBatch.id, units)} className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[56px] px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg disabled:opacity-50">
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">save</span>
          <span>Guardar Nuevo Conteo</span>
        </button>
      </footer>
    </div>
  `
}

function FefoBlockedView({ product, scannedExpiryISO, earliestBatch, onSelectCorrectBatch, onBackToScanner }) {
  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-error-container flex flex-col justify-between px-page-margin py-gutter-lg gap-gutter-lg">
      <header className="flex items-center justify-between gap-gutter-sm">
        <span role="status" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container border border-coral-signal font-label">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">block</span>
          <span className="font-label text-label-sm">Bloqueo FEFO Activo</span>
        </span>
        <span className="font-mono text-mono-md text-light-on-error-container tabular-nums truncate">${product.name}</span>
      </header>

      <main className="flex-1 flex flex-col justify-center gap-gutter-lg">
        <div className="flex flex-col items-center text-center gap-gutter-md">
          <div className="w-24 h-24 rounded-full bg-light-error text-light-on-error flex items-center justify-center border-4 border-light-surface-container-lowest">
            <span className="material-symbols-outlined text-[52px]" style=${{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">warning</span>
          </div>
          <h1 className="font-display text-display-lg-mobile text-light-on-error-container text-balance">
            ⚠️ ¡Alto! Hay otra opción que vence antes
          </h1>
          <p className="font-body text-body-lg text-light-on-error-container text-pretty">
            Escaneaste una caja con vencimiento{' '}
            <span className="font-mono font-bold tabular-nums">${formatDateES(scannedExpiryISO)}</span>, pero existe stock más antiguo en bodega.
          </p>
        </div>

        <article className="w-full bg-light-surface-container-lowest border-2 border-coral-signal rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <span className="font-label text-label-sm text-light-error">LOTE PRIORITARIO (${product.supplier})</span>
            <span role="status" className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label shrink-0">
              <span className="font-label text-label-sm">Quedan ${earliestBatch.boxes} cajas</span>
            </span>
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-error-container text-light-error shrink-0">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">event_busy</span>
            </span>
            <div>
              <span className="font-body text-body-md text-light-on-surface-variant block">Lote ${earliestBatch.id}</span>
              <p className="font-mono text-mono-lg text-light-on-surface tabular-nums">Vence el ${formatDateES(earliestBatch.expiryDate)}</p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-md bg-light-warning-container rounded-md p-gutter-md border border-amber-signal">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-lowest text-light-warning shrink-0">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">shelves</span>
            </span>
            <div>
              <span className="font-label text-label-sm text-light-on-warning-container block">Ubicación exacta</span>
              <p className="font-headline text-headline-md text-light-on-warning-container">${formatLocation(earliestBatch)}</p>
            </div>
          </div>
        </article>
      </main>

      <footer className="flex flex-col gap-gutter-sm">
        <button type="button" onClick=${() => onSelectCorrectBatch(earliestBatch)} className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[60px] px-gutter-lg py-gutter-md rounded-md bg-light-error text-light-on-error font-headline text-label-lg active:scale-[0.98]">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">qr_code_scanner</span>
          <span>Entendido, usar lote prioritario</span>
        </button>
        <button type="button" onClick=${onBackToScanner} className="w-full inline-flex items-center justify-center min-h-[44px] rounded-md text-light-on-error-container font-label text-label-sm hover:underline">
          Volver al escáner
        </button>
      </footer>
    </div>
  `
}

function FefoAuthorizedView({ product, batch, initialBoxes = 1, onConfirmExit, onBackToScanner }) {
  const maxBoxes = Math.max(1, batch.boxes)
  const [boxes, setBoxes] = useState(Math.min(Math.max(1, initialBoxes), maxBoxes))

  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between px-page-margin py-gutter-lg gap-gutter-lg">
      <header className="flex items-center justify-between gap-gutter-sm">
        <button type="button" onClick=${onBackToScanner} aria-label="Volver al escáner" className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
        </button>
        <span role="status" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-optimal-container text-light-on-optimal-container font-label">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-signal" aria-hidden="true" />
          <span className="font-label text-label-sm">Salida Autorizada</span>
        </span>
      </header>

      <main className="flex-1 flex flex-col justify-center gap-gutter-lg">
        <div className="bg-light-optimal-container border-2 border-emerald-signal rounded-lg p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
          <div className="w-20 h-20 rounded-full bg-light-optimal text-light-on-optimal flex items-center justify-center">
            <span className="material-symbols-outlined text-[48px]" style=${{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">check_circle</span>
          </div>
          <h1 className="font-display text-display-lg-mobile text-light-on-optimal-container text-balance">
            ✅ Lote correcto — Vence pronto (${formatDateES(batch.expiryDate)})
          </h1>
          <p className="font-body text-body-lg text-light-on-optimal-container">
            Puedes tomarlo • ${product.name} (${batch.id})
          </p>
        </div>

        <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md">
          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="bg-light-surface-container-low rounded p-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-gutter-xs">Ubicación</span>
              <p className="font-title text-title-lg text-light-on-surface">${formatLocation(batch)}</p>
            </div>
            <div className="bg-light-surface-container-low rounded p-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-gutter-xs">Vencimiento</span>
              <p className="font-mono text-mono-lg text-light-optimal tabular-nums">${formatDateES(batch.expiryDate)}</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
            <div>
              <span id="stp-auth-label" className="font-label text-label-lg text-light-on-surface block">Cajas a retirar</span>
              <span className="font-body text-body-md text-light-on-surface-variant">Disponibles: ${batch.boxes}</span>
            </div>

            <div role="group" aria-labelledby="stp-auth-label" className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xs">
              <button type="button" onClick=${() => setBoxes((b) => Math.max(1, b - 1))} aria-label="Disminuir" className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">remove</span>
              </button>
              <span className="w-12 text-center font-mono text-mono-lg text-light-on-surface tabular-nums">${boxes}</span>
              <button type="button" onClick=${() => setBoxes((b) => Math.min(maxBoxes, b + 1))} aria-label="Aumentar" className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">add</span>
              </button>
            </div>
          </div>
        </article>
      </main>

      <footer>
        <button type="button" onClick=${() => onConfirmExit(batch.id, boxes)} className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[60px] px-gutter-lg py-gutter-md rounded-md bg-light-optimal text-light-on-optimal font-headline text-label-lg active:scale-[0.98]">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">check_circle</span>
          <span>Confirmar Salida</span>
        </button>
      </footer>
    </div>
  `
}

function DualScanner({ mode, products, batches, onBack, onValidateExit, onRegisterEntry, onQuickAddProduct }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const productsRef = useRef(products)
  productsRef.current = products

  const [step, setStep] = useState(1) // 1 = Código de barras (Producto), 2 = OCR Fecha + Cantidad
  const [cameraState, setCameraState] = useState('initializing')
  const [cameraError, setCameraError] = useState('')
  const [videoDevices, setVideoDevices] = useState([])
  const [deviceIdx, setDeviceIdx] = useState(0)
  const [torchOn, setTorchOn] = useState(false)
  const [torchMode, setTorchMode] = useState('')
  const [ocrBusy, setOcrBusy] = useState(false)
  const [capturedPhoto, setCapturedPhoto] = useState(null)
  const [autoFillSummary, setAutoFillSummary] = useState('')
  const [manualEdit, setManualEdit] = useState(false)

  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '')
  const [unknownBarcode, setUnknownBarcode] = useState(null)
  const [quickName, setQuickName] = useState('')
  const [quickShelf, setQuickShelf] = useState('B')
  const [quickLevel, setQuickLevel] = useState(2)

  const [ocrDateText, setOcrDateText] = useState('15/02/2027')
  const [boxes, setBoxes] = useState(1)
  const [shelf, setShelf] = useState(products[0]?.shelf || 'B')
  const [level, setLevel] = useState(products[0]?.level || 2)
  const [position, setPosition] = useState('Adelante')
  const [dateError, setDateError] = useState('')
  const [detectedBanner, setDetectedBanner] = useState('Paso 1: Apunta al código de barras')

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0]

  const attachStream = (stream) => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.playsInline = true
    v.setAttribute('playsinline', 'true')
    v.setAttribute('webkit-playsinline', 'true')
    v.setAttribute('muted', 'true')
    if (v.srcObject !== stream) v.srcObject = stream
    const tryPlay = () => {
      v.play().catch((err) => setCameraError(err?.message || 'Toca "Reintentar cámara"'))
    }
    if (v.readyState >= 2) tryPlay()
    else v.onloadedmetadata = tryPlay
  }

  const startCamera = async (explicitDeviceId = null) => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState('unavailable')
      setCameraError('Abre en Safari o Chrome (no dentro de WhatsApp)')
      return
    }
    setCameraState('initializing')
    setCameraError('')
    try {
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop())
      let stream
      if (explicitDeviceId) {
        stream = await navigator.mediaDevices.getUserMedia({ video: { deviceId: { exact: explicitDeviceId } }, audio: false })
      } else {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
        } catch {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        }
      }
      streamRef.current = stream
      attachStream(stream)
      setCameraState('active')
      if (navigator.mediaDevices.enumerateDevices) {
        try {
          const all = await navigator.mediaDevices.enumerateDevices()
          setVideoDevices(all.filter((d) => d.kind === 'videoinput'))
        } catch { }
      }
    } catch (err) {
      setCameraState('denied')
      setCameraError(err?.name === 'NotAllowedError' ? 'Permiso denegado en el navegador' : (err?.message || 'No se pudo abrir la cámara'))
    }
  }

  const switchCamera = () => {
    if (videoDevices.length < 2) return startCamera()
    const nextIdx = (deviceIdx + 1) % videoDevices.length
    setDeviceIdx(nextIdx)
    startCamera(videoDevices[nextIdx].deviceId)
  }

  // Detección automática de código de barras (BarcodeDetector nativo + ZXing fallback para Safari)
  useEffect(() => {
    startCamera()
    let stopped = false
    let zxingReader = null
    if (window.ZXingBrowser?.BrowserMultiFormatReader) {
      try {
        zxingReader = new window.ZXingBrowser.BrowserMultiFormatReader()
      } catch { }
    }
    const nativeDetector = 'BarcodeDetector' in window
      ? new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'code_128', 'qr_code'] })
      : null

    const handleBarcodeHit = (raw) => {
      if (!raw) return
      const match = productsRef.current.find((p) => p.barcode === raw)
      if (match) {
        setSelectedProductId(match.id)
        setShelf(match.shelf || 'B')
        setLevel(match.level || 2)
        setUnknownBarcode(null)
        setDetectedBanner(`Detectado: ${match.name} (${raw})`)
        setStep(2)
      } else {
        setUnknownBarcode(raw)
        setDetectedBanner(`Código nuevo: ${raw}`)
      }
    }

    const scanCanvas = document.createElement('canvas')
    const interval = setInterval(async () => {
      if (stopped || !videoRef.current || videoRef.current.readyState < 2) return
      const v = videoRef.current
      if (nativeDetector) {
        try {
          const codes = await nativeDetector.detect(v)
          if (codes.length > 0) {
            handleBarcodeHit(codes[0].rawValue)
            return
          }
        } catch { }
      }
      if (zxingReader && v.videoWidth > 0) {
        try {
          scanCanvas.width = Math.min(640, v.videoWidth)
          scanCanvas.height = Math.round(scanCanvas.width * (v.videoHeight / v.videoWidth))
          const ctx = scanCanvas.getContext('2d')
          ctx.drawImage(v, 0, 0, scanCanvas.width, scanCanvas.height)
          const res = zxingReader.decodeFromCanvas(scanCanvas)
          if (res?.getText) handleBarcodeHit(res.getText())
        } catch { }
      }
    }, 1000)

    return () => {
      stopped = true
      clearInterval(interval)
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop())
    }
  }, [])

  const normalizeText = (s) =>
    (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

  const matchProductFromOCR = (rawText) => {
    const norm = normalizeText(rawText)
    if (!norm) return null
    let best = null
    let bestScore = 0
    for (const p of productsRef.current) {
      const words = `${normalizeText(p.name)} ${normalizeText(p.supplier)}`.split(/\s+/).filter((w) => w.length >= 3)
      const hits = words.filter((w) => norm.includes(w)).length
      if (hits > bestScore) {
        bestScore = hits
        best = p
      }
    }
    return bestScore > 0 ? best : null
  }

  const preprocessCanvasForOCR = (srcCanvas) => {
    const ocrCanvas = document.createElement('canvas')
    const targetW = Math.max(960, Math.min(1280, srcCanvas.width))
    const ratio = srcCanvas.height / Math.max(1, srcCanvas.width)
    ocrCanvas.width = targetW
    ocrCanvas.height = Math.round(targetW * ratio)
    const ctx = ocrCanvas.getContext('2d')
    ctx.drawImage(srcCanvas, 0, 0, ocrCanvas.width, ocrCanvas.height)
    try {
      const imgData = ctx.getImageData(0, 0, ocrCanvas.width, ocrCanvas.height)
      const d = imgData.data
      const factor = 1.65
      for (let i = 0; i < d.length; i += 4) {
        const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
        const boosted = Math.max(0, Math.min(255, (gray - 128) * factor + 128))
        d[i] = d[i + 1] = d[i + 2] = boosted
      }
      ctx.putImageData(imgData, 0, 0)
    } catch {}
    return ocrCanvas
  }

  const analyzeCapturedCanvas = async (canvas) => {
    setOcrBusy(true)
    setDetectedBanner('Analizando imagen (código + OCR)...')
    setAutoFillSummary('')
    const foundParts = []

    try {
      const thumbCanvas = document.createElement('canvas')
      thumbCanvas.width = 320
      thumbCanvas.height = Math.round(320 * (canvas.height / Math.max(1, canvas.width)))
      thumbCanvas.getContext('2d').drawImage(canvas, 0, 0, thumbCanvas.width, thumbCanvas.height)
      setCapturedPhoto(thumbCanvas.toDataURL('image/jpeg', 0.72))

      // 1) Intentar leer código de barras desde la imagen capturada (original o preprocesada)
      const ocrCanvas = preprocessCanvasForOCR(canvas)
      let detectedBarcode = null
      if ('BarcodeDetector' in window) {
        try {
          const det = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'code_128', 'qr_code'] })
          const codes = await det.detect(canvas)
          if (codes.length > 0) detectedBarcode = codes[0].rawValue
        } catch {}
      }
      if (!detectedBarcode && window.ZXingBrowser?.BrowserMultiFormatReader) {
        try {
          const reader = new window.ZXingBrowser.BrowserMultiFormatReader()
          const res = reader.decodeFromCanvas(canvas)
          if (res?.getText) detectedBarcode = res.getText()
        } catch {
          try {
            const reader = new window.ZXingBrowser.BrowserMultiFormatReader()
            const res = reader.decodeFromCanvas(ocrCanvas)
            if (res?.getText) detectedBarcode = res.getText()
          } catch {}
        }
      }

      let matchedProduct = null
      if (detectedBarcode) {
        matchedProduct = productsRef.current.find((p) => p.barcode === detectedBarcode)
        if (matchedProduct) {
          setSelectedProductId(matchedProduct.id)
          setShelf(matchedProduct.shelf || 'B')
          setLevel(matchedProduct.level || 2)
          setUnknownBarcode(null)
          foundParts.push(`Producto: ${matchedProduct.name}`)
        } else {
          setUnknownBarcode(detectedBarcode)
          foundParts.push(`Código nuevo: ${detectedBarcode}`)
        }
      }

      // 2) Ejecutar OCR con contraste mejorado para auto-rellenar fecha, producto y cantidad
      let snippet = ''
      if (window.Tesseract) {
        const { data } = await window.Tesseract.recognize(ocrCanvas, 'eng', {
          logger: (m) => {
            if (m.status === 'recognizing text' && typeof m.progress === 'number') {
              setDetectedBanner(`Leyendo texto OCR ${Math.round(m.progress * 100)}%...`)
            }
          },
        })
        const rawText = (data?.text || '').trim()
        snippet = rawText.replace(/\s+/g, ' ').slice(0, 45)

        if (!matchedProduct && !detectedBarcode) {
          const byText = matchProductFromOCR(rawText)
          if (byText) {
            setSelectedProductId(byText.id)
            setShelf(byText.shelf || 'B')
            setLevel(byText.level || 2)
            foundParts.push(`Producto: ${byText.name}`)
          }
        }

        const parsedDate = extractDateFromOCRText(rawText)
        if (parsedDate) {
          setOcrDateText(parsedDate)
          setDateError('')
          foundParts.push(`Vence: ${parsedDate}`)
        }

        const qtyMatch = /\b([1-9]\d?)\s*(?:caja|cajas|uds|unidades)\b/i.exec(rawText)
        if (qtyMatch) {
          const q = Math.min(50, Math.max(1, Number(qtyMatch[1])))
          setBoxes(q)
          foundParts.push(`Cantidad: ${q}`)
        }
      }

      setStep(2)
      if (foundParts.length > 0) {
        const summary = `Auto-rellenado: ${foundParts.join(' • ')}`
        setAutoFillSummary(summary)
        setDetectedBanner(summary)
      } else {
        const msg = snippet ? `OCR leyó "${snippet}" — edita manualmente` : 'Foto guardada — acerca más la fecha o edita manualmente'
        setAutoFillSummary(msg)
        setDetectedBanner(msg)
        setManualEdit(true)
      }
    } catch (err) {
      const msg = `Foto guardada — edita manualmente (${err?.message || 'OCR sin lectura'})`
      setAutoFillSummary(msg)
      setDetectedBanner(msg)
      setManualEdit(true)
    } finally {
      setOcrBusy(false)
    }
  }

  const runOCRDateScan = async () => {
    const v = videoRef.current
    if (!v || v.readyState < 2) {
      setDetectedBanner('Cámara no lista — usa Editar manualmente o Foto nativa')
      return
    }
    const canvas = document.createElement('canvas')
    const w = Math.max(960, v.videoWidth || 960)
    const h = Math.round(w * ((v.videoHeight || 720) / Math.max(1, v.videoWidth || 960)))
    canvas.width = w
    canvas.height = h
    canvas.getContext('2d').drawImage(v, 0, 0, w, h)
    await analyzeCapturedCanvas(canvas)
  }

  const handleNativePhotoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = async () => {
      const canvas = document.createElement('canvas')
      const w = Math.min(1280, Math.max(960, img.width))
      const h = Math.round(w * (img.height / Math.max(1, img.width)))
      canvas.width = w
      canvas.height = h
      canvas.getContext('2d').drawImage(img, 0, 0, w, h)
      URL.revokeObjectURL(url)
      await analyzeCapturedCanvas(canvas)
    }
    img.src = url
  }

  const toggleTorch = async () => {
    const next = !torchOn
    const track = streamRef.current?.getVideoTracks?.()[0]
    if (track && track.getCapabilities) {
      const caps = track.getCapabilities()
      if (caps.torch) {
        try {
          await track.applyConstraints({ advanced: [{ torch: next }] })
          setTorchOn(next)
          setTorchMode(next ? 'hardware' : '')
          return
        } catch { }
      }
    }
    setTorchOn(next)
    setTorchMode(next ? 'screen' : '')
  }

  const handleQuickCreate = (e) => {
    e.preventDefault()
    if (!quickName.trim()) return
    const created = onQuickAddProduct({
      supplier: 'GENERAL',
      category: 'General',
      name: quickName.trim(),
      barcode: unknownBarcode,
      unitLabel: 'Cajas',
      shelf: quickShelf,
      level: Number(quickLevel),
      minStockBoxes: 2,
      stockNote: 'nuevo',
      shortage: false,
    })
    setSelectedProductId(created.id)
    setShelf(created.shelf)
    setLevel(created.level)
    setUnknownBarcode(null)
    setQuickName('')
    setStep(2)
    setDetectedBanner(`Producto creado: ${created.name}`)
  }

  const applyPreset = (productId, dateES, label) => {
    const p = products.find((x) => x.id === productId)
    setSelectedProductId(productId)
    if (p) {
      setShelf(p.shelf || 'B')
      setLevel(p.level || 2)
    }
    setOcrDateText(dateES)
    setDateError('')
    setStep(2)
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
      onRegisterEntry({ productId: selectedProduct.id, expiryDate: iso, boxes, shelf, level: Number(level), position, photoDataUrl: capturedPhoto })
    }
  }

  const productBatches = batches.filter((b) => b.productId === selectedProduct?.id && b.boxes > 0).sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))

  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-inverse-surface flex flex-col justify-between relative">
      <section className=${`relative w-full h-[380px] shrink-0 overflow-hidden flex flex-col justify-between p-page-margin ${torchOn && torchMode === 'screen' ? 'ring-8 ring-inset ring-white bg-white/15' : ''}`}>
        <video
          ref=${videoRef}
          autoPlay
          playsInline
          muted
          onCanPlay=${() => videoRef.current?.play().catch(() => { })}
          style=${{ width: '100%', height: '100%', objectFit: 'cover' }}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        ${cameraState !== 'active' && html`<div className="absolute inset-0 z-[1] bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 pointer-events-none" />`}
        <div className=${`absolute inset-0 z-[2] pointer-events-none ${torchOn && torchMode === 'screen' ? 'bg-white/25' : 'bg-light-inverse-surface/20'}`} aria-hidden="true" />

        <header className="relative z-10 flex items-center justify-between gap-gutter-sm">
          <button type="button" onClick=${onBack} aria-label="Volver" className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
          </button>

          <div className="px-gutter-md py-gutter-xs rounded-full bg-light-inverse-surface/85 border border-light-outline-variant/40 text-light-inverse-on-surface">
            <span className="font-label text-label-sm">
              Paso ${step}/2 • ${mode === 'salida' ? 'Salida FEFO' : 'Entrada'}
            </span>
          </div>

          <button type="button" onClick=${toggleTorch} aria-label="Linterna" className=${`inline-flex items-center justify-center w-12 h-12 rounded-full border ${torchOn ? 'bg-amber-signal text-light-on-warning-container border-amber-signal' : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'}`}>
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">flashlight_on</span>
          </button>
        </header>

        <div className="relative z-10 flex flex-col items-center justify-center gap-gutter-sm my-auto py-gutter-xs">
          <div className=${`w-full max-w-[290px] h-24 rounded-md border-2 ${step === 1 ? 'border-emerald-signal' : 'border-amber-signal'} bg-light-inverse-surface/25 flex flex-col items-center justify-center p-gutter-xs`}>
            <span className=${`material-symbols-outlined text-[28px] ${step === 1 ? 'text-emerald-signal' : 'text-amber-signal'}`} aria-hidden="true">
              ${step === 1 ? 'barcode_scanner' : 'document_scanner'}
            </span>
            <span className="px-gutter-sm py-0.5 rounded bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-label-sm text-center">
              ${detectedBanner}
            </span>
          </div>

          ${cameraState === 'active' && html`
            <div className="flex items-center gap-gutter-xs flex-wrap justify-center">
              <button
                type="button"
                disabled=${ocrBusy}
                onClick=${runOCRDateScan}
                className="px-gutter-md py-gutter-xs rounded-full bg-emerald-signal text-light-on-optimal-container font-headline text-label-sm inline-flex items-center gap-gutter-xs shadow active:scale-[0.96] disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">photo_camera</span>
                <span>${ocrBusy ? 'Leyendo OCR...' : 'Capturar lote y leer fecha (OCR)'}</span>
              </button>

              <label className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm inline-flex items-center gap-1 cursor-pointer shadow">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_a_photo</span>
                <span>Foto nativa</span>
                <input type="file" accept="image/*" capture="environment" className="hidden" onChange=${handleNativePhotoUpload} />
              </label>

              ${videoDevices.length > 1 && html`
                <button type="button" onClick=${switchCamera} className="px-gutter-sm py-gutter-xs rounded-full bg-light-inverse-surface/85 text-light-inverse-on-surface border border-light-outline-variant/50 font-label text-label-sm inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">cameraswitch</span>
                  <span>(${deviceIdx + 1}/${videoDevices.length})</span>
                </button>
              `}
            </div>
          `}

          ${capturedPhoto && html`
            <div className="flex items-center gap-gutter-xs bg-light-inverse-surface/90 border border-emerald-signal rounded-md p-1">
              <img src=${capturedPhoto} alt="Captura del lote" className="w-10 h-10 rounded object-cover" />
              <span className="font-label text-label-sm text-emerald-signal pr-2">Captura guardada</span>
            </div>
          `}

          ${cameraState !== 'active' && html`
            <div className="flex flex-col items-center gap-gutter-xs">
              <button type="button" onClick=${() => startCamera()} className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow">
                ${cameraState === 'initializing' ? 'Iniciando cámara...' : 'Reintentar cámara'}
              </button>
              ${cameraError && html`<span className="px-gutter-sm py-0.5 rounded bg-light-inverse-surface/90 text-amber-signal font-label text-label-sm text-center max-w-[280px]">${cameraError}</span>`}
            </div>
          `}
        </div>
      </section>

      <main className="relative z-20 w-full bg-light-surface-container-lowest rounded-t-xl border-t border-light-outline-variant px-page-margin pt-gutter-sm pb-gutter-lg flex flex-col gap-gutter-md">
        <div className="w-10 h-1.5 rounded-full bg-light-surface-container-high mx-auto" aria-hidden="true" />

        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-light-primary">
            ${autoFillSummary ? autoFillSummary : 'Datos del lote'}
          </span>
          <button
            type="button"
            onClick=${() => setManualEdit((v) => !v)}
            className=${`shrink-0 inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full font-label text-label-sm border ${
              manualEdit
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>
            <span>${manualEdit ? 'Editando manual' : 'Editar manualmente'}</span>
          </button>
        </div>

        ${unknownBarcode && html`
          <form onSubmit=${handleQuickCreate} className="bg-light-secondary-container border border-light-secondary rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-secondary-container">Código nuevo: ${unknownBarcode}</span>
              <button type="button" onClick=${() => setUnknownBarcode(null)} className="text-light-on-secondary-container font-label text-label-sm">Cancelar</button>
            </div>
            <input type="text" placeholder="Nombre del producto nuevo" value=${quickName} onChange=${(e) => setQuickName(e.target.value)} className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md px-gutter-sm py-gutter-xs" required />
            <div className="grid grid-cols-2 gap-gutter-xs">
              <select value=${quickShelf} onChange=${(e) => setQuickShelf(e.target.value)} className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md py-gutter-xs">
                ${SHELVES.map((s) => html`<option key=${s} value=${s}>Estante ${s}</option>`)}
              </select>
              <select value=${quickLevel} onChange=${(e) => setQuickLevel(Number(e.target.value))} className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md py-gutter-xs">
                ${LEVELS.map((l) => html`<option key=${l} value=${l}>Nivel ${l}</option>`)}
              </select>
            </div>
            <button type="submit" className="w-full min-h-[42px] rounded-md bg-light-secondary text-light-on-secondary font-headline text-label-sm">Crear en 5s y continuar</button>
          </form>
        `}

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant">Simular escaneo (prueba instantánea FEFO):</span>
          <div className="flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs">
            <button type="button" onClick=${() => applyPreset('prod-leche-entera', '15/02/2027', 'Simulación: Leche 15/02/2027 (Bloqueo)')} className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container border border-coral-signal font-label text-label-sm">
              Leche 15/02/2027 (Alerta)
            </button>
            <button type="button" onClick=${() => applyPreset('prod-leche-entera', '12/12/2026', 'Simulación: Leche 12/12/2026 (OK)')} className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-optimal-container text-light-on-optimal-container border border-emerald-signal font-label text-label-sm">
              Leche 12/12/2026 (OK)
            </button>
            <button type="button" onClick=${() => applyPreset('prod-jarabe-vainilla', '10/08/2027', 'Simulación: Vainilla 10/08/2027 (Alerta)')} className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container border border-amber-signal font-label text-label-sm">
              Vainilla 10/08/2027
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between">
            <label htmlFor="scanner-product" className="font-label text-label-sm text-light-primary">Paso 1 • Producto</label>
            <span className="font-mono text-label-sm text-light-on-surface-variant">${selectedProduct?.barcode}</span>
          </div>
          <select
            id="scanner-product"
            value=${selectedProductId}
            onChange=${(e) => {
      const id = e.target.value
      const p = products.find((x) => x.id === id)
      setSelectedProductId(id)
      if (p) { setShelf(p.shelf || 'B'); setLevel(p.level || 2) }
      setStep(2)
      const first = batches.filter((b) => b.productId === id && b.boxes > 0).sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))[0]
      if (first && mode === 'salida') setOcrDateText(formatDateES(first.expiryDate))
    }}
            className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant font-headline text-title-lg text-light-on-surface py-gutter-sm px-gutter-md"
          >
            ${products.map((p) => html`<option key=${p.id} value=${p.id}>${p.supplier} • ${p.name}</option>`)}
          </select>
          ${productBatches[0]
      ? html`<p className="font-body text-body-md text-light-on-surface-variant">Lote prioritario: ${formatDateES(productBatches[0].expiryDate)} • Estante ${productBatches[0].shelf} - Nivel ${productBatches[0].level}</p>`
      : html`<p className="font-body text-body-md text-light-error">Sin stock en bodega</p>`}
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="ocr-fecha" className="font-label text-label-sm text-light-on-surface-variant">Paso 2 • Fecha de vencimiento (DD/MM/AAAA)</label>
          <div className="flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm">
            <span className="material-symbols-outlined text-[22px] text-light-on-surface-variant" aria-hidden="true">calendar_today</span>
            <input id="ocr-fecha" type="text" value=${ocrDateText} onChange=${(e) => setOcrDateText(e.target.value)} placeholder="DD/MM/AAAA" className="w-full bg-transparent border-0 p-0 font-mono text-mono-lg text-light-on-surface tabular-nums focus:ring-0" />
            <label className="relative inline-flex items-center justify-center px-gutter-sm py-1 rounded bg-light-primary-container text-light-on-primary-container font-label text-label-sm cursor-pointer shrink-0">
              <span>Calendario</span>
              <input
                type="date"
                aria-label="Elegir fecha en calendario"
                value=${parseDateESToISO(ocrDateText) || ''}
                onChange=${(e) => { if (e.target.value) { setOcrDateText(formatDateES(e.target.value)); setDateError('') } }}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
              />
            </label>
          </div>
          ${dateError && html`<span className="font-label text-label-sm text-light-error">${dateError}</span>`}
        </div>

        ${mode === 'entrada' && html`
          <div className="grid grid-cols-3 gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="entry-shelf" className="font-label text-label-sm text-light-on-surface-variant">Estante</label>
              <select id="entry-shelf" value=${shelf} onChange=${(e) => setShelf(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant font-label text-label-lg text-light-on-surface py-gutter-sm">
                ${SHELVES.map((s) => html`<option key=${s} value=${s}>Estante ${s}</option>`)}
              </select>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="entry-level" className="font-label text-label-sm text-light-on-surface-variant">Nivel</label>
              <select id="entry-level" value=${level} onChange=${(e) => setLevel(Number(e.target.value))} className="rounded-md bg-light-surface-container-low border border-light-outline-variant font-label text-label-lg text-light-on-surface py-gutter-sm">
                ${LEVELS.map((l) => html`<option key=${l} value=${l}>Nivel ${l}</option>`)}
              </select>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="entry-pos" className="font-label text-label-sm text-light-on-surface-variant">Posición</label>
              <select id="entry-pos" value=${position} onChange=${(e) => setPosition(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant font-label text-label-lg text-light-on-surface py-gutter-sm">
                <option value="Adelante">Adelante</option>
                <option value="Atrás">Atrás</option>
              </select>
            </div>
          </div>
        `}

        <div className="flex items-center justify-between gap-gutter-md">
          <div>
            <span id="stp-scanner-label" className="font-label text-label-lg text-light-on-surface block">${mode === 'salida' ? 'Cajas a retirar' : 'Cajas recibidas'}</span>
            <span className="font-body text-body-md text-light-on-surface-variant">Toca - o +</span>
          </div>
          <div role="group" aria-labelledby="stp-scanner-label" className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xs">
            <button type="button" onClick=${() => setBoxes((b) => Math.max(1, b - 1))} aria-label="Disminuir" className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">remove</span>
            </button>
            <span className="w-12 text-center font-mono text-mono-lg text-light-on-surface tabular-nums">${boxes}</span>
            <button type="button" onClick=${() => setBoxes((b) => Math.min(50, b + 1))} aria-label="Aumentar" className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">add</span>
            </button>
          </div>
        </div>

        <button type="button" onClick=${handleSubmit} className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[56px] px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg active:scale-[0.98]">
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">${mode === 'salida' ? 'fact_check' : 'inventory'}</span>
          <span>${mode === 'salida' ? 'Validar Lote FEFO' : 'Registrar Entrada en Bodega'}</span>
        </button>
      </main>
    </div>
  `
}

function AdminDashboard({ store, products, batches, logs, activeUser, onSwitchToEmployee, onLogout, onOpenScanner, onAddProduct, onUpdateProduct, onDeleteProduct, onImportStore, onResetDemo }) {
  const [tab, setTab] = useState('dashboard')
  const [filter, setFilter] = useState('todos')
  const [editingId, setEditingId] = useState(null)
  const [formSupplier, setFormSupplier] = useState('MOCAY')
  const [formName, setFormName] = useState('')
  const [formBarcode, setFormBarcode] = useState('')
  const [formShelf, setFormShelf] = useState('B')
  const [formLevel, setFormLevel] = useState(2)
  const [formMin, setFormMin] = useState(2)

  const activeBatches = batches.filter((b) => b.boxes > 0)
  const totalBoxes = activeBatches.reduce((sum, b) => sum + b.boxes, 0)
  const shortageProducts = products.filter((p) => {
    const sum = activeBatches.filter((b) => b.productId === p.id).reduce((s, b) => s + b.boxes, 0)
    return p.shortage || sum === 0 || sum <= p.minStockBoxes
  })
  const expiringUnder5Days = activeBatches.filter((b) => daysUntilExpiry(b.expiryDate) < 5).length

  const statusBadge = (status) => {
    if (status === 'critico') return html`<span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container font-label shrink-0"><span className="w-2 h-2 rounded-full bg-coral-signal" aria-hidden="true" /><span className="font-label text-label-sm">Crítico</span></span>`
    if (status === 'proximo') return html`<span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label shrink-0"><span className="w-2 h-2 rounded-full bg-amber-signal" aria-hidden="true" /><span className="font-label text-label-sm">Próximo</span></span>`
    return html`<span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-optimal-container text-light-on-optimal-container font-label shrink-0"><span className="w-2 h-2 rounded-full bg-emerald-signal" aria-hidden="true" /><span className="font-label text-label-sm">Óptimo</span></span>`
  }

  const handleSaveProduct = (e) => {
    e.preventDefault()
    if (!formName.trim()) return
    const payload = {
      supplier: formSupplier.trim() || 'GENERAL',
      category: 'Cafetería',
      name: formName.trim(),
      barcode: formBarcode.trim() || String(7700000000000 + Math.floor(Math.random() * 9999999)),
      unitLabel: 'Cajas',
      shelf: formShelf,
      level: Number(formLevel),
      minStockBoxes: Number(formMin) || 2,
      stockNote: 'activo',
      shortage: false,
    }
    if (editingId) {
      onUpdateProduct(editingId, payload)
      setEditingId(null)
    } else {
      onAddProduct(payload)
    }
    setFormName('')
    setFormBarcode('')
  }

  const startEdit = (p) => {
    setEditingId(p.id)
    setFormSupplier(p.supplier || 'MOCAY')
    setFormName(p.name)
    setFormBarcode(p.barcode || '')
    setFormShelf(p.shelf || 'B')
    setFormLevel(p.level || 2)
    setFormMin(p.minStockBoxes || 2)
  }

  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between pb-24">
      <div className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-md">
        <header className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <span className="font-label text-label-sm text-light-primary">Modo Administrador • ${activeUser}</span>
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                ${tab === 'dashboard' ? 'Auditoría Sanitaria' : tab === 'ubicaciones' ? 'Catálogo y Ubicaciones' : 'Logs y Respaldo'}
              </h1>
            </div>
            <button type="button" onClick=${onSwitchToEmployee} className="no-print inline-flex items-center gap-gutter-xs min-h-[40px] px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">switch_account</span>
              <span className="font-label text-label-sm">Empleado</span>
            </button>
          </div>

          ${tab === 'dashboard' && html`
            <div className="no-print grid grid-cols-2 gap-gutter-sm">
              <button type="button" onClick=${() => exportInventoryCSV(products, batches, logs)} className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-headline text-label-sm">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span>
                <span>Exportar CSV</span>
              </button>
              <button type="button" onClick=${() => window.print()} className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-headline text-label-sm">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">print</span>
                <span>Imprimir PDF</span>
              </button>
            </div>
          `}
        </header>

        ${tab === 'dashboard' && html`
          <nav className="no-print flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs">
            ${[
        { key: 'todos', label: 'Todos', dot: null },
        { key: 'faltantes', label: 'Faltantes / Pedir', dot: 'bg-amber-signal' },
        { key: 'critico', label: 'Crítico (<5d)', dot: 'bg-coral-signal' },
        { key: 'proximo', label: 'Próximo (5-15d)', dot: 'bg-amber-signal' },
        { key: 'optimo', label: 'Óptimo (>15d)', dot: 'bg-emerald-signal' },
      ].map((item) => html`
              <button key=${item.key} type="button" onClick=${() => setFilter(item.key)} className=${`shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-sm ${filter === item.key ? 'bg-light-inverse-surface text-light-inverse-on-surface' : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface'}`}>
                ${item.dot && html`<span className=${`w-2.5 h-2.5 rounded-full ${item.dot}`} aria-hidden="true" />`}
                <span>${item.label}</span>
              </button>
            `)}
          </nav>

          <section className="grid grid-cols-3 gap-gutter-sm items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">En bodega</span>
              <p className="font-mono text-mono-lg text-light-on-surface tabular-nums">${totalBoxes}</p>
            </article>
            <article className="h-full bg-light-warning-container border border-amber-signal rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-warning-container">Stock mín.</span>
              <p className="font-mono text-mono-lg text-light-on-warning-container tabular-nums">${shortageProducts.length}</p>
            </article>
            <article className="h-full bg-light-error-container border border-coral-signal rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-error-container">Vencen &lt;5d</span>
              <p className="font-mono text-mono-lg text-light-on-error-container tabular-nums">${expiringUnder5Days}</p>
            </article>
          </section>

          <main className="flex flex-col gap-gutter-md">
            ${filter === 'faltantes'
        ? shortageProducts.map((product) => html`
                  <article key=${product.id} className="bg-light-surface-container-lowest border border-amber-signal rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-primary">${product.supplier}</span>
                      <h2 className="font-title text-title-lg text-light-on-surface">${product.name}</h2>
                      <p className="font-body text-body-md text-light-warning">${product.stockNote}</p>
                    </div>
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label text-label-sm shrink-0">Pedir</span>
                  </article>
                `)
        : products.map((product) => {
          const prodBatches = activeBatches.filter((b) => b.productId === product.id).sort((a, b) => a.expiryDate.localeCompare(b.expiryDate)).filter((b) => filter === 'todos' || getBatchStatus(b.expiryDate) === filter)
          if (prodBatches.length === 0) return null
          const totalProdBoxes = activeBatches.filter((b) => b.productId === product.id).reduce((s, b) => s + b.boxes, 0)
          const isLow = totalProdBoxes <= product.minStockBoxes

          return html`
                    <section key=${product.id} className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <div>
                          <span className="font-label text-label-sm text-light-primary block">${product.supplier}</span>
                          <h2 className="font-title text-title-lg text-light-on-surface">${product.name}</h2>
                          ${product.lastActivity && html`
                            <p className="font-label text-label-sm text-light-on-surface-variant">
                              Último mov.: ${product.lastActivity.user} • ${product.lastActivity.action} ${product.lastActivity.detail} (${product.lastActivity.timestamp})
                            </p>
                          `}
                        </div>
                        ${isLow && html`
                          <span className="px-gutter-sm py-0.5 rounded-full bg-light-warning-container text-light-on-warning-container font-label text-label-sm">
                            Stock bajo (${totalProdBoxes}/${product.minStockBoxes})
                          </span>
                        `}
                      </div>

                      ${prodBatches.map((batch) => {
            const status = getBatchStatus(batch.expiryDate)
            return html`
                          <article key=${batch.id} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
                            <div className="flex items-center gap-gutter-sm">
                              ${batch.photoDataUrl && html`<img src=${batch.photoDataUrl} alt=${`Foto ${batch.id}`} className="w-12 h-12 rounded object-cover border border-light-outline-variant shrink-0" />`}
                              <div className="flex flex-col gap-gutter-xs">
                                <div className="flex items-center gap-gutter-xs flex-wrap">
                                  <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low font-label text-label-sm text-light-on-surface">${formatLocation(batch)}</span>
                                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">${batch.boxes} ${product.unitLabel}</span>
                                </div>
                                <p className=${`font-mono text-mono-md tabular-nums ${status === 'critico' ? 'text-light-error' : status === 'proximo' ? 'text-light-warning' : 'text-light-on-surface-variant'}`}>
                                  Caduca: ${formatDateES(batch.expiryDate)} • ${batch.id}
                                </p>
                              </div>
                            </div>
                            ${statusBadge(status)}
                          </article>
                        `
          })}
                    </section>
                  `
        })}
          </main>
        `}

        ${tab === 'ubicaciones' && html`
          <main className="flex flex-col gap-gutter-lg">
            <form onSubmit=${handleSaveProduct} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">${editingId ? 'Editar producto' : 'Nuevo producto al catálogo'}</h2>
              <input type="text" placeholder="Empresa (ej. MOCAY, ECUAPAN)" value=${formSupplier} onChange=${(e) => setFormSupplier(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" required />
              <input type="text" placeholder="Nombre del producto" value=${formName} onChange=${(e) => setFormName(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" required />
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input type="text" placeholder="Código barras" value=${formBarcode} onChange=${(e) => setFormBarcode(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" />
                <input type="number" min="1" placeholder="Stock mín." value=${formMin} onChange=${(e) => setFormMin(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" />
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <select value=${formShelf} onChange=${(e) => setFormShelf(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md py-gutter-sm">
                  ${SHELVES.map((s) => html`<option key=${s} value=${s}>Estante ${s}</option>`)}
                </select>
                <select value=${formLevel} onChange=${(e) => setFormLevel(Number(e.target.value))} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md py-gutter-sm">
                  ${LEVELS.map((l) => html`<option key=${l} value=${l}>Nivel ${l}</option>`)}
                </select>
              </div>
              <div className="flex gap-gutter-sm">
                <button type="submit" className="flex-1 min-h-[48px] rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg">${editingId ? 'Guardar cambios' : 'Agregar Producto'}</button>
                ${editingId && html`<button type="button" onClick=${() => { setEditingId(null); setFormName(''); setFormBarcode('') }} className="px-gutter-md rounded-md border border-light-outline-variant font-label text-label-sm">Cancelar</button>`}
              </div>
            </form>

            <section className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">Catálogo (${products.length})</h2>
              ${products.map((p) => html`
                <article key=${p.id} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex items-center justify-between gap-gutter-sm">
                  <div className="min-w-0">
                    <p className="font-title text-body-lg text-light-on-surface truncate">${p.name}</p>
                    <p className="font-mono text-label-sm text-light-on-surface-variant">${p.barcode} • Estante ${p.shelf || 'B'}-${p.level || 2}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button type="button" onClick=${() => startEdit(p)} aria-label="Editar" className="p-2 text-light-primary"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                    <button type="button" onClick=${() => onDeleteProduct(p.id)} aria-label="Eliminar" className="p-2 text-light-error"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                  </div>
                </article>
              `)}
            </section>
          </main>
        `}

        ${tab === 'logs' && html`
          <main className="flex flex-col gap-gutter-md">
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">Sesión y Respaldo JSON</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">Conectada como: <strong>${activeUser}</strong></p>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button type="button" onClick=${() => exportDatabaseJSON(store)} className="min-h-[42px] rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-sm">Exportar JSON</button>
                <label className="min-h-[42px] rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm flex items-center justify-center cursor-pointer">
                  <span>Importar JSON</span>
                  <input type="file" accept="application/json" className="hidden" onChange=${(e) => {
        const file = e.target.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onload = () => {
          try {
            const data = JSON.parse(reader.result)
            if (data.products && data.batches) onImportStore(data)
          } catch { }
        }
        reader.readAsText(file)
      }} />
                </label>
              </div>
              <button type="button" onClick=${onLogout} className="min-h-[42px] rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm">Cerrar sesión / Cambiar usuario</button>
              <button type="button" onClick=${onResetDemo} className="min-h-[40px] rounded-md border border-coral-signal text-light-error font-label text-label-sm">Restablecer datos iniciales</button>
            </section>

            <section className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">Historial de movimientos</h2>
              ${logs.map((log) => html`
                <article key=${log.id} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className=${`px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${log.type === 'BLOQUEO_FEFO' ? 'bg-light-error-container text-light-on-error-container' : log.type === 'ENTRADA' ? 'bg-light-primary-container text-light-on-primary-container' : 'bg-light-optimal-container text-light-on-optimal-container'}`}>
                      ${log.type}
                    </span>
                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">${log.timestamp}</span>
                  </div>
                  <p className="font-title text-body-lg text-light-on-surface">${log.productName}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">${log.details}</p>
                  <span className="font-label text-label-sm text-light-outline">${log.user}</span>
                </article>
              `)}
            </section>
          </main>
        `}
      </div>

      <nav className="no-print fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-sm py-gutter-sm grid grid-cols-4 gap-gutter-xs">
        <button type="button" onClick=${() => setTab('dashboard')} className=${`min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded ${tab === 'dashboard' ? 'text-light-primary' : 'text-light-on-surface-variant'}`}>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">dashboard</span>
          <span className="font-label text-label-sm text-center">Dashboard</span>
        </button>
        <button type="button" onClick=${() => setTab('ubicaciones')} className=${`min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded ${tab === 'ubicaciones' ? 'text-light-primary' : 'text-light-on-surface-variant'}`}>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">shelves</span>
          <span className="font-label text-label-sm text-center">Catálogo</span>
        </button>
        <button type="button" onClick=${() => onOpenScanner('salida')} className="min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">qr_code_scanner</span>
          <span className="font-label text-label-sm text-center">Escáner</span>
        </button>
        <button type="button" onClick=${() => setTab('logs')} className=${`min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded ${tab === 'logs' ? 'text-light-primary' : 'text-light-on-surface-variant'}`}>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">group</span>
          <span className="font-label text-label-sm text-center">Logs</span>
        </button>
      </nav>
    </div>
  `
}

const STORAGE_KEY = 'la_alegria_fefo_v3'
const SESSION_KEY = 'la_alegria_session_v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed.products?.length && parsed.batches) return parsed
    }
  } catch { }
  return { products: INITIAL_PRODUCTS, batches: INITIAL_BATCHES, logs: INITIAL_LOGS }
}

function loadSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function nowStamp() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function App() {
  const [store, setStore] = useState(loadState)
  const [currentUser, setCurrentUser] = useState(loadSession)
  const [viewMode, setViewMode] = useState(() => loadSession()?.role || 'employee')
  const [screen, setScreen] = useState('home')
  const [scannerMode, setScannerMode] = useState('salida')
  const [validationContext, setValidationContext] = useState(null)
  const [toast, setToast] = useState('')

  const activeUser = currentUser?.label || 'Usuario'

  const handleLogin = (user) => {
    setCurrentUser(user)
    setViewMode(user.role)
    setScreen('home')
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(user)) } catch { }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setScreen('home')
    try { sessionStorage.removeItem(SESSION_KEY) } catch { }
  }

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)) } catch { }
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
            productId,
            loteId: result.earliestBatch.id,
            cantidad: requestedBoxes,
            productName: `${product.name} (${product.supplier})`,
            details: `Escaneó ${formatDateES(scannedExpiryISO)}; bloqueado por lote ${formatDateES(result.earliestBatch.expiryDate)} (${formatLocation(result.earliestBatch)})`,
          },
          ...prev.logs,
        ],
      }))
      setValidationContext({ product, scannedExpiryISO, earliestBatch: result.earliestBatch, requestedBoxes })
      setScreen('fefo_blocked')
      return
    }
    setValidationContext({ product, batch: result.targetBatch, requestedBoxes })
    setScreen('fefo_authorized')
  }

  const handleConfirmExit = (batchId, boxesRemoved) => {
    const targetBatch = store.batches.find((b) => b.id === batchId)
    const product = store.products.find((p) => p.id === targetBatch?.productId)
    if (!targetBatch || !product) return
    const stamp = nowStamp()

    setStore((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === product.id ? { ...p, lastActivity: { user: activeUser, action: 'Sacó', detail: `-${boxesRemoved}`, timestamp: stamp } } : p
      ),
      batches: prev.batches.map((b) => {
        if (b.id !== batchId) return b
        const nextBoxes = Math.max(0, b.boxes - boxesRemoved)
        return { ...b, boxes: nextBoxes, status: nextBoxes === 0 ? 'agotado' : 'activo' }
      }),
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: stamp,
          user: activeUser,
          type: 'SALIDA',
          productId: product.id,
          loteId: targetBatch.id,
          cantidad: boxesRemoved,
          productName: `${product.name} (${product.supplier})`,
          details: `-${boxesRemoved} cajas • Lote ${targetBatch.id} (${formatDateES(targetBatch.expiryDate)}) • ${formatLocation(targetBatch)}`,
        },
        ...prev.logs,
      ],
    }))
    showToast(`Salida confirmada: -${boxesRemoved} de ${product.name}`)
    setScreen('home')
  }

  const handleRegisterEntry = ({ productId, expiryDate, boxes, shelf, level, position, photoDataUrl }) => {
    const product = store.products.find((p) => p.id === productId)
    if (!product) return
    const stamp = nowStamp()

    // Regla FEFO Entrada: si ya existe un lote activo con la misma fecha exacta, suma las cajas
    const existingBatch = store.batches.find((b) => b.productId === productId && b.expiryDate === expiryDate && b.boxes > 0)
    let loteId
    let updatedBatches

    if (existingBatch) {
      loteId = existingBatch.id
      updatedBatches = store.batches.map((b) =>
        b.id === existingBatch.id
          ? { ...b, boxes: b.boxes + boxes, photoDataUrl: photoDataUrl || b.photoDataUrl }
          : b
      )
    } else {
      const newBatch = {
        id: `L-${String(Date.now()).slice(-4)}`,
        productId,
        expiryDate,
        boxes,
        entryDate: new Date().toISOString().slice(0, 10),
        status: 'activo',
        shelf,
        level,
        position,
        photoDataUrl: photoDataUrl || null,
      }
      loteId = newBatch.id
      updatedBatches = [...store.batches, newBatch]
    }

    setStore((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, shortage: false, lastActivity: { user: activeUser, action: 'Agregó', detail: `+${boxes}`, timestamp: stamp } } : p
      ),
      batches: updatedBatches,
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: stamp,
          user: activeUser,
          type: 'ENTRADA',
          productId,
          loteId,
          cantidad: boxes,
          productName: `${product.name} (${product.supplier})`,
          details: `+${boxes} cajas (${existingBatch ? 'sumado a lote existente' : 'nuevo lote'}) • Vence ${formatDateES(expiryDate)} • Estante ${shelf} - Nivel ${level}`,
        },
        ...prev.logs,
      ],
    }))
    showToast(`Entrada guardada: +${boxes} de ${product.name}`)
    setScreen('home')
  }

  const handleModifyUnits = (productId, batchId, newUnits) => {
    const product = store.products.find((p) => p.id === productId)
    const targetBatch = store.batches.find((b) => b.id === batchId)
    if (!product || !targetBatch) return
    const stamp = nowStamp()
    const prevUnits = targetBatch.boxes

    setStore((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, lastActivity: { user: activeUser, action: 'Modificó', detail: `${prevUnits} → ${newUnits}`, timestamp: stamp } } : p
      ),
      batches: prev.batches.map((b) => (b.id === batchId ? { ...b, boxes: newUnits, status: newUnits === 0 ? 'agotado' : 'activo' } : b)),
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: stamp,
          user: activeUser,
          type: 'MODIFICACION',
          productId,
          loteId: targetBatch.id,
          cantidad: newUnits,
          productName: `${product.name} (${product.supplier})`,
          details: `Ajuste de unidades: ${prevUnits} → ${newUnits} • Lote ${targetBatch.id}`,
        },
        ...prev.logs,
      ],
    }))
    showToast(`Unidades actualizadas: ${product.name} (${prevUnits} → ${newUnits})`)
    setScreen('home')
  }

  const handleAddProduct = (prod) => {
    const newProd = { id: `prod-${Date.now()}`, ...prod }
    setStore((prev) => ({ ...prev, products: [...prev.products, newProd] }))
    showToast(`Producto agregado: ${newProd.name}`)
    return newProd
  }

  const handleUpdateProduct = (id, payload) => {
    setStore((prev) => ({ ...prev, products: prev.products.map((p) => (p.id === id ? { ...p, ...payload } : p)) }))
    showToast(`Producto actualizado: ${payload.name}`)
  }

  const handleDeleteProduct = (id) => {
    setStore((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
      batches: prev.batches.filter((b) => b.productId !== id),
    }))
    showToast('Producto eliminado del catálogo')
  }

  const handleResetDemo = () => {
    setStore({ products: INITIAL_PRODUCTS, batches: INITIAL_BATCHES, logs: INITIAL_LOGS })
    showToast('Datos iniciales restablecidos')
  }

  if (!currentUser) {
    return html`<${LoginScreen} onLogin=${handleLogin} />`
  }

  return html`
    <div className="min-h-screen bg-light-surface-container-low">
      ${toast && html`
        <div role="status" className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-[390px] w-[90%] bg-light-inverse-surface text-light-inverse-on-surface px-gutter-md py-gutter-sm rounded-md shadow-lg font-label text-label-sm text-center">
          ${toast}
        </div>
      `}

      ${screen === 'scanner' && html`
        <${DualScanner}
          mode=${scannerMode}
          products=${store.products}
          batches=${store.batches}
          onBack=${() => setScreen('home')}
          onValidateExit=${handleValidateExit}
          onRegisterEntry=${handleRegisterEntry}
          onQuickAddProduct=${handleAddProduct}
        />
      `}

      ${screen === 'modify' && html`
        <${ModifyUnitsView}
          products=${store.products}
          batches=${store.batches}
          onBack=${() => setScreen('home')}
          onSaveUnits=${handleModifyUnits}
        />
      `}

      ${screen === 'fefo_blocked' && validationContext && html`
        <${FefoBlockedView}
          product=${validationContext.product}
          scannedExpiryISO=${validationContext.scannedExpiryISO}
          earliestBatch=${validationContext.earliestBatch}
          onSelectCorrectBatch=${(batch) => {
        setValidationContext({ product: validationContext.product, batch, requestedBoxes: validationContext.requestedBoxes })
        setScreen('fefo_authorized')
      }}
          onBackToScanner=${() => setScreen('scanner')}
        />
      `}

      ${screen === 'fefo_authorized' && validationContext && html`
        <${FefoAuthorizedView}
          product=${validationContext.product}
          batch=${validationContext.batch}
          initialBoxes=${validationContext.requestedBoxes}
          onConfirmExit=${handleConfirmExit}
          onBackToScanner=${() => setScreen('scanner')}
        />
      `}

      ${screen === 'home' && viewMode === 'employee' && html`
        <${EmployeeHome}
          userName=${currentUser.username}
          onLogout=${handleLogout}
          onOpenScanner=${handleOpenScanner}
          onOpenModify=${() => setScreen('modify')}
        />
      `}

      ${screen === 'home' && viewMode === 'admin' && html`
        <${AdminDashboard}
          store=${store}
          products=${store.products}
          batches=${store.batches}
          logs=${store.logs}
          activeUser=${activeUser}
          onSwitchToEmployee=${() => setViewMode('employee')}
          onLogout=${handleLogout}
          onOpenScanner=${handleOpenScanner}
          onAddProduct=${handleAddProduct}
          onUpdateProduct=${handleUpdateProduct}
          onDeleteProduct=${handleDeleteProduct}
          onImportStore=${(data) => { setStore(data); showToast('Respaldo JSON importado') }}
          onResetDemo=${handleResetDemo}
        />
      `}
    </div>
  `
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`)
