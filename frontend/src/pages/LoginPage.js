import React, { useState } from 'react';
import Login from '../components/auth/Login';
import Register from '../components/auth/Register';
import RegisterProvider from '../components/auth/RegisterProvider';
//import './styles/AuthPages.css';

const LoginPage = () => {
  const [activeForm, setActiveForm] = useState('login');

  const renderForm = () => {
    switch(activeForm) {
      case 'login':
        return <Login onSwitchToRegister={() => setActiveForm('register')} />;
      case 'register':
        return <Register 
          onSwitchToLogin={() => setActiveForm('login')} 
          onSwitchToProviderRegister={() => setActiveForm('registerProvider')} 
        />;
      case 'registerProvider':
        return <RegisterProvider 
          onSwitchToLogin={() => setActiveForm('login')} 
          onSwitchToUserRegister={() => setActiveForm('register')} 
        />;
      default:
        return <Login onSwitchToRegister={() => setActiveForm('register')} />;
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

export default LoginPage;