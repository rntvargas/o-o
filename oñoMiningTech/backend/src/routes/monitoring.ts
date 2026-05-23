import { Router, Request, Response } from 'express'

const router = Router()

// GET /api/monitoring/:zoneId — lecturas ambientales de una zona
router.get('/:zoneId', async (req: Request, res: Response) => {
  const { zoneId } = req.params
  // Datos de sensores o reportes satelitales
  res.json({
    zoneId,
    readings: [
      { type: 'water_quality', value: 8.5, unit: 'mg/L', alert: false, source: 'sensor' },
      { type: 'mercury_level', value: 0.08, unit: 'mg/L', alert: true, source: 'community_report' },
    ],
  })
})

// POST /api/monitoring — comunero reporta lectura ambiental
router.post('/', async (req: Request, res: Response) => {
  const { zoneId, type, value, unit } = req.body
  const MERCURY_LIMIT = 0.001 // mg/L límite OMS
  const alert = type === 'mercury_level' && value > MERCURY_LIMIT
  res.status(201).json({
    id: crypto.randomUUID(),
    zoneId,
    type,
    value,
    unit,
    alert,
    source: 'community_report',
    recordedAt: new Date().toISOString(),
  })
})

export default router
