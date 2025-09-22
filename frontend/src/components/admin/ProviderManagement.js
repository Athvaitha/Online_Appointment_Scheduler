import React, { useState, useEffect } from 'react';
//import './styles/ProviderManagement.css';

const ProviderManagement = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  // This would typically fetch providers from an API
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        // Simulated API call
        setTimeout(() => {
          setProviders([
            { 
              _id: '1', 
              name: 'Sarah Wilson', 
              email: 'sarah@example.com', 
              businessName: 'Sarah Beauty Salon',
              category: 'beauty',
              status: 'active' 
            },
            { 
              _id: '2', 
              name: 'Mike Johnson', 
              email: 'mike@example.com', 
              businessName: 'Mike Fitness Studio',
              category: 'fitness',
              status: 'pending' 
            },
            { 
              _id: '3', 
              name: 'Dr. Emily Chen', 
              email: 'emily@example.com', 
              businessName: 'Chen Healthcare',
              category: 'health',
              status: 'active' 
            }
          ]);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching providers:', error);
        setLoading(false);
      }
    };

    fetchProviders();
  }, []);

  const updateProviderStatus = (providerId, status) => {
    // This would typically call an API to update provider status
    setProviders(prev => prev.map(provider => 
      provider._id === providerId ? { ...provider, status } : provider
    ));
  };

  if (loading) {
    return <div className="loading">Loading providers...</div>;
  }

  return (
    <div className="provider-management">
      <h2>Provider Management</h2>
      <div className="providers-list">
        {providers.map(provider => (
          <div key={provider._id} className="provider-card">
            <div className="provider-info">
              <h3>{provider.businessName}</h3>
              <p>Owner: {provider.name}</p>
              <p>Email: {provider.email}</p>
              <p>Category: {provider.category}</p>
              <span className={`status ${provider.status}`}>{provider.status}</span>
            </div>
            <div className="provider-actions">
              {provider.status === 'pending' && (
                <>
                  <button 
                    onClick={() => updateProviderStatus(provider._id, 'active')}
                    className="btn btn-success"
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => updateProviderStatus(provider._id, 'rejected')}
                    className="btn btn-danger"
                  >
                    Reject
                  </button>
                </>
              )}
              {provider.status === 'active' && (
                <button 
                  onClick={() => updateProviderStatus(provider._id, 'suspended')}
                  className="btn btn-warning"
                >
                  Suspend
                </button>
              )}
              {provider.status === 'suspended' && (
                <button 
                  onClick={() => updateProviderStatus(provider._id, 'active')}
                  className="btn btn-success"
                >
                  Reactivate
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProviderManagement;