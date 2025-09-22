import React, { useState, useEffect } from 'react';
//import './styles/UserManagement.css';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // This would typically fetch users from an API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Simulated API call
        setTimeout(() => {
          setUsers([
            { _id: '1', name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active' },
            { _id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'active' },
            { _id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'user', status: 'inactive' }
          ]);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching users:', error);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const toggleUserStatus = (userId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    // This would typically call an API to update user status
    setUsers(prev => prev.map(user => 
      user._id === userId ? { ...user, status: newStatus } : user
    ));
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  return (
    <div className="user-management">
      <h2>User Management</h2>
      <div className="users-list">
        {users.map(user => (
          <div key={user._id} className="user-card">
            <div className="user-info">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span className={`status ${user.status}`}>{user.status}</span>
            </div>
            <div className="user-actions">
              <button 
                onClick={() => toggleUserStatus(user._id, user.status)}
                className={`btn ${user.status === 'active' ? 'btn-danger' : 'btn-success'}`}
              >
                {user.status === 'active' ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;