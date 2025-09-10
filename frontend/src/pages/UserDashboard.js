import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const getStores = async () => {
      const res = await axios.get(`/api/stores?name=${searchTerm}`);
      setStores(res.data);
    };
    getStores();
  }, [searchTerm]);

  const onRate = async (storeId, rating) => {
    await axios.post(`/api/ratings/${storeId}`, { rating });
    // Refresh stores
    const res = await axios.get(`/api/stores?name=${searchTerm}`);
    setStores(res.data);
  };

  return (
    <div>
      <h2>Stores</h2>
      <input
        type='text'
        placeholder='Search stores...'
        onChange={e => setSearchTerm(e.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Overall Rating</th>
            <th>Your Rating</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(store => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.overall_rating}</td>
              <td>{store.user_submitted_rating || 'Not rated'}</td>
              <td>
                <select onChange={e => onRate(store.id, e.target.value)}>
                  <option value=''>Rate</option>
                  <option value='1'>1</option>
                  <option value='2'>2</option>
                  <option value='3'>3</option>
                  <option value='4'>4</option>
                  <option value='5'>5</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserDashboard;