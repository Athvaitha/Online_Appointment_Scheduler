import React, { createContext, useState, useContext } from 'react';
import { appointmentService } from '../services/appointmentService';

const AppointmentContext = createContext();

export const useAppointments = () => {
  return useContext(AppointmentContext);
};

export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);
  const [services, setServices] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const data = await appointmentService.getUserAppointments();
      setAppointments(data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async () => {
    setLoading(true);
    try {
      const data = await appointmentService.getServices();
      setServices(data);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProviders = async () => {
    setLoading(true);
    try {
      const data = await appointmentService.getProviders();
      setProviders(data);
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const bookAppointment = async (appointmentData) => {
    try {
      const newAppointment = await appointmentService.bookAppointment(appointmentData);
      setAppointments(prev => [...prev, newAppointment]);
      return newAppointment;
    } catch (error) {
      console.error('Error booking appointment:', error);
      throw error;
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      await appointmentService.cancelAppointment(appointmentId);
      setAppointments(prev => prev.filter(apt => apt._id !== appointmentId));
    } catch (error) {
      console.error('Error canceling appointment:', error);
      throw error;
    }
  };

  const rescheduleAppointment = async (appointmentId, newDateTime) => {
    try {
      const updatedAppointment = await appointmentService.rescheduleAppointment(
        appointmentId, 
        newDateTime
      );
      setAppointments(prev => 
        prev.map(apt => apt._id === appointmentId ? updatedAppointment : apt)
      );
      return updatedAppointment;
    } catch (error) {
      console.error('Error rescheduling appointment:', error);
      throw error;
    }
  };

  const value = {
    appointments,
    services,
    providers,
    loading,
    fetchAppointments,
    fetchServices,
    fetchProviders,
    bookAppointment,
    cancelAppointment,
    rescheduleAppointment
  };

  return (
    <AppointmentContext.Provider value={value}>
      {children}
    </AppointmentContext.Provider>
  );
};