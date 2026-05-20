// ============================================
// 📁 hooks/auth/useGetUser.js
// ============================================

import { useEffect, useState, useCallback } from "react";
import { getUser } from "../../services/api/auth/api";
import { io } from "socket.io-client";
import { SERVER_URL } from "../../services/config";

export const useGetUser = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async () => {
    const token = localStorage.getItem("authToken");

    // If no token exists, don't even try to fetch the profile
    if (!token) {
      setLoading(false);
      setUser(null);
      return;
    }

    try {
      setLoading(true);
      const res = await getUser();
      setUser(res.data);
      setError(null);
    } catch (error) {
      // If unauthorized (401), just clear user and don't log as scary error
      if (error.response?.status === 401) {
        localStorage.removeItem("authToken");
        setUser(null);
      } else {
        console.error("Failed to fetch profile:", error);
        setError(error);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // Real-time account status updates
  useEffect(() => {
    if (!user?._id) return;

    const socket = io(SERVER_URL);
    socket.emit("join-room", user._id);

    socket.on("account-status-changed", (data) => {
      console.log("Account status changed, refetching...", data);
      fetchProfile();
    });

    return () => {
      socket.disconnect();
    };
  }, [user?._id, fetchProfile]);

  // Function to refetch user data
  const refetchUser = () => {
    fetchProfile();
  };

  return { user, loading, error, refetchUser };
};