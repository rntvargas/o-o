import { Router, Request, Response } from 'express'

const router = Router()

// GET /api/agreements/:zoneId — acuerdos de una zona
router.get('/:zoneId', async (req: Request, res: Response) => {
  res.json({ zoneId: req.params.zoneId, agreements: [] })
})

// POST /api/agreements — crear nuevo acuerdo
router.post('/', async (req: Request, res: Response) => {
  const { title, description, zoneId, companyId, deadline } = req.body
  const agreement = {
    id: crypto.randomUUID(),
    title,
    description,
    zoneId,
    companyId,
    deadline,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  }
  res.status(201).json(agreement)
})

// PATCH /api/agreements/:id — actualizar estado del acuerdo
router.patch('/:id', async (req: Request, res: Response) => {
  const { status, evidenceUrl } = req.body
  res.json({ id: req.params.id, status, evidenceUrl, updatedAt: new Date().toISOString() })
})

export default router
