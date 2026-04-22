import { Router } from 'express'
import authRoutes from './auth.routes'
import userRoutes from './user.routes'
import organizerRoutes from './organizer.routes'

const router = Router()

router.use('/auth', authRoutes)
router.use('/user', userRoutes)
router.use('/organizer', organizerRoutes)

export default router
