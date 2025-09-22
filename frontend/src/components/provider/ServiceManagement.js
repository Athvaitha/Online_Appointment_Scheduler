import React, { useState, useEffect } from 'react';
import { useAppointments } from '../../contexts/AppointmentContext';
import ProviderServiceCard from './ProviderServiceCard';
import LoadingSpinner from '../common/LoadingSpinner';
//import './styles/ServiceManagement.css';

const ServiceManagement = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: 60,
    price: 0,
    image: ''
  });
  const { services, fetchServices, loading } = useAppointments();

  useEffect(() => {
    fetchServices();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // This would typically call an API to add a new service
    console.log('Adding service:', formData);
    setShowAddForm(false);
    setFormData({
      name: '',
      description: '',
      duration: 60,
      price: 0,
      image: ''
    });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="service-management">
      <div className="section-header">
        <h2>My Services</h2>
        <button 
          onClick={() => setShowAddForm(true)}
          className="btn btn-primary"
        >
          Add New Service
        </button>
      </div>

      {showAddForm && (
        <div className="add-service-form">
          <h3>Add New Service</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Service Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                required
              ></textarea>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="duration">Duration (minutes)</label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  min="15"
                  step="15"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="price">Price ($)</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="image">Image URL (Optional)</label>
              <input
                type="url"
                id="image"
                name="image"
                value={formData.image}
                onChange={handleChange}
              />
            </div>
            <div className="form-actions">
              <button 
                type="button" 
                onClick={() => setShowAddForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Add Service
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="services-list">
        {services.length === 0 ? (
          <p>You haven't added any services yet.</p>
        ) : (
          services.map(service => (
            <ProviderServiceCard key={service._id} service={service} />
          ))
        )}
      </div>
    </div>
  );
};

export default ServiceManagement;