import axios from "axios";

const API_URL = "http://localhost:4000/api/v1/contact";

export const submitContact = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/submit`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getContactMessages = async () => {
  try {
    const response = await axios.get(`${API_URL}/all`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
