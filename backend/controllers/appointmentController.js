import Appointment from '../models/Appointment.js';
import Service from '../models/Service.js';
import Availability from '../models/Availability.js';

// @desc    Get user appointments
// @route   GET /api/appointments/user
// @access  Private
export const getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user._id })
      .populate('serviceId', 'name description')
      .populate('providerId', 'name businessName')
      .sort({ date: -1, startTime: -1 });

    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get provider appointments
// @route   GET /api/appointments/provider
// @access  Private
export const getProviderAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ providerId: req.user._id })
      .populate('serviceId', 'name description')
      .populate('userId', 'name email phone')
      .sort({ date: -1, startTime: -1 });

    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Private
export const createAppointment = async (req, res) => {
  try {
    const { serviceId, date, startTime, notes } = req.body;

    // Get service details
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    // Check if service belongs to provider
    if (service.providerId.toString() !== req.body.providerId) {
      return res.status(400).json({
        success: false,
        message: 'Service does not belong to this provider'
      });
    }

    // Check for time slot availability (simplified)
    const existingAppointment = await Appointment.findOne({
      providerId: service.providerId,
      date: new Date(date),
      startTime,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: 'Time slot already booked'
      });
    }

    // Calculate end time
    const start = new Date(`1970-01-01T${startTime}:00`);
    const end = new Date(start.getTime() + service.duration * 60000);
    const endTimeFormatted = end.toTimeString().slice(0, 5);

    const appointment = await Appointment.create({
      serviceId,
      userId: req.user._id,
      providerId: service.providerId,
      date: new Date(date),
      startTime,
      endTime: endTimeFormatted,
      notes,
      price: service.price,
      duration: service.duration
    });

    await appointment.populate('serviceId', 'name description');
    await appointment.populate('providerId', 'name businessName');

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update appointment status
// @route   PATCH /api/appointments/:id/status
// @access  Private
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    // Check if user has permission to update
    if (req.user.role === 'provider' && appointment.providerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this appointment'
      });
    }

    if (req.user.role === 'user' && appointment.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this appointment'
      });
    }

    appointment.status = status;
    await appointment.save();

    res.json({
      success: true,
      message: 'Appointment status updated successfully',
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Cancel appointment
// @route   PATCH /api/appointments/:id/cancel
// @access  Private
export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    // Check if user has permission to cancel
    if (appointment.userId.toString() !== req.user._id.toString() && 
        appointment.providerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this appointment'
      });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.json({
      success: true,
      message: 'Appointment cancelled successfully',
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};