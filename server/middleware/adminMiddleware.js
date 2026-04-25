import dotenv from 'dotenv'
dotenv.config()

export function isAdmin(req, res, next) {
  try {
    const adminList = (process.env.ADMIN_EMAILS || '').split(',').map(s => s.trim()).filter(Boolean)
    const userEmail = req.user?.email
    if (!userEmail) return res.status(403).json({ error: 'Forbidden' })
    if (adminList.length === 0) return res.status(403).json({ error: 'Admin access not configured' })
    if (!adminList.includes(userEmail)) return res.status(403).json({ error: 'Admin privileges required' })
    next()
  } catch (err) {
    next(err)
  }
}

export default isAdmin
