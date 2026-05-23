import { Router, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret'

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  const { name, email, password, role, language } = req.body
  const passwordHash = await bcrypt.hash(password, 10)
  // Guardar en DB aquí
  const user = { id: crypto.randomUUID(), name, email, role, language, passwordHash }
  const token = jwt.sign({ id: user.id, role }, JWT_SECRET, { expiresIn: '7d' })
  res.status(201).json({ token, user: { id: user.id, name, email, role, language } })
})

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body
  // Buscar usuario en DB aquí
  // const user = await db.users.findByEmail(email)
  // const valid = await bcrypt.compare(password, user.passwordHash)
  const token = jwt.sign({ id: 'user-id', role: 'COMMUNITY' }, JWT_SECRET, { expiresIn: '7d' })
  res.json({ token })
})

export default router
