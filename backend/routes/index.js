import express from 'express';
import auth from './auth.js';
import appointments from './appointments.js';
import services from './services.js';
import users from './users.js';

const router = express.Router();

router.use('/auth', auth);
router.use('/appointments', appointments);
router.use('/services', services);
router.use('/users', users);

export default router;