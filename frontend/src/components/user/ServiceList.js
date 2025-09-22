import React, { useEffect } from 'react';
import { useAppointments } from '../../contexts/AppointmentContext';
import ServiceCard from './ServiceCard';
import LoadingSpinner from '../common/LoadingSpinner';
//import './styles/ServiceList.css';

const ServiceList = () => {
  const { services, providers, fetchServices, fetchProviders, loading } = useAppointments();

  useEffect(() => {
    fetchServices();
    fetchProviders();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="service-list">
      <h2>Available Services</h2>
      {services.length === 0 ? (
        <p>No services available at the moment.</p>
      ) : (
        <div className="services-grid">
          {services.map(service => {
            const provider = providers.find(p => p._id === service.providerId);
            return (
              <ServiceCard 
                key={service._id} 
                service={service} 
                provider={provider} 
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ServiceList;