import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
//import './styles/Home.css';

const Home = () => {
  const { currentUser } = useAuth();

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Book Appointments Easily</h1>
          <p>Find the best service providers and schedule appointments at your convenience.</p>
          {!currentUser ? (
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary">Get Started</Link>
              <Link to="/login" className="btn btn-secondary">Login</Link>
            </div>
          ) : (
            <div className="cta-buttons">
              <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
            </div>
          )}
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Our Platform?</h2>
          <div className="features-grid">
            <div className="feature">
              <h3>Easy Booking</h3>
              <p>Schedule appointments in just a few clicks with our intuitive interface.</p>
            </div>
            <div className="feature">
              <h3>Wide Selection</h3>
              <p>Find service providers across various categories to meet your needs.</p>
            </div>
            <div className="feature">
              <h3>Reminders</h3>
              <p>Get timely reminders so you never miss an important appointment.</p>
            </div>
            <div className="feature">
              <h3>Secure</h3>
              <p>Your data is protected with industry-standard security measures.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;