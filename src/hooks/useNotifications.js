import { useState, useEffect } from "react";
import { fetchNotifications } from "../services/api/notification/notificationApi";
import { io } from "socket.io-client";

export const useNotifications = (user) => {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;

    const loadUnread = async () => {
      try {
        const res = await fetchNotifications();
        if (res.success) setUnreadCount(res.unreadCount);
      } catch (err) {
        console.error("Unread Load error", err);
      }
    };

    loadUnread();

    const handleUpdate = () => loadUnread();
    window.addEventListener("notificationsUpdated", handleUpdate);

    const socket = io("http://localhost:4000", { transports: ["websocket"] });

    socket.on("connect", () => {
      socket.emit("join-room", user._id);
      if (user.role === "Admin") {
        socket.emit("join-room", "system-admin-room");
      }
    });

    socket.on("newNotification", () => {
      setUnreadCount(prev => prev + 1);
    });

    socket.on("system-admin-inquiry", (notif) => {
      setUnreadCount(prev => prev + 1);
      const event = new CustomEvent("newInquiryReceived", { detail: notif });
      window.dispatchEvent(event);
    });

    return () => {
      window.removeEventListener("notificationsUpdated", handleUpdate);
      setTimeout(() => socket.disconnect(), 500);
    };
  }, [user]);

  return { unreadCount, setUnreadCount };
};
