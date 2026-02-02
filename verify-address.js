const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

const verifyAddress = async () => {
  try {
    // 1. Login
    console.log('Logging in...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: 'test@example.com',
      password: 'password123'
    });
    
    const token = loginResponse.data.token;
    console.log('Login successful, token obtained.');

    // 2. Add Address
    console.log('Adding address...');
    const addressData = {
      firstName: 'Test',
      lastName: 'User',
      addressLine: '123 Test St',
      city: 'Test City',
      state: 'Test State',
      zipCode: '12345',
      country: 'India',
      phone: '1234567890',
      isDefault: true
    };

    const addressResponse = await axios.post(`${API_URL}/addresses`, addressData, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('Address added successfully:', addressResponse.data);

  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
};

verifyAddress();