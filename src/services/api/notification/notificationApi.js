import axios from "axios";
import { BASE_URL } from "../../config";

const getAuthConfig = () => {
  const token = localStorage.getItem("authToken");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const fetchNotifications = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/notifications`, getAuthConfig());
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const markNotificationAsRead = async (id) => {
  try {
    const response = await axios.patch(`${BASE_URL}/notifications/mark-read/${id}`, {}, getAuthConfig());
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const markAllNotificationsAsRead = async () => {
  try {
    const response = await axios.patch(`${BASE_URL}/notifications/mark-all-read`, {}, getAuthConfig());
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteNotification = async (id) => {
  try {
    const response = await axios.delete(`${BASE_URL}/notifications/delete/${id}`, getAuthConfig());
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteAllNotifications = async () => {
  try {
    const response = await axios.delete(`${BASE_URL}/notifications/delete-all`, getAuthConfig());
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
