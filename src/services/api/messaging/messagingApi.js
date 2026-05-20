import { BASE_URL } from "../../config";
import axios from "axios";

export const sendMessage = async (messageData) => {
  const token = localStorage.getItem("authToken");
  const res = await axios.post(`${BASE_URL}/messaging/send`, messageData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getPaperMessages = async (paperId) => {
  const token = localStorage.getItem("authToken");
  const res = await axios.get(`${BASE_URL}/messaging/paper/${paperId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
