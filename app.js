const { useState, useEffect, useRef } = React
const html = htm.bind(React.createElement)

const SHELVES = ['A', 'B', 'C']
const LEVELS = [1, 2, 3]

const USERS = [
  { username: 'Leidy', password: '2620', role: 'employee', label: 'Leidy (Empleada)' },
  { username: 'Fanny', password: '2025', role: 'employee', label: 'Fanny (Empleada)' },
  { username: 'Andrea', password: 'contrasena1234', role: 'admin', label: 'Andrea (Admin)' },
]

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
            Inicia sesión para gestionar inventario y escáner
          </p>
        </header>

        <form onSubmit=${handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="login-user" className="font-label text-label-sm text-light-on-surface-variant">
              Usuario
            </label>
            <select
              id="login-user"
              value=${username}
              onChange=${(e) => {
      setUsername(e.target.value)
      setError('')
    }}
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
            <label htmlFor="login-pass" className="font-label text-label-sm text-light-on-surface-variant">
              Contraseña
            </label>
            <div className="flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md px-gutter-md py-gutter-xs">
              <input
                id="login-pass"
                type=${showPass ? 'text' : 'password'}
                value=${password}
                onChange=${(e) => {
      setPassword(e.target.value)
      setError('')
    }}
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
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  ${showPass ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          ${error && html`
            <div role="alert" className="px-gutter-md py-gutter-sm rounded-md bg-light-error-container text-light-on-error-container font-label text-label-sm text-center">
              ${error}
            </div>
          `}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[54px] rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">login</span>
            <span>Entrar</span>
          </button>
        </form>
      </div>
    </div>
  `
}

const INITIAL_PRODUCTS = [
  { id: 'prod-queso', supplier: 'CIFUENTES', name: 'Queso en lonchas / tajado', barcode: '8410001000011', unitLabel: 'Cajas', minStockBoxes: 2, stockNote: '3 cajas', shortage: false },
  { id: 'prod-jamon-pavo', supplier: 'DIA', name: 'Jamón de pavo', barcode: '8410001000028', unitLabel: 'Paquetes', minStockBoxes: 2, stockNote: 'hay 3', shortage: false },
  { id: 'prod-jamon-york', supplier: 'DIA', name: 'Jamón York', barcode: '8410001000035', unitLabel: 'Paquetes', minStockBoxes: 2, stockNote: 'hay 3', shortage: false },
  { id: 'prod-alfajores', supplier: 'ECUAPAN', name: 'Alfajores', barcode: '8410001000042', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '2 lotes', shortage: false },
  { id: 'prod-leche-entera', supplier: 'MOCAY', name: 'Leche Entera', barcode: '8410001000059', unitLabel: 'Cajas', minStockBoxes: 2, stockNote: 'hay 3 Cajas', shortage: false },

  { id: 'prod-tres-leches', supplier: 'ECUAPAN', name: 'Tres leches', barcode: '8410001000066', unitLabel: 'Unidades (38 uds)', minStockBoxes: 10, stockNote: 'hay 38 unidades', shortage: false },
  { id: 'prod-palmera-kinder', supplier: 'PENDIENTE', name: 'Palmera Kinder/Nutella', barcode: '8410001000073', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-palmera-azucar', supplier: 'PASCOMA', name: 'Palmera Azúcar', barcode: '8410001000080', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-palmera-choc', supplier: 'PASCOMA', name: 'Palmera Chocolate', barcode: '8410001000097', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-galletas-dibujo', supplier: 'PASCOMA', name: 'Galletas Dibujo', barcode: '8410001000103', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-pastas-te', supplier: 'PASCOMA', name: 'Pastas de té', barcode: '8410001000110', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-sin-gluten', supplier: 'PASCOMA', name: 'Galletas Sin Gluten', barcode: '8410001000127', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-magdalenas', supplier: 'PASCOMA', name: 'Magdalenas', barcode: '8410001000134', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-anis-pastas', supplier: 'PASCOMA', name: 'Anís pastas / Bizcocho anís', barcode: '8410001000141', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: '1 caja', shortage: false },
  { id: 'prod-leche-cond', supplier: 'PENDIENTE', name: 'Leche condensada', barcode: '8410001000158', unitLabel: 'Botes', minStockBoxes: 1, stockNote: '1 bote', shortage: false },

  { id: 'prod-empanadas-col', supplier: 'ECUAPAN', name: 'Empanadas Colombianas', barcode: '8410001000165', unitLabel: 'Cajas x 30 uds', minStockBoxes: 1, stockNote: 'hay 2 Cajas de 30 uds', shortage: false },
  { id: 'prod-pan-queso', supplier: 'ECUAPAN', name: 'Pan queso', barcode: '8410001000172', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 1 y 1/2', shortage: false },
  { id: 'prod-pepitos-choc', supplier: 'BERLIS', name: 'Pepitos Chocolate', barcode: '8410001000189', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 1 caja', shortage: false },
  { id: 'prod-tarta-manzana', supplier: 'VALDEMORTELE', name: 'Tarta Manzana y Dulce', barcode: '8410001000196', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 2 Cajas', shortage: false },
  { id: 'prod-nap-choc', supplier: 'RODRIGO RUIZ', name: 'Nap. Chocolate', barcode: '8410001000202', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 1 caja', shortage: false },
  { id: 'prod-croissant-gde', supplier: 'RODRIGO RUIZ', name: 'Croissant Grande', barcode: '8410001000219', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 1 caja y 1/4', shortage: false },
  { id: 'prod-barras-pan', supplier: 'MADRID PAN', name: 'Barras Pan', barcode: '8410001000226', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 2 Cajas', shortage: false },
  { id: 'prod-cafe-maq', supplier: 'MOCAY', name: 'Café máquina', barcode: '8410001000233', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 1 Caja', shortage: false },
  { id: 'prod-leche-soja', supplier: 'MOCAY', name: 'Leche soja', barcode: '8410001000240', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 1 Caja', shortage: false },
  { id: 'prod-leche-sinlac', supplier: 'MOCAY', name: 'Leche sin lactosa', barcode: '8410001000257', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 1 Caja', shortage: false },
  { id: 'prod-te-matcha', supplier: 'Amazon', name: 'Té matcha', barcode: '8410001000264', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 1 Caja', shortage: false },
  { id: 'prod-pulpa-pina', supplier: 'PULPAS', name: 'Pulpa Piña', barcode: '8410001000271', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 2 cajas', shortage: false },
  { id: 'prod-pulpa-guanabana', supplier: 'PULPAS', name: 'Pulpa Guanábana', barcode: '8410001000288', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'hay 2 cajas', shortage: false },
  { id: 'prod-mahou-tercio', supplier: 'BEBIDAS', name: 'Tercio Mahou', barcode: '8410001000295', unitLabel: 'Cajas', minStockBoxes: 2, stockNote: 'hay 3 Cajas', shortage: false },

  { id: 'prod-leche-avena', supplier: 'MOCAY', name: 'Leche de avena', barcode: '8410001000301', unitLabel: 'Cajas', minStockBoxes: 2, stockNote: 'no hay', shortage: true },
  { id: 'prod-descaf-maq', supplier: 'MOCAY', name: 'Descafeinado Máquina', barcode: '8410001000318', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-pan-yuca', supplier: 'ECUAPAN', name: 'Pan yuca', barcode: '8410001000325', unitLabel: 'Unidades', minStockBoxes: 30, stockNote: 'hay 20 unidades pedir', shortage: true },
  { id: 'prod-pepitos-azucar', supplier: 'BERLIS', name: 'Pepitos azúcar', barcode: '8410001000332', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-croissant-pist', supplier: 'VALDEMORTELE', name: 'Croissant Pistacho', barcode: '8410001000349', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-tarta-zanahoria', supplier: 'VALDEMORTELE', name: 'Tarta de Zanahoria', barcode: '8410001000356', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-tarta-choc', supplier: 'VALDEMORTELE', name: 'Tarta de Chocolate', barcode: '8410001000363', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-nap-crema', supplier: 'RODRIGO RUIZ', name: 'Nap. Crema', barcode: '8410001000370', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'pedir', shortage: true },
  { id: 'prod-emp-pollo', supplier: 'RODRIGO RUIZ', name: 'Empanadas Pollo', barcode: '8410001000387', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'pedir', shortage: true },
  { id: 'prod-emp-carne', supplier: 'RODRIGO RUIZ', name: 'Empanadas Carne', barcode: '8410001000394', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'pedir', shortage: true },
  { id: 'prod-pan-integral', supplier: 'MADRID PAN', name: 'Pan Integral', barcode: '8410001000400', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-pulpa-fresa', supplier: 'PULPAS', name: 'Pulpa Fresa', barcode: '8410001000417', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-pulpa-mora', supplier: 'PULPAS', name: 'Pulpa Mora', barcode: '8410001000424', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-pulpa-lulo', supplier: 'PULPAS', name: 'Pulpa Lulo', barcode: '8410001000431', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-pulpa-mango', supplier: 'PULPAS', name: 'Pulpa Mango', barcode: '8410001000448', unitLabel: 'Cajas', minStockBoxes: 1, stockNote: 'no hay', shortage: true },
  { id: 'prod-pan-molde', supplier: 'DIA', name: 'Pan molde', barcode: '8410001000455', unitLabel: 'Bolsas', minStockBoxes: 2, stockNote: 'Comprar x fecha', shortage: true },
  { id: 'prod-pan-tajado', supplier: 'DIA', name: 'Pan tajado', barcode: '8410001000462', unitLabel: 'Bolsas', minStockBoxes: 2, stockNote: 'Comprar x fecha', shortage: true },
  { id: 'prod-agua', supplier: 'BEBIDAS', name: 'Agua', barcode: '8410001000479', unitLabel: 'Cajas', minStockBoxes: 2, stockNote: 'comprar', shortage: true },
  { id: 'prod-cocacola', supplier: 'BEBIDAS', name: 'Cocacola', barcode: '8410001000486', unitLabel: 'Cajas', minStockBoxes: 2, stockNote: 'comprar', shortage: true },
  { id: 'prod-cocacola-zero', supplier: 'BEBIDAS', name: 'Coca Cola Zero', barcode: '8410001000493', unitLabel: 'Cajas', minStockBoxes: 2, stockNote: 'comprar', shortage: true },
  { id: 'prod-nestea', supplier: 'BEBIDAS', name: 'Nestea', barcode: '8410001000509', unitLabel: 'Cajas', minStockBoxes: 2, stockNote: 'comprar', shortage: true },
]

const INITIAL_BATCHES = [
  { id: 'CF-01', productId: 'prod-queso', expiryDate: '2026-05-01', boxes: 1, shelf: 'A', level: 1, position: 'Adelante' },
  { id: 'CF-02', productId: 'prod-queso', expiryDate: '2026-05-29', boxes: 2, shelf: 'A', level: 1, position: 'Atrás' },
  { id: 'DP-01', productId: 'prod-jamon-pavo', expiryDate: '2026-04-19', boxes: 1, shelf: 'A', level: 2, position: 'Adelante' },
  { id: 'DP-02', productId: 'prod-jamon-pavo', expiryDate: '2026-05-07', boxes: 2, shelf: 'A', level: 2, position: 'Atrás' },
  { id: 'DY-01', productId: 'prod-jamon-york', expiryDate: '2026-05-27', boxes: 1, shelf: 'A', level: 3, position: 'Adelante' },
  { id: 'DY-02', productId: 'prod-jamon-york', expiryDate: '2026-05-31', boxes: 2, shelf: 'A', level: 3, position: 'Atrás' },
  { id: 'EC-01', productId: 'prod-alfajores', expiryDate: '2026-04-26', boxes: 1, shelf: 'B', level: 1, position: 'Adelante' },
  { id: 'EC-02', productId: 'prod-alfajores', expiryDate: '2026-06-12', boxes: 1, shelf: 'B', level: 1, position: 'Atrás' },
  { id: 'MC-01', productId: 'prod-leche-entera', expiryDate: '2026-12-13', boxes: 1, shelf: 'B', level: 2, position: 'Adelante' },
  { id: 'MC-02', productId: 'prod-leche-entera', expiryDate: '2027-02-15', boxes: 2, shelf: 'B', level: 2, position: 'Atrás' },

  { id: 'EC-03', productId: 'prod-tres-leches', expiryDate: '2026-08-14', boxes: 38, shelf: 'B', level: 3, position: 'Adelante' },
  { id: 'PN-01', productId: 'prod-palmera-kinder', expiryDate: '2026-05-08', boxes: 1, shelf: 'B', level: 1, position: 'Adelante' },
  { id: 'PS-01', productId: 'prod-palmera-azucar', expiryDate: '2026-05-27', boxes: 1, shelf: 'C', level: 1, position: 'Adelante' },
  { id: 'PS-02', productId: 'prod-palmera-choc', expiryDate: '2026-09-12', boxes: 1, shelf: 'C', level: 1, position: 'Atrás' },
  { id: 'PS-03', productId: 'prod-galletas-dibujo', expiryDate: '2026-06-27', boxes: 1, shelf: 'C', level: 2, position: 'Adelante' },
  { id: 'PS-04', productId: 'prod-pastas-te', expiryDate: '2026-06-15', boxes: 1, shelf: 'C', level: 2, position: 'Atrás' },
  { id: 'PS-05', productId: 'prod-sin-gluten', expiryDate: '2027-01-28', boxes: 1, shelf: 'C', level: 3, position: 'Adelante' },
  { id: 'PS-06', productId: 'prod-magdalenas', expiryDate: '2026-06-20', boxes: 1, shelf: 'C', level: 3, position: 'Atrás' },
  { id: 'PS-07', productId: 'prod-anis-pastas', expiryDate: '2026-06-15', boxes: 1, shelf: 'C', level: 1, position: 'Adelante' },
  { id: 'LC-01', productId: 'prod-leche-cond', expiryDate: '2026-07-01', boxes: 1, shelf: 'B', level: 3, position: 'Atrás' },

  { id: 'EC-04', productId: 'prod-empanadas-col', expiryDate: '2027-01-15', boxes: 2, shelf: 'B', level: 2, position: 'Adelante' },
  { id: 'EC-05', productId: 'prod-pan-queso', expiryDate: '2027-01-10', boxes: 2, shelf: 'B', level: 2, position: 'Atrás' },
  { id: 'BR-01', productId: 'prod-pepitos-choc', expiryDate: '2027-02-01', boxes: 1, shelf: 'C', level: 2, position: 'Adelante' },
  { id: 'VD-01', productId: 'prod-tarta-manzana', expiryDate: '2027-01-20', boxes: 2, shelf: 'B', level: 3, position: 'Adelante' },
  { id: 'RR-01', productId: 'prod-nap-choc', expiryDate: '2027-01-18', boxes: 1, shelf: 'C', level: 1, position: 'Adelante' },
  { id: 'RR-02', productId: 'prod-croissant-gde', expiryDate: '2027-01-12', boxes: 1, shelf: 'C', level: 1, position: 'Atrás' },
  { id: 'MP-01', productId: 'prod-barras-pan', expiryDate: '2026-12-18', boxes: 2, shelf: 'B', level: 1, position: 'Adelante' },
  { id: 'MC-03', productId: 'prod-cafe-maq', expiryDate: '2027-06-01', boxes: 1, shelf: 'C', level: 3, position: 'Adelante' },
  { id: 'MC-04', productId: 'prod-leche-soja', expiryDate: '2027-03-10', boxes: 1, shelf: 'B', level: 2, position: 'Adelante' },
  { id: 'MC-05', productId: 'prod-leche-sinlac', expiryDate: '2027-03-15', boxes: 1, shelf: 'B', level: 2, position: 'Atrás' },
  { id: 'AM-01', productId: 'prod-te-matcha', expiryDate: '2027-09-01', boxes: 1, shelf: 'C', level: 3, position: 'Atrás' },
  { id: 'PL-01', productId: 'prod-pulpa-pina', expiryDate: '2027-04-01', boxes: 2, shelf: 'A', level: 3, position: 'Adelante' },
  { id: 'PL-02', productId: 'prod-pulpa-guanabana', expiryDate: '2027-04-01', boxes: 2, shelf: 'A', level: 3, position: 'Atrás' },
  { id: 'BB-01', productId: 'prod-mahou-tercio', expiryDate: '2027-07-01', boxes: 3, shelf: 'C', level: 1, position: 'Atrás' },
]

const INITIAL_LOGS = [
  {
    id: 'log-1',
    timestamp: '09/12/2026 08:30',
    user: 'Sofía (Empleada)',
    type: 'ENTRADA',
    productName: 'Leche Entera (MOCAY)',
    details: '+2 cajas • Vence 15/02/2027 • Estante B - Nivel 2',
  },
  {
    id: 'log-2',
    timestamp: '09/12/2026 09:15',
    user: 'Carlos (Admin)',
    type: 'ENTRADA',
    productName: 'Inventario Control Cafetería',
    details: 'Importados productos y fechas de vencimiento (ECUAPAN, CIFUENTES, DIA, MOCAY, PASCOMA, BEBIDAS)',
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

function daysUntilExpiry(isoDate) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const [y, m, d] = isoDate.split('-').map(Number)
  const exp = new Date(y, m - 1, d)
  return Math.round((exp - today) / (1000 * 60 * 60 * 24))
}

function getBatchStatus(isoDate) {
  const days = daysUntilExpiry(isoDate)
  if (days <= 5) return 'critico'
  if (days <= 15) return 'proximo'
  return 'optimo'
}

function validateFefoExit(batches, productId, scannedExpiryISO) {
  const active = batches
    .filter((b) => b.productId === productId && b.boxes > 0)
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))

  if (active.length === 0) return { authorized: false, reason: 'no_stock' }

  const earliestBatch = active[0]
  const exactMatch = active.find((b) => b.expiryDate === scannedExpiryISO)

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

function exportInventoryCSV(products, batches) {
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]))
  const header = ['Empresa', 'Producto', 'Codigo_Barras', 'Lote_ID', 'Cajas', 'Presentacion', 'Fecha_Vencimiento', 'Estado_Semaforo', 'Estante', 'Nivel', 'Posicion']
  const rows = batches
    .filter((b) => b.boxes > 0)
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
    .map((b) => {
      const p = productMap[b.productId]
      const status = getBatchStatus(b.expiryDate)
      const statusLabel = status === 'critico' ? 'Crítico/Vencido' : status === 'proximo' ? 'Próximo a vencer' : 'Óptimo'
      return [p?.supplier || '', p?.name || b.productId, p?.barcode || '', b.id, b.boxes, p?.unitLabel || '', formatDateES(b.expiryDate), statusLabel, b.shelf, b.level, b.position || 'Adelante']
    })

  const csvContent =
    '\uFEFF' +
    [header, ...rows]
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

function EmployeeHome({ userName, onLogout, onOpenScanner, onOpenModify }) {
  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between px-page-margin py-gutter-lg">
      <header className="flex items-start justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container">
            <span className="w-2 h-2 rounded-full bg-emerald-signal" aria-hidden="true" />
            <span className="font-label text-label-sm">Modo Empleado</span>
          </div>
          <h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">
            Hola, ${userName}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            La Alegría • Bodega 2×2m
          </p>
        </div>

        <button
          type="button"
          onClick=${onLogout}
          aria-label="Cerrar sesión o cambiar usuario"
          className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface transition-colors hover:bg-light-surface-container-low active:scale-[0.97]"
        >
          <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant" aria-hidden="true">
            logout
          </span>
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
          className="w-full min-h-[112px] text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md text-light-on-surface transition-transform active:scale-[0.98]"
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
  const productBatches = batches
    .filter((b) => b.productId === selectedProductId)
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))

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
        <button
          type="button"
          onClick=${onBack}
          aria-label="Volver a inicio"
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
        </button>
        <span className="px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
          Modificar Unidades
        </span>
      </header>

      <main className="flex-1 flex flex-col gap-gutter-md">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="mod-prod" className="font-label text-label-sm text-light-on-surface-variant">Producto</label>
            <select
              id="mod-prod"
              value=${selectedProductId}
              onChange=${(e) => handleProductChange(e.target.value)}
              className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant font-headline text-body-lg text-light-on-surface py-gutter-sm px-gutter-md"
            >
              ${products.map((p) => html`<option key=${p.id} value=${p.id}>${p.supplier} • ${p.name}</option>`)}
            </select>
          </div>

          ${selectedProduct?.lastActivity && html`
            <div className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low font-body text-body-md text-light-on-surface-variant">
              Último mov.: <strong>${selectedProduct.lastActivity.user}</strong> (${selectedProduct.lastActivity.action} ${selectedProduct.lastActivity.detail}) • ${selectedProduct.lastActivity.timestamp}
            </div>
          `}

          ${productBatches.length === 0
      ? html`<p className="font-body text-body-md text-light-error">Este producto no tiene lotes registrados. Usa "Recibir Mercancía" para agregar un lote.</p>`
      : html`
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="mod-batch" className="font-label text-label-sm text-light-on-surface-variant">Lote y ubicación</label>
                  <select
                    id="mod-batch"
                    value=${activeBatch?.id || ''}
                    onChange=${(e) => handleBatchChange(e.target.value)}
                    className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-body-md text-light-on-surface py-gutter-sm px-gutter-md"
                  >
                    ${productBatches.map((b) => html`
                      <option key=${b.id} value=${b.id}>
                        ${b.id} • Vence ${formatDateES(b.expiryDate)} • ${formatLocation(b)} (Actual: ${b.boxes})
                      </option>
                    `)}
                  </select>
                </div>

                <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                  <div>
                    <span className="font-label text-label-lg text-light-on-surface block">Nueva cantidad</span>
                    <span className="font-body text-body-md text-light-on-surface-variant">${selectedProduct?.unitLabel}</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xs">
                    <button
                      type="button"
                      onClick=${() => setUnits((u) => Math.max(0, u - 1))}
                      aria-label="Disminuir unidades"
                      className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]"
                    >
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">remove</span>
                    </button>
                    <input
                      type="number"
                      min="0"
                      value=${units}
                      onChange=${(e) => setUnits(Math.max(0, Number(e.target.value) || 0))}
                      className="w-16 text-center bg-transparent border-0 font-mono text-mono-lg text-light-on-surface tabular-nums focus:ring-0"
                    />
                    <button
                      type="button"
                      onClick=${() => setUnits((u) => u + 1)}
                      aria-label="Aumentar unidades"
                      className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]"
                    >
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">add</span>
                    </button>
                  </div>
                </div>
              `}
        </div>
      </main>

      <footer>
        <button
          type="button"
          disabled=${!activeBatch}
          onClick=${() => activeBatch && onSaveUnits(selectedProduct.id, activeBatch.id, units)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[56px] px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg disabled:opacity-50"
        >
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
            ¡Alto! Hay otra opción que vence antes
          </h1>
          <p className="font-body text-body-lg text-light-on-error-container text-pretty">
            Escaneaste un lote con vencimiento${' '}
            <span className="font-mono font-bold tabular-nums">${formatDateES(scannedExpiryISO)}</span>, pero existe stock más antiguo en bodega.
          </p>
        </div>

        <article className="w-full bg-light-surface-container-lowest border-2 border-coral-signal rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <span className="font-label text-label-sm text-light-error">LOTE PRIORITARIO (${product.supplier})</span>
            <span role="status" className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label shrink-0">
              <span className="font-label text-label-sm">Quedan ${earliestBatch.boxes}</span>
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
        <button
          type="button"
          onClick=${() => onSelectCorrectBatch(earliestBatch)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[60px] px-gutter-lg py-gutter-md rounded-md bg-light-error text-light-on-error font-headline text-label-lg transition-colors active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">qr_code_scanner</span>
          <span>Entendido, usar lote prioritario</span>
        </button>
        <button
          type="button"
          onClick=${onBackToScanner}
          className="w-full inline-flex items-center justify-center min-h-[44px] rounded-md text-light-on-error-container font-label text-label-sm hover:underline"
        >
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
        <button
          type="button"
          onClick=${onBackToScanner}
          aria-label="Volver al escáner"
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface"
        >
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
            Lote correcto — Prioridad FEFO
          </h1>
          <p className="font-body text-body-lg text-light-on-optimal-container">
            ${product.supplier} • ${product.name} (${batch.id})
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
              <span id="stp-auth-label" className="font-label text-label-lg text-light-on-surface block">Cantidad a retirar</span>
              <span className="font-body text-body-md text-light-on-surface-variant">Disponibles: ${batch.boxes}</span>
            </div>

            <div role="group" aria-labelledby="stp-auth-label" className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xs">
              <button
                type="button"
                onClick=${() => setBoxes((b) => Math.max(1, b - 1))}
                aria-label="Disminuir cantidad"
                className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]"
              >
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">remove</span>
              </button>
              <span className="w-12 text-center font-mono text-mono-lg text-light-on-surface tabular-nums">${boxes}</span>
              <button
                type="button"
                onClick=${() => setBoxes((b) => Math.min(maxBoxes, b + 1))}
                aria-label="Aumentar cantidad"
                className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]"
              >
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">add</span>
              </button>
            </div>
          </div>
        </article>
      </main>

      <footer>
        <button
          type="button"
          onClick=${() => onConfirmExit(batch.id, boxes)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[60px] px-gutter-lg py-gutter-md rounded-md bg-light-optimal text-light-on-optimal font-headline text-label-lg transition-colors active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">check_circle</span>
          <span>Confirmar Salida</span>
        </button>
      </footer>
    </div>
  `
}

