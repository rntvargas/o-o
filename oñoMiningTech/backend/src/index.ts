import express from 'express'
import cors from 'cors'
import { createServer } from 'http'
import { Server } from 'socket.io'
import dotenv from 'dotenv'
import complaintsRouter from './routes/complaints'
import agreementsRouter from './routes/agreements'
import alertsRouter from './routes/alerts'
import authRouter from './routes/auth'
import monitoringRouter from './routes/monitoring'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, { cors: { origin: '*' } })

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/complaints', complaintsRouter)
app.use('/api/agreements', agreementsRouter)
app.use('/api/alerts', alertsRouter)
app.use('/api/monitoring', monitoringRouter)

// Socket.io: alertas en tiempo real
io.on('connection', (socket) => {
  socket.on('join-zone', (zoneId: string) => socket.join(`zone:${zoneId}`))
})

export { io }

const PORT = process.env.PORT || 3000
httpServer.listen(PORT, () => console.log(`DataNova API running on port ${PORT}`))
