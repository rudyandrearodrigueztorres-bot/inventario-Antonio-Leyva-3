/**
 * Convierte YYYY-MM-DD a DD/MM/AAAA.
 */
export function formatDateES(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || ''
  const [y, m, d] = isoDate.split('-')
  return `${d}/${m}/${y}`
}

/**
 * Convierte DD/MM/AAAA a YYYY-MM-DD, o null si no es válida.
 */
export function parseDateESToISO(ddmmyyyy) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((ddmmyyyy || '').trim())
  if (!match) return null
  const [, d, m, y] = match
  const day = Number(d)
  const month = Number(m)
  const year = Number(y)
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  const dt = new Date(year, month - 1, day)
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) {
    return null
  }
  return `${y}-${m}-${d}`
}

export function daysUntilExpiry(isoDate) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const [y, m, d] = isoDate.split('-').map(Number)
  const exp = new Date(y, m - 1, d)
  return Math.round((exp - today) / (1000 * 60 * 60 * 24))
}

/**
 * Semáforo sanitario:
 * - critico: <= 5 días o vencido
 * - proximo: 6 a 15 días
 * - optimo: > 15 días
 */
export function getBatchStatus(isoDate) {
  const days = daysUntilExpiry(isoDate)
  if (days <= 5) return 'critico'
  if (days <= 15) return 'proximo'
  return 'optimo'
}

/**
 * Valida la regla FEFO al intentar sacar mercancía de bodega.
 * Retorna { authorized: true, targetBatch } o { authorized: false, earliestBatch, reason }.
 */
export function validateFefoExit(batches, productId, scannedExpiryISO) {
  if (!productId) return { authorized: false, reason: 'no_stock' }

  const productBatches = batches.filter(
    (b) =>
      b.productId === productId &&
      Number(b.boxes) > 0 &&
      b.status !== 'agotado' &&
      /^\d{4}-\d{2}-\d{2}$/.test(b.expiryDate || '')
  )

  if (productBatches.length === 0) {
    return { authorized: false, reason: 'no_stock' }
  }

  const sortedBatches = [...productBatches].sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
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

export function formatLocation(batch) {
  return `Estante ${batch.shelf} - Nivel ${batch.level}${batch.position ? ` (${batch.position})` : ''}`
}

export function exportInventoryCSV(products, batches) {
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]))
  const header = [
    'Producto',
    'Codigo_Barras',
    'Lote_ID',
    'Cajas',
    'Presentacion',
    'Fecha_Vencimiento',
    'Estado_Semaforo',
    'Estante',
    'Nivel',
    'Posicion',
  ]

  const rows = batches
    .filter((b) => b.boxes > 0)
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
    .map((b) => {
      const p = productMap[b.productId]
      const status = getBatchStatus(b.expiryDate)
      const statusLabel =
        status === 'critico' ? 'Crítico' : status === 'proximo' ? 'Próximo a vencer' : 'Óptimo'
      return [
        p?.name || b.productId,
        p?.barcode || '',
        b.id,
        b.boxes,
        p?.unitLabel || '',
        formatDateES(b.expiryDate),
        statusLabel,
        b.shelf,
        b.level,
        b.position || 'Adelante',
      ]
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
  link.download = `reporte-sanitario-fefo-la-alegria.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
