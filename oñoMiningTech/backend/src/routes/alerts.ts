import { Router, Request, Response } from 'express'

const router = Router()

// GET /api/alerts/:zoneId — alertas activas de una zona
router.get('/:zoneId', async (req: Request, res: Response) => {
  const { zoneId } = req.params
  res.json({ zoneId, alerts: [] })
})

// PATCH /api/alerts/:id/acknowledge — empresa o mediador reconoce la alerta
router.patch('/:id/acknowledge', async (req: Request, res: Response) => {
  const { id } = req.params
  const { userId } = req.body
  res.json({ id, acknowledgedBy: userId, acknowledgedAt: new Date().toISOString() })
})

export default router
