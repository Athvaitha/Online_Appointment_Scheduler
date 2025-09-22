import React, { useState } from 'react';
import BookingModal from './BookingModal';
//import './styles/ServiceCard.css';

const ServiceCard = ({ service, provider }) => {
  const [showBookingModal, setShowBookingModal] = useState(false);

  return (
    <>
      <div className="service-card">
        <div className="service-image">
          <img src={service.image || '/default-service.jpg'} alt={service.name} />
        </div>
        <div className="service-details">
          <h3>{service.name}</h3>
          <p className="provider">By: {provider?.businessName}</p>
          <p className="description">{service.description}</p>
          <div className="service-meta">
            <span className="duration">{service.duration} minutes</span>
            <span className="price">${service.price}</span>
          </div>
          <button 
            className="book-btn"
            onClick={() => setShowBookingModal(true)}
          >
            Book Now
          </button>
        </div>
      </div>

      {showBookingModal && (
        <BookingModal 
          service={service}
          provider={provider}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </>
  );
};

export default ServiceCard;