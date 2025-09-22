import React, { useState } from 'react';
//import './styles/ProviderServiceCard.css';

const ProviderServiceCard = ({ service }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: service.name,
    description: service.description,
    duration: service.duration,
    price: service.price,
    image: service.image || ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This would typically call an API to update the service
    console.log('Updating service:', formData);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      // This would typically call an API to delete the service
      console.log('Deleting service:', service._id);
    }
  };

  return (
    <div className="provider-service-card">
      {isEditing ? (
        <form onSubmit={handleSubmit} className="edit-form">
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
              rows="2"
              required
            ></textarea>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="duration">Duration (min)</label>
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
            <label htmlFor="image">Image URL</label>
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
              onClick={() => setIsEditing(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="service-image">
            <img src={service.image || '/default-service.jpg'} alt={service.name} />
          </div>
          <div className="service-details">
            <h3>{service.name}</h3>
            <p className="description">{service.description}</p>
            <div className="service-meta">
              <span className="duration">{service.duration} minutes</span>
              <span className="price">${service.price}</span>
            </div>
          </div>
          <div className="service-actions">
            <button 
              onClick={() => setIsEditing(true)}
              className="btn btn-secondary"
            >
              Edit
            </button>
            <button 
              onClick={handleDelete}
              className="btn btn-danger"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProviderServiceCard;