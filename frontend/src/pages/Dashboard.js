import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import AdminDashboard from '../components/admin/AdminDashboard';
import UserDashboard from '../components/user/UserDashboard';
import ProviderDashboard from '../components/provider/ProviderDashboard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Dashboard = () => {
  const { currentUser } = useAuth();

  const renderDashboard = () => {
    if (!currentUser) return <LoadingSpinner />;
    
    switch(currentUser.role) {
      case 'admin':
        return <AdminDashboard />;
      case 'provider':
        return <ProviderDashboard />;
      case 'user':
        return <UserDashboard />;
      default:
        return <div>Unauthorized access</div>;
    }
  };

  return (
    <div className="dashboard-page">
      {renderDashboard()}
    </div>
  );
};

export default Dashboard;