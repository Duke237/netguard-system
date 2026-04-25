import express from 'express'
import monitoringRoutes from './monitoring.js'

const router = express.Router()

// Network Monitoring routes (no auth required)
router.use('/monitoring', monitoringRoutes)

// HEALTH CHECK
router.get('/health', (req, res) => {
  res.json({ status: 'API is running' })
})

export default router
