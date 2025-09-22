import React, { useState, useEffect } from 'react';
import { useAppointments } from '../../contexts/AppointmentContext';
import ServiceManagement from './ServiceManagement';
import ProviderAppointments from './ProviderAppointments';
import AvailabilitySettings from './AvailabilitySettings';
import LoadingSpinner from '../common/LoadingSpinner';
//import './styles/ProviderDashboard.css';

const ProviderDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments');
  const { fetchAppointments, loading } = useAppointments();

  useEffect(() => {
    fetchAppointments();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="provider-dashboard">
      <div className="dashboard-header">
        <h1>Provider Dashboard</h1>
        <div className="tabs">
          <button 
            className={activeTab === 'appointments' ? 'active' : ''}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments
          </button>
          <button 
            className={activeTab === 'services' ? 'active' : ''}
            onClick={() => setActiveTab('services')}
          >
            My Services
          </button>
          <button 
            className={activeTab === 'availability' ? 'active' : ''}
            onClick={() => setActiveTab('availability')}
          >
            Availability
          </button>
        </div>
      </div>
      
      <div className="dashboard-content">
        {activeTab === 'appointments' && <ProviderAppointments />}
        {activeTab === 'services' && <ServiceManagement />}
        {activeTab === 'availability' && <AvailabilitySettings />}
      </div>
    </div>
  );
};

export default ProviderDashboard;