function DualScanner({ mode, products, batches, onBack, onValidateExit, onRegisterEntry }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const [cameraState, setCameraState] = useState('initializing')
  const [cameraError, setCameraError] = useState('')
  const [videoDevices, setVideoDevices] = useState([])
  const [deviceIdx, setDeviceIdx] = useState(0)
  const [torchOn, setTorchOn] = useState(false)
  const [torchMode, setTorchMode] = useState('') // 'hardware' | 'screen' | ''
  const [capturedPhoto, setCapturedPhoto] = useState(null)
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '')
  const [ocrDateText, setOcrDateText] = useState('29/05/2026')
  const [boxes, setBoxes] = useState(1)
  const [shelf, setShelf] = useState('B')
  const [level, setLevel] = useState(2)
  const [position, setPosition] = useState('Adelante')
  const [dateError, setDateError] = useState('')
  const [detectedBanner, setDetectedBanner] = useState('Código de barras + OCR listo')

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0]

  const attachStream = (stream) => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.playsInline = true
    v.setAttribute('playsinline', 'true')
    v.setAttribute('webkit-playsinline', 'true')
    v.setAttribute('muted', 'true')
    if (v.srcObject !== stream) {
      v.srcObject = stream
    }
    const tryPlay = () => {
      v.play().catch((err) => {
        setCameraError(err?.message || 'Toca "Activar cámara" para iniciar video')
      })
    }
    if (v.readyState >= 2) {
      tryPlay()
    } else {
      v.onloadedmetadata = tryPlay
    }
  }

  const startCamera = async (explicitDeviceId = null) => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState('unavailable')
      setCameraError('Abre este enlace en Safari o Chrome (no dentro de WhatsApp/Instagram)')
      return
    }
    setCameraState('initializing')
    setCameraError('')
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
      }
      let stream
      if (explicitDeviceId) {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: { exact: explicitDeviceId } },
          audio: false,
        })
      } else {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: 'environment' } },
            audio: false,
          })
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
          const cams = all.filter((d) => d.kind === 'videoinput')
          setVideoDevices(cams)
        } catch { }
      }
    } catch (err) {
      setCameraState('denied')
      setCameraError(err?.name === 'NotAllowedError' ? 'Permiso denegado en el navegador' : (err?.message || 'No se pudo abrir la cámara'))
    }
  }

  const switchCamera = () => {
    if (videoDevices.length < 2) {
      startCamera()
      return
    }
    const nextIdx = (deviceIdx + 1) % videoDevices.length
    setDeviceIdx(nextIdx)
    startCamera(videoDevices[nextIdx].deviceId)
  }

  useEffect(() => {
    let barcodeInterval = null
    startCamera()

    if ('BarcodeDetector' in window) {
      try {
        const detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'code_128', 'qr_code'] })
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
          } catch { }
        }, 900)
      } catch { }
    }

    return () => {
      if (barcodeInterval) clearInterval(barcodeInterval)
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop())
    }
  }, [])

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

  const capturePhoto = () => {
    const v = videoRef.current
    if (!v || v.readyState < 2) return
    const targetW = 360
    const ratio = v.videoHeight ? v.videoHeight / v.videoWidth : 0.75
    const canvas = document.createElement('canvas')
    canvas.width = targetW
    canvas.height = Math.round(targetW * ratio)
    const ctx = canvas.getContext('2d')
    ctx.drawImage(v, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.72)
    setCapturedPhoto(dataUrl)
    setDetectedBanner('Foto capturada — elige fecha y guarda el lote')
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
      onRegisterEntry({ productId: selectedProduct.id, expiryDate: iso, boxes, shelf, level: Number(level), position, photoDataUrl: capturedPhoto })
    }
  }

  const productBatches = batches
    .filter((b) => b.productId === selectedProduct?.id && b.boxes > 0)
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))

  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-inverse-surface flex flex-col justify-between relative">
      <section className=${`relative w-full h-[380px] shrink-0 overflow-hidden flex flex-col justify-between p-page-margin ${torchOn && torchMode === 'screen' ? 'ring-8 ring-inset ring-white bg-white/15' : ''}`}>
        <video
          ref=${videoRef}
          autoPlay
          playsInline
          muted
          onCanPlay=${() => videoRef.current?.play().catch(() => {})}
          style=${{ width: '100%', height: '100%', objectFit: 'cover' }}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        ${cameraState !== 'active' && html`<div className="absolute inset-0 z-[1] bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 pointer-events-none" />`}
        <div className=${`absolute inset-0 z-[2] pointer-events-none ${torchOn && torchMode === 'screen' ? 'bg-white/25' : 'bg-light-inverse-surface/20'}`} aria-hidden="true" />

        <header className="relative z-10 flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick=${onBack}
            aria-label="Volver a inicio"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
          </button>

          <div className="px-gutter-md py-gutter-xs rounded-full bg-light-inverse-surface/85 border border-light-outline-variant/40 text-light-inverse-on-surface">
            <span className="font-label text-label-sm">
              Escáner Dual • ${mode === 'salida' ? 'Salida FEFO' : 'Entrada Bodega'}
            </span>
          </div>

          <button
            type="button"
            onClick=${toggleTorch}
            aria-label="Activar linterna"
            className=${`inline-flex items-center justify-center w-12 h-12 rounded-full border ${torchOn
      ? 'bg-amber-signal text-light-on-warning-container border-amber-signal'
      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
    }`}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">flashlight_on</span>
          </button>
        </header>

        <div className="relative z-10 flex flex-col items-center justify-center gap-gutter-sm my-auto py-gutter-sm">
          <div className="w-full max-w-[290px] h-28 rounded-md border-2 border-emerald-signal bg-light-inverse-surface/25 relative flex flex-col items-center justify-center p-gutter-sm">
            <span className="material-symbols-outlined text-[30px] text-emerald-signal mb-gutter-xs" aria-hidden="true">barcode_scanner</span>
            <span className="px-gutter-sm py-gutter-xs rounded bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-label-sm text-center">
              ${detectedBanner}
            </span>
          </div>

          <div className="w-full max-w-[260px] rounded bg-light-inverse-surface/85 border-2 border-amber-signal px-gutter-md py-gutter-xs flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-[18px] text-amber-signal" aria-hidden="true">document_scanner</span>
              <span className="font-label text-label-sm text-light-inverse-on-surface">OCR Fecha</span>
            </div>
            <span className="font-mono text-mono-md text-amber-signal tabular-nums">${ocrDateText || 'DD/MM/AAAA'}</span>
          </div>

          ${cameraState === 'active' && html`
            <div className="flex items-center gap-gutter-sm flex-wrap justify-center">
              <button
                type="button"
                onClick=${capturePhoto}
                className="px-gutter-md py-gutter-xs rounded-full bg-emerald-signal text-light-on-optimal-container font-headline text-label-sm inline-flex items-center gap-gutter-xs shadow active:scale-[0.96]"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">photo_camera</span>
                <span>${capturedPhoto ? 'Tomar otra foto' : 'Tomar captura del lote'}</span>
              </button>

              ${videoDevices.length > 1 && html`
                <button
                  type="button"
                  onClick=${switchCamera}
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-inverse-surface/85 text-light-inverse-on-surface border border-light-outline-variant/50 font-label text-label-sm inline-flex items-center gap-gutter-xs"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">cameraswitch</span>
                  <span>Cambiar (${deviceIdx + 1}/${videoDevices.length})</span>
                </button>
              `}
            </div>
          `}

          ${capturedPhoto && html`
            <div className="flex items-center gap-gutter-sm bg-light-inverse-surface/90 border border-emerald-signal rounded-md p-1.5">
              <img src=${capturedPhoto} alt="Captura del lote" className="w-12 h-12 rounded object-cover" />
              <span className="font-label text-label-sm text-emerald-signal pr-2">Captura guardada</span>
            </div>
          `}

          ${torchOn && html`
            <span className="px-gutter-sm py-0.5 rounded-full bg-amber-signal text-light-on-warning-container font-label text-label-sm">
              ${torchMode === 'hardware' ? 'Linterna LED encendida' : 'Luz de pantalla encendida'}
            </span>
          `}

          ${cameraState !== 'active' && html`
            <div className="flex flex-col items-center gap-gutter-xs">
              <button
                type="button"
                onClick=${() => startCamera()}
                className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow"
              >
                ${cameraState === 'initializing' ? 'Iniciando cámara...' : 'Reintentar cámara'}
              </button>
              ${cameraError && html`
                <span className="px-gutter-sm py-0.5 rounded bg-light-inverse-surface/90 text-amber-signal font-label text-label-sm text-center max-w-[280px]">
                  ${cameraError}
                </span>
              `}
              <label className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm cursor-pointer shadow">
                <span>Abrir cámara nativa</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange=${(e) => {
        if (e.target.files?.[0]) {
          setDetectedBanner('Foto capturada — verifica fecha OCR abajo')
        }
      }}
                />
              </label>
            </div>
          `}
        </div>
      </section>

      <main className="relative z-20 w-full bg-light-surface-container-lowest rounded-t-xl border-t border-light-outline-variant px-page-margin pt-gutter-sm pb-gutter-lg flex flex-col gap-gutter-md">
        <div className="w-10 h-1.5 rounded-full bg-light-surface-container-high mx-auto" aria-hidden="true" />

        ${mode === 'salida' && html`
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">Pruebas rápidas FEFO (datos del Excel):</span>
            <div className="flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs">
              <button
                type="button"
                onClick=${() => applyPreset('prod-leche-entera', '15/02/2027', 'Leche MOCAY lote nuevo (Bloqueo)')}
                className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container border border-coral-signal font-label text-label-sm"
              >
                Leche 15/02/2027 (Alerta)
              </button>
              <button
                type="button"
                onClick=${() => applyPreset('prod-queso', '29/05/2026', 'Queso Cifuentes lote nuevo (Bloqueo)')}
                className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container border border-amber-signal font-label text-label-sm"
              >
                Queso 29/05/2026 (Alerta)
              </button>
              <button
                type="button"
                onClick=${() => applyPreset('prod-queso', '01/05/2026', 'Queso Cifuentes prioritario (OK)')}
                className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-optimal-container text-light-on-optimal-container border border-emerald-signal font-label text-label-sm"
              >
                Queso 01/05/2026 (OK)
              </button>
            </div>
          </div>
        `}

        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between">
            <label htmlFor="scanner-product" className="font-label text-label-sm text-light-primary">Producto detectado</label>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-light-optimal-container text-light-on-optimal-container font-label text-label-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-signal" aria-hidden="true" />
              OCR OK
            </span>
          </div>
          <select
            id="scanner-product"
            value=${selectedProductId}
            onChange=${(e) => {
      const id = e.target.value
      setSelectedProductId(id)
      const first = batches.filter((b) => b.productId === id && b.boxes > 0).sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))[0]
      if (first && mode === 'salida') setOcrDateText(formatDateES(first.expiryDate))
    }}
            className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant font-headline text-title-lg text-light-on-surface py-gutter-sm px-gutter-md"
          >
            ${products.map((p) => html`
              <option key=${p.id} value=${p.id}>
                ${p.supplier} • ${p.name}
              </option>
            `)}
          </select>
          ${productBatches[0]
      ? html`<p className="font-body text-body-md text-light-on-surface-variant">
                Lote prioritario: ${formatDateES(productBatches[0].expiryDate)} • Estante ${productBatches[0].shelf} - Nivel ${productBatches[0].level}
              </p>`
      : html`<p className="font-body text-body-md text-light-error">
                Sin stock en bodega (${selectedProduct?.stockNote})
              </p>`}
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="ocr-fecha" className="font-label text-label-sm text-light-on-surface-variant">Fecha de vencimiento (elige o escribe DD/MM/AAAA)</label>
          <div className="flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm">
            <span className="material-symbols-outlined text-[22px] text-light-on-surface-variant" aria-hidden="true">calendar_today</span>
            <input
              id="ocr-fecha"
              type="text"
              value=${ocrDateText}
              onChange=${(e) => setOcrDateText(e.target.value)}
              placeholder="DD/MM/AAAA"
              className="w-full bg-transparent border-0 p-0 font-mono text-mono-lg text-light-on-surface tabular-nums focus:ring-0"
            />
            <label className="relative inline-flex items-center justify-center px-gutter-sm py-1 rounded bg-light-primary-container text-light-on-primary-container font-label text-label-sm cursor-pointer shrink-0">
              <span>Calendario</span>
              <input
                type="date"
                aria-label="Elegir fecha de vencimiento en calendario"
                value=${parseDateESToISO(ocrDateText) || ''}
                onChange=${(e) => {
        if (e.target.value) {
          setOcrDateText(formatDateES(e.target.value))
          setDateError('')
        }
      }}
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
            <span id="stp-scanner-label" className="font-label text-label-lg text-light-on-surface block">
              ${mode === 'salida' ? 'Cantidad a retirar' : 'Cantidad recibida'}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">Toca - o +</span>
          </div>

          <div role="group" aria-labelledby="stp-scanner-label" className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xs">
            <button type="button" onClick=${() => setBoxes((b) => Math.max(1, b - 1))} aria-label="Disminuir cantidad" className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">remove</span>
            </button>
            <span className="w-12 text-center font-mono text-mono-lg text-light-on-surface tabular-nums">${boxes}</span>
            <button type="button" onClick=${() => setBoxes((b) => Math.min(50, b + 1))} aria-label="Aumentar cantidad" className="inline-flex items-center justify-center w-14 h-14 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface active:scale-[0.96]">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">add</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick=${handleSubmit}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[56px] px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg transition-colors active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            ${mode === 'salida' ? 'fact_check' : 'inventory'}
          </span>
          <span>${mode === 'salida' ? 'Validar Lote FEFO' : 'Registrar Entrada en Bodega'}</span>
        </button>
      </main>
    </div>
  `
}

function AdminDashboard({ products, batches, logs, activeUser, onSwitchToEmployee, onLogout, onOpenScanner, onAddProduct, onResetDemo }) {
  const [tab, setTab] = useState('dashboard')
  const [filter, setFilter] = useState('todos')
  const [newProdSupplier, setNewProdSupplier] = useState('MOCAY')
  const [newProdName, setNewProdName] = useState('')
  const [newProdBarcode, setNewProdBarcode] = useState('')
  const [newProdUnit, setNewProdUnit] = useState('Cajas')
  const [newProdMin, setNewProdMin] = useState(2)

  const activeBatches = batches.filter((b) => b.boxes > 0)
  const totalBoxes = activeBatches.reduce((sum, b) => sum + b.boxes, 0)
  const shortageProducts = products.filter((p) => {
    const sum = activeBatches.filter((b) => b.productId === p.id).reduce((s, b) => s + b.boxes, 0)
    return p.shortage || sum === 0 || sum <= p.minStockBoxes
  })
  const expiringUnder5Days = activeBatches.filter((b) => daysUntilExpiry(b.expiryDate) <= 5).length

  const statusBadge = (status) => {
    if (status === 'critico') {
      return html`
        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container font-label shrink-0">
          <span className="w-2 h-2 rounded-full bg-coral-signal" aria-hidden="true" />
          <span className="font-label text-label-sm">Crítico</span>
        </span>
      `
    }
    if (status === 'proximo') {
      return html`
        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label shrink-0">
          <span className="w-2 h-2 rounded-full bg-amber-signal" aria-hidden="true" />
          <span className="font-label text-label-sm">Próximo</span>
        </span>
      `
    }
    return html`
      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-optimal-container text-light-on-optimal-container font-label shrink-0">
        <span className="w-2 h-2 rounded-full bg-emerald-signal" aria-hidden="true" />
        <span className="font-label text-label-sm">Óptimo</span>
      </span>
    `
  }

  const handleCreateProduct = (e) => {
    e.preventDefault()
    if (!newProdName.trim()) return
    onAddProduct({
      supplier: newProdSupplier.trim() || 'GENERAL',
      name: newProdName.trim(),
      barcode: newProdBarcode.trim() || String(8410001000000 + Math.floor(Math.random() * 999999)),
      unitLabel: newProdUnit.trim() || 'Cajas',
      minStockBoxes: Number(newProdMin) || 2,
      stockNote: 'nuevo',
      shortage: false,
    })
    setNewProdName('')
    setNewProdBarcode('')
  }

  return html`
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-light-background flex flex-col justify-between pb-24">
      <div className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-md">
        <header className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <span className="font-label text-label-sm text-light-primary">Modo Administrador • ${activeUser}</span>
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                ${tab === 'dashboard' ? 'Auditoría Sanitaria' : tab === 'ubicaciones' ? 'Bodega 2×2m y Catálogo' : 'Usuarios y Logs FEFO'}
              </h1>
            </div>
            <button
              type="button"
              onClick=${onSwitchToEmployee}
              aria-label="Cambiar a modo empleado"
              className="no-print inline-flex items-center gap-gutter-xs min-h-[40px] px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">switch_account</span>
              <span className="font-label text-label-sm">Empleado</span>
            </button>
          </div>

          ${tab === 'dashboard' && html`
            <div className="no-print grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick=${() => exportInventoryCSV(products, batches)}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-headline text-label-sm active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span>
                <span>Exportar CSV</span>
              </button>
              <button
                type="button"
                onClick=${() => window.print()}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-headline text-label-sm active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">print</span>
                <span>Imprimir PDF</span>
              </button>
            </div>
          `}
        </header>

        ${tab === 'dashboard' && html`
          <nav aria-label="Filtros por estado de semáforo" className="no-print flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs">
            ${[
        { key: 'todos', label: 'Todos', dot: null },
        { key: 'faltantes', label: 'Faltantes / Pedir', dot: 'bg-amber-signal' },
        { key: 'critico', label: 'Crítico / Vencido', dot: 'bg-coral-signal' },
        { key: 'proximo', label: 'Próximo', dot: 'bg-amber-signal' },
        { key: 'optimo', label: 'Óptimo', dot: 'bg-emerald-signal' },
      ].map((item) => {
        const active = filter === item.key
        return html`
                <button
                  key=${item.key}
                  type="button"
                  onClick=${() => setFilter(item.key)}
                  className=${`shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-sm ${active ? 'bg-light-inverse-surface text-light-inverse-on-surface' : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface'
          }`}
                >
                  ${item.dot && html`<span className=${`w-2.5 h-2.5 rounded-full ${item.dot}`} aria-hidden="true" />`}
                  <span>${item.label}</span>
                </button>
              `
      })}
          </nav>

          <section aria-label="Resumen rápido" className="grid grid-cols-3 gap-gutter-sm items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">En bodega</span>
              <p className="font-mono text-mono-lg text-light-on-surface tabular-nums">${totalBoxes}</p>
            </article>
            <article className="h-full bg-light-warning-container border border-amber-signal rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-warning-container">Faltantes</span>
              <p className="font-mono text-mono-lg text-light-on-warning-container tabular-nums">${shortageProducts.length}</p>
            </article>
            <article className="h-full bg-light-error-container border border-coral-signal rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-error-container">Vencen ≤ 5d</span>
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
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label text-label-sm shrink-0">
                      Pedir
                    </span>
                  </article>
                `)
        : products.map((product) => {
          const prodBatches = activeBatches
            .filter((b) => b.productId === product.id)
            .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
            .filter((b) => filter === 'todos' || getBatchStatus(b.expiryDate) === filter)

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
                              ${batch.photoDataUrl && html`
                                <img src=${batch.photoDataUrl} alt=${`Foto lote ${batch.id}`} className="w-12 h-12 rounded object-cover border border-light-outline-variant shrink-0" />
                              `}
                              <div className="flex flex-col gap-gutter-xs">
                              <div className="flex items-center gap-gutter-xs flex-wrap">
                                <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low font-label text-label-sm text-light-on-surface">
                                  ${formatLocation(batch)}
                                </span>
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
            <section className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Distribución física de la bodega 2×2m por Estante (A, B, C) y Nivel (1, 2, 3).
              </p>
              ${SHELVES.map((shelf) => html`
                <div key=${shelf} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-light-primary">Estante ${shelf}</h2>
                  <div className="flex flex-col gap-gutter-xs">
                    ${LEVELS.map((level) => {
          const cellBatches = activeBatches.filter((b) => b.shelf === shelf && b.level === level)
          return html`
                        <div key=${level} className="bg-light-surface-container-low rounded p-gutter-sm flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-sm text-light-on-surface-variant">Nivel ${level}</span>
                          ${cellBatches.length === 0
              ? html`<span className="font-body text-body-md text-light-outline">Espacio libre</span>`
              : cellBatches.map((b) => {
                const p = products.find((pr) => pr.id === b.productId)
                return html`
                                  <div key=${b.id} className="flex items-center justify-between gap-gutter-xs text-body-md">
                                    <span className="font-medium text-light-on-surface">${p?.name} (${b.boxes})</span>
                                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">${formatDateES(b.expiryDate)}</span>
                                  </div>
                                `
              })}
                        </div>
                      `
        })}
                  </div>
                </div>
              `)}
            </section>

            <form onSubmit=${handleCreateProduct} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">Nuevo producto al catálogo</h2>
              <input type="text" placeholder="Empresa (ej. MOCAY, ECUAPAN, DIA)" value=${newProdSupplier} onChange=${(e) => setNewProdSupplier(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" required />
              <input type="text" placeholder="Nombre del producto" value=${newProdName} onChange=${(e) => setNewProdName(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" required />
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input type="text" placeholder="Código barras (opcional)" value=${newProdBarcode} onChange=${(e) => setNewProdBarcode(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" />
                <input type="number" min="1" placeholder="Stock mín." value=${newProdMin} onChange=${(e) => setNewProdMin(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" />
              </div>
              <input type="text" placeholder="Unidad (ej. Cajas, Paquetes)" value=${newProdUnit} onChange=${(e) => setNewProdUnit(e.target.value)} className="rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md px-gutter-md py-gutter-sm" />
              <button type="submit" className="w-full min-h-[48px] rounded-md bg-light-primary text-light-on-primary font-headline text-label-lg">Agregar Producto</button>
            </form>
          </main>
        `}

        ${tab === 'logs' && html`
          <main className="flex flex-col gap-gutter-md">
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">Sesión activa</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">Conectada como: <strong>${activeUser}</strong></p>
              <button type="button" onClick=${onLogout} className="min-h-[44px] rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm">
                Cerrar sesión / Cambiar usuario
              </button>
              <button type="button" onClick=${onResetDemo} className="mt-gutter-xs min-h-[40px] rounded-md border border-coral-signal text-light-error font-label text-label-sm">
                Restablecer inventario del Excel
              </button>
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

      <nav aria-label="Navegación de Administrador" className="no-print fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-sm py-gutter-sm grid grid-cols-4 gap-gutter-xs">
        <button type="button" onClick=${() => setTab('dashboard')} className=${`min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded ${tab === 'dashboard' ? 'text-light-primary' : 'text-light-on-surface-variant'}`}>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">dashboard</span>
          <span className="font-label text-label-sm text-center">Dashboard</span>
        </button>
        <button type="button" onClick=${() => setTab('ubicaciones')} className=${`min-w-0 flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded ${tab === 'ubicaciones' ? 'text-light-primary' : 'text-light-on-surface-variant'}`}>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">shelves</span>
          <span className="font-label text-label-sm text-center">Ubicaciones</span>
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

const STORAGE_KEY = 'la_alegria_fefo_v2'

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

function nowStamp() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

const SESSION_KEY = 'la_alegria_session_v1'

function loadSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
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
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(user))
    } catch { }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setScreen('home')
    try {
      sessionStorage.removeItem(SESSION_KEY)
    } catch { }
  }

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch { }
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
        p.id === product.id
          ? { ...p, lastActivity: { user: activeUser, action: 'Sacó', detail: `-${boxesRemoved}`, timestamp: stamp } }
          : p
      ),
      batches: prev.batches.map((b) => (b.id === batchId ? { ...b, boxes: Math.max(0, b.boxes - boxesRemoved) } : b)),
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: stamp,
          user: activeUser,
          type: 'SALIDA',
          productName: `${product.name} (${product.supplier})`,
          details: `-${boxesRemoved} • Lote ${targetBatch.id} (${formatDateES(targetBatch.expiryDate)}) • ${formatLocation(targetBatch)}`,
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

    const newBatch = {
      id: `L-${String(Date.now()).slice(-4)}`,
      productId,
      expiryDate,
      boxes,
      shelf,
      level,
      position,
      photoDataUrl: photoDataUrl || null,
    }

    setStore((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId
          ? { ...p, shortage: false, lastActivity: { user: activeUser, action: 'Agregó', detail: `+${boxes}`, timestamp: stamp } }
          : p
      ),
      batches: [...prev.batches, newBatch],
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: stamp,
          user: activeUser,
          type: 'ENTRADA',
          productName: `${product.name} (${product.supplier})`,
          details: `+${boxes} • Vence ${formatDateES(expiryDate)} • ${formatLocation(newBatch)}`,
        },
        ...prev.logs,
      ],
    }))
    showToast(`Entrada registrada: +${boxes} de ${product.name}`)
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
        p.id === productId
          ? { ...p, lastActivity: { user: activeUser, action: 'Modificó', detail: `${prevUnits} → ${newUnits}`, timestamp: stamp } }
          : p
      ),
      batches: prev.batches.map((b) => (b.id === batchId ? { ...b, boxes: newUnits } : b)),
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: stamp,
          user: activeUser,
          type: 'MODIFICACION',
          productName: `${product.name} (${product.supplier})`,
          details: `Ajuste de unidades: ${prevUnits} → ${newUnits} • Lote ${targetBatch.id} (${formatLocation(targetBatch)})`,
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
  }

  const handleResetDemo = () => {
    setStore({ products: INITIAL_PRODUCTS, batches: INITIAL_BATCHES, logs: INITIAL_LOGS })
    showToast('Inventario del Excel restablecido')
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

      ${screen === 'modify' && html`
        <${ModifyUnitsView}
          products=${store.products}
          batches=${store.batches}
          onBack=${() => setScreen('home')}
          onSaveUnits=${handleModifyUnits}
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
          products=${store.products}
          batches=${store.batches}
          logs=${store.logs}
          activeUser=${activeUser}
          onSwitchToEmployee=${() => setViewMode('employee')}
          onLogout=${handleLogout}
          onOpenScanner=${handleOpenScanner}
          onAddProduct=${handleAddProduct}
          onResetDemo=${handleResetDemo}
        />
      `}
    </div>
  `
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`)
