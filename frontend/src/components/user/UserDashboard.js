import React, { useState, useEffect } from 'react';
import { useAppointments } from '../../contexts/AppointmentContext';
import ServiceList from './ServiceList';
import Appointments from './Appointments';
import LoadingSpinner from '../common/LoadingSpinner';
//import './styles/UserDashboard.css';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('services');
  const { fetchServices, fetchProviders, fetchAppointments, loading } = useAppointments();

  useEffect(() => {
    fetchServices();
    fetchProviders();
    fetchAppointments();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <h1>User Dashboard</h1>
        <div className="tabs">
          <button 
            className={activeTab === 'services' ? 'active' : ''}
            onClick={() => setActiveTab('services')}
          >
            Browse Services
          </button>
          <button 
            className={activeTab === 'appointments' ? 'active' : ''}
            onClick={() => setActiveTab('appointments')}
          >
            My Appointments
          </button>
        </div>
      </div>
      
      <div className="dashboard-content">
        {activeTab === 'services' ? <ServiceList /> : <Appointments />}
      </div>
    </div>
  );
};

export default UserDashboard;