import api from './api';

export const appointmentService = {
  getServices: async () => {
    const response = await api.get('/services');
    return response.data;
  },

  getProviders: async () => {
    const response = await api.get('/providers');
    return response.data;
  },

  getUserAppointments: async () => {
    const response = await api.get('/appointments/user');
    return response.data;
  },

  getProviderAppointments: async () => {
    const response = await api.get('/appointments/provider');
    return response.data;
  },

  bookAppointment: async (appointmentData) => {
    const response = await api.post('/appointments', appointmentData);
    return response.data;
  },

  cancelAppointment: async (appointmentId) => {
    const response = await api.patch(`/appointments/${appointmentId}/cancel`);
    return response.data;
  },

  rescheduleAppointment: async (appointmentId, newDateTime) => {
    const response = await api.patch(`/appointments/${appointmentId}/reschedule`, newDateTime);
    return response.data;
  },

  updateAppointmentStatus: async (appointmentId, status) => {
    const response = await api.patch(`/appointments/${appointmentId}/status`, { status });
    return response.data;
  }
};