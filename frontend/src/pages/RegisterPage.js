import React, { useState } from 'react';
import Register from '../components/auth/Register';
import RegisterProvider from '../components/auth/RegisterProvider';
//import './styles/AuthPages.css';

const RegisterPage = () => {
  const [activeForm, setActiveForm] = useState('register');

  const renderForm = () => {
    switch(activeForm) {
      case 'register':
        return <Register 
          onSwitchToLogin={() => window.location.href = '/login'} 
          onSwitchToProviderRegister={() => setActiveForm('registerProvider')} 
        />;
      case 'registerProvider':
        return <RegisterProvider 
          onSwitchToLogin={() => window.location.href = '/login'} 
          onSwitchToUserRegister={() => setActiveForm('register')} 
        />;
      default:
        return <Register 
          onSwitchToLogin={() => window.location.href = '/login'} 
          onSwitchToProviderRegister={() => setActiveForm('registerProvider')} 
        />;
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {renderForm()}
      </div>
    </div>
  );
};

export default RegisterPage;