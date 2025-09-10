import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const usersRes = await axios.get('/api/users');
      setUsers(usersRes.data);
      const storesRes = await axios.get('/api/stores');
      setStores(storesRes.data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h3>Users</h3>
      <p>Total Users: {users.length}</p>
      {/* Add user list here */}
      <h3>Stores</h3>
      <p>Total Stores: {stores.length}</p>
      {/* Add store list here */}
    </div>
  );
};

export default AdminDashboard;