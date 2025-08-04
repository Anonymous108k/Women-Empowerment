import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL;

export const registerAPI = async (formData) => {
  const res = await axios.post(`${API_BASE}/register`, formData);
  return res.data;
};

export const loginAPI = async (formData) => {
  const res = await axios.post(`${API_BASE}/login`, formData);
  return res.data;
};
