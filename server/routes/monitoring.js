import express from 'express'
import * as monitoringController from '../controllers/monitoringController.js'

const router = express.Router()

// Monitoring endpoints
router.get('/stats', monitoringController.getStats)
router.get('/packets', monitoringController.getPackets)
router.get('/alerts', monitoringController.getAlerts)
router.get('/capture/status', monitoringController.getCaptureStatus)

export default router
