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

export const getAllUsersForAdmin = async () => {
    try {
        const response = await axios.get(
            `${BASE_URL}/admin/users`,
            getAuthConfig()
        );
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

export const makeChiefEditor = async (userId, adminNote) => {
    try {
        const response = await axios.post(
            `${BASE_URL}/admin/make-chief-editor`,
            { userId, adminNote },
            getAuthConfig()
        );
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

export const toggleUserStatus = async (userId, isActive) => {
    try {
        const response = await axios.patch(
            `${BASE_URL}/admin/toggle-status/${userId}`,
            { isActive },
            getAuthConfig()
        );
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
