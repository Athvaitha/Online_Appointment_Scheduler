import React, { useState } from 'react';
import UserManagement from './UserManagement';
import ProviderManagement from './ProviderManagement';
//import './styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="tabs">
          <button 
            className={activeTab === 'users' ? 'active' : ''}
            onClick={() => setActiveTab('users')}
          >
            User Management
          </button>
          <button 
            className={activeTab === 'providers' ? 'active' : ''}
            onClick={() => setActiveTab('providers')}
          >
            Provider Management
          </button>
        </div>
      </div>
      
      <div className="dashboard-content">
        {activeTab === 'users' ? <UserManagement /> : <ProviderManagement />}
      </div>
    </div>
  );
};

export default AdminDashboard;