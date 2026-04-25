import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { createServer } from 'http'
import { Server } from 'socket.io'
import apiRoutes from './routes/api.js'
import { logger } from './utils/logger.js'
import * as packetCapture from './services/packetCapture.js'
import * as websocket from './services/websocket.js'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST']
  }
})

const PORT = process.env.PORT || 3000
const NODE_ENV = process.env.NODE_ENV || 'development'
const REQUEST_TIMEOUT = parseInt(process.env.REQUEST_TIMEOUT || '30000')
const MAX_REQUEST_SIZE = process.env.MAX_REQUEST_SIZE || '10mb'

// ===== MIDDLEWARE =====
// CORS with production config
app.use(cors({
  origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID']
}))

// Body size limits (production safety)
app.use(express.json({ limit: MAX_REQUEST_SIZE }))
app.use(express.urlencoded({ extended: true, limit: MAX_REQUEST_SIZE }))

// Request timeout
app.use((req, res, next) => {
  req.setTimeout(REQUEST_TIMEOUT)
  res.setTimeout(REQUEST_TIMEOUT)
  next()
})

// Remove powered-by header for security
app.disable('x-powered-by')

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('X-XSS-Protection', '1; mode=block')
  next()
})

// Request logging with ID tracking
app.use((req, res, next) => {
  const requestId = req.headers['x-request-id'] || `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  req.id = requestId
  logger.info(`[${requestId}] ${req.method} ${req.path}`)
  next()
})

// ===== ROUTES =====
app.use('/api', apiRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'Server is running',
    environment: NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found', path: req.path })
})

// Error Handler (must be last)
app.use((err, req, res, next) => {
  const requestId = req.id || 'unknown'
  logger.error(`[${requestId}] Error:`, err)

  const statusCode = err.status || err.statusCode || 500
  const isDev = NODE_ENV === 'development'

  res.status(statusCode).json({
    error: err.message || 'Internal server error',
    ...(isDev && { stack: err.stack, requestId })
  })
})

// ===== START SERVER & PACKET CAPTURE =====
const server = httpServer.listen(PORT, () => {
  logger.info(`✓ Server running on http://localhost:${PORT}`)
  logger.info(`✓ Environment: ${NODE_ENV}`)
  logger.info(`✓ CORS enabled for: ${process.env.CORS_ORIGIN || 'http://localhost:5173'}`)
  logger.info(`✓ Request timeout: ${REQUEST_TIMEOUT}ms`)
  logger.info(`✓ Max body size: ${MAX_REQUEST_SIZE}`)
  logger.info(`✓ WebSocket (Socket.io) server initialized`)

  // Initialize WebSocket
  websocket.initSocket(io)

  // Start packet capture in development (can be toggled in production)
  if (NODE_ENV === 'development') {
    logger.info('📡 Starting packet capture service...')
    try {
      packetCapture.startCapture((packets) => {
        if (packets && packets.length > 0) {
          logger.debug(`📦 Captured ${packets.length} packets, broadcasting...`)
          websocket.broadcastPackets(packets)
        }
      })
    } catch (error) {
      logger.warn('⚠️  Packet capture unavailable (tshark not installed):', error.message)
      logger.info('💡 To enable packet capture, install Wireshark with tshark')
      logger.info('📖 Development will continue without live packet capture')
    }
  }
})

// Broadcast stats every 10 seconds
setInterval(() => {
  // Stats will be fetched on-demand by frontend via API
  // This is a placeholder for future broadcast logic
}, 10000)

// Handle WebSocket connections
io.on('connection', (socket) => {
  logger.info(`✓ WebSocket client connected: ${socket.id}`)

  socket.on('disconnect', () => {
    logger.info(`✗ WebSocket client disconnected: ${socket.id}`)
  })

  socket.on('error', (error) => {
    logger.error(`WebSocket error (${socket.id}):`, error)
  })
})

// Handle shutdown gracefully
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down...')
  packetCapture.stopCapture()
  server.close(() => {
    logger.info('Server closed')
    process.exit(0)
  })
})

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down...')
  packetCapture.stopCapture()
  server.close(() => {
    logger.info('Server closed')
    process.exit(0)
  })
})

export default app
