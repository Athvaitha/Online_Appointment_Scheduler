import React, { useEffect } from 'react';
import { useAppointments } from '../../contexts/AppointmentContext';
import LoadingSpinner from '../common/LoadingSpinner';
//import './styles/ProviderAppointments.css';

const ProviderAppointments = () => {
  const { appointments, fetchAppointments, loading } = useAppointments();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const upcomingAppointments = appointments.filter(apt => 
    new Date(`${apt.date}T${apt.time}`) > new Date() && apt.status !== 'cancelled'
  );
  
  const pastAppointments = appointments.filter(apt => 
    new Date(`${apt.date}T${apt.time}`) <= new Date() || apt.status === 'cancelled'
  );

  const updateAppointmentStatus = async (appointmentId, status) => {
    // This would typically call an API to update the appointment status
    console.log(`Updating appointment ${appointmentId} to ${status}`);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="provider-appointments">
      <h2>Appointment Requests</h2>
      
      <div className="appointments-section">
        <h3>Upcoming Appointments ({upcomingAppointments.length})</h3>
        {upcomingAppointments.length === 0 ? (
          <p>No upcoming appointments.</p>
        ) : (
          <div className="appointments-list">
            {upcomingAppointments.map(appointment => (
              <div key={appointment._id} className="appointment-item">
                <div className="appointment-info">
                  <h4>{appointment.serviceId?.name}</h4>
                  <p>Client: {appointment.userId?.name}</p>
                  <p>Date: {appointment.date} at {appointment.time}</p>
                  <p>Status: {appointment.status}</p>
                  {appointment.notes && (
                    <p>Notes: {appointment.notes}</p>
                  )}
                </div>
                <div className="appointment-actions">
                  {appointment.status === 'pending' && (
                    <>
                      <button 
                        onClick={() => updateAppointmentStatus(appointment._id, 'confirmed')}
                        className="btn btn-primary"
                      >
                        Confirm
                      </button>
                      <button 
                        onClick={() => updateAppointmentStatus(appointment._id, 'cancelled')}
                        className="btn btn-danger"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {appointment.status === 'confirmed' && (
                    <button 
                      onClick={() => updateAppointmentStatus(appointment._id, 'completed')}
                      className="btn btn-success"
                    >
                      Mark as Completed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="appointments-section">
        <h3>Past Appointments ({pastAppointments.length})</h3>
        {pastAppointments.length === 0 ? (
          <p>No past appointments.</p>
        ) : (
          <div className="appointments-list">
            {pastAppointments.map(appointment => (
              <div key={appointment._id} className="appointment-item">
                <div className="appointment-info">
                  <h4>{appointment.serviceId?.name}</h4>
                  <p>Client: {appointment.userId?.name}</p>
                  <p>Date: {appointment.date} at {appointment.time}</p>
                  <p>Status: {appointment.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProviderAppointments;