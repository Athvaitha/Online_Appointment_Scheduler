import React, { useEffect } from 'react';
import { useAppointments } from '../../contexts/AppointmentContext';
import AppointmentCard from './AppointmentCard';
import LoadingSpinner from '../common/LoadingSpinner';
//import './styles/Appointments.css';

const Appointments = () => {
  const { appointments, fetchAppointments, loading } = useAppointments();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const upcomingAppointments = appointments.filter(apt => 
    new Date(`${apt.date}T${apt.time}`) > new Date()
  );
  
  const pastAppointments = appointments.filter(apt => 
    new Date(`${apt.date}T${apt.time}`) <= new Date()
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="appointments">
      <h2>My Appointments</h2>
      
      <div className="appointments-section">
        <h3>Upcoming Appointments</h3>
        {upcomingAppointments.length === 0 ? (
          <p>No upcoming appointments.</p>
        ) : (
          <div className="appointments-list">
            {upcomingAppointments.map(appointment => (
              <AppointmentCard 
                key={appointment._id} 
                appointment={appointment} 
              />
            ))}
          </div>
        )}
      </div>
      
      <div className="appointments-section">
        <h3>Past Appointments</h3>
        {pastAppointments.length === 0 ? (
          <p>No past appointments.</p>
        ) : (
          <div className="appointments-list">
            {pastAppointments.map(appointment => (
              <AppointmentCard 
                key={appointment._id} 
                appointment={appointment} 
                isPast={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;