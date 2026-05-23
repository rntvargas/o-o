import { Router, Request, Response } from 'express'
import { analyzeComplaint } from '../services/sentiment/analyze'
import { translate } from '../services/translation/translate'
import { io } from '../index'

const router = Router()

// POST /api/complaints — comunero envía una queja
router.post('/', async (req: Request, res: Response) => {
  const { text, language, zoneId, userId } = req.body

  // 1. Traducir al español si no está en español
  const textEs = language !== 'es' ? await translate(text, language, 'es') : text

  // 2. Analizar severidad con IA
  const analysis = await analyzeComplaint(textEs)

  // 3. Guardar en DB (simplificado para el MVP)
  const complaint = {
    id: crypto.randomUUID(),
    userId,
    zoneId,
    textOriginal: text,
    language,
    textEs,
    severity: analysis.severity,
    topics: analysis.topics,
    requiresImmediateAttention: analysis.requiresImmediateAttention,
    aiSummary: analysis.summary,
    status: 'OPEN',
    createdAt: new Date().toISOString(),
  }

  // 4. Si es HIGH o CRITICAL, emitir alerta en tiempo real
  if (analysis.severity === 'HIGH' || analysis.severity === 'CRITICAL') {
    io.to(`zone:${zoneId}`).emit('alert', {
      severity: analysis.severity,
      summary: analysis.summary,
      zoneId,
      timestamp: complaint.createdAt,
    })
  }

  res.status(201).json(complaint)
})

// GET /api/complaints/:zoneId — listar quejas de una zona
router.get('/:zoneId', async (req: Request, res: Response) => {
  const { zoneId } = req.params
  // Query a PostgreSQL aquí
  res.json({ zoneId, complaints: [] })
})

export default router
