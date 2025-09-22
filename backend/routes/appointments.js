import express from 'express';
import {
  getUserAppointments,
  getProviderAppointments,
  createAppointment,
  updateAppointmentStatus,
  cancelAppointment
} from '../controllers/appointmentController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/user', getUserAppointments);
router.get('/provider', authorize('provider', 'admin'), getProviderAppointments);
router.post('/', createAppointment);
router.patch('/:id/status', updateAppointmentStatus);
router.patch('/:id/cancel', cancelAppointment);

export default router;