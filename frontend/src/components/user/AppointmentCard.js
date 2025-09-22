import React, { useState } from 'react';
import { useAppointments } from '../../contexts/AppointmentContext';
import RescheduleModal from './RescheduleModal';
//import './styles/AppointmentCard.css';

const AppointmentCard = ({ appointment, isPast = false }) => {
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const { cancelAppointment } = useAppointments();

  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await cancelAppointment(appointment._id);
      } catch (error) {
        alert('Failed to cancel appointment');
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <div className="appointment-card">
        <div className="appointment-info">
          <h3>{appointment.serviceId?.name}</h3>
          <p className="provider">With: {appointment.providerId?.businessName}</p>
          <p className="datetime">
            {formatDate(appointment.date)} at {appointment.time}
          </p>
          {appointment.notes && (
            <p className="notes">Notes: {appointment.notes}</p>
          )}
          <p className="status">Status: {appointment.status}</p>
        </div>
        
        {!isPast && appointment.status !== 'cancelled' && (
          <div className="appointment-actions">
            <button 
              onClick={() => setShowRescheduleModal(true)}
              className="btn btn-secondary"
            >
              Reschedule
            </button>
            <button 
              onClick={handleCancel}
              className="btn btn-danger"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {showRescheduleModal && (
        <RescheduleModal 
          appointment={appointment}
          onClose={() => setShowRescheduleModal(false)}
        />
      )}
    </>
  );
};

export default AppointmentCard;