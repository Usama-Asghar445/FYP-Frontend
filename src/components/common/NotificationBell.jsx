import React, { useState, useEffect, useRef } from "react";
import { FaBell, FaClock, FaCheckCircle, FaExclamationTriangle, FaTrash, FaEnvelopeOpenText, FaGavel } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { fetchNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "../../services/api/notification/notificationApi";
import { io } from "socket.io-client";

const NotificationBell = ({ user }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const loadNotifs = async () => {
    try {
      const res = await fetchNotifications();
      if (res.success) {
        setNotifications(res.data);
        setUnreadCount(res.unreadCount);
      }
    } catch (err) {
      console.error("Notif Error:", err);
    }
  };

  useEffect(() => {
    loadNotifs();

    // Socket.io initialization
    const socket = io("http://localhost:4000"); // Use your backend URL
    
    if (user && user._id) {
      socket.on("connect", () => {
        socket.emit("join-room", user._id);
        if (["Editor in Chief", "Admin"].includes(user.role)) {
            socket.emit("join-room", "admin-room");
        }
      });

      socket.on("newNotification", (notif) => {
        setNotifications(prev => [notif, ...prev].slice(0, 10));
        setUnreadCount(prev => prev + 1);
      });

      socket.on("newAdminNotification", (notif) => {
        // If user is already the recipient, ignore to avoid double count
        if (notif.userId !== user._id) {
            setNotifications(prev => [notif, ...prev].slice(0, 10));
            setUnreadCount(prev => prev + 1);
        }
      });
    }

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      socket.disconnect();
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [user]);

  const handleNotifClick = async (notif) => {
    if (!notif.isRead) {
      await markNotificationAsRead(notif._id);
      setNotifications(prev => prev.map(n => n._id === notif._id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
    setShowDropdown(false);
    if (notif.actionUrl) navigate(notif.actionUrl);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative p-2.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all duration-300"
      >
        <FaBell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-5 h-5 bg-rose-500 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white animate-bounce">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className="fixed sm:absolute right-4 sm:right-0 mt-3 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden z-[100] animate-in slide-in-from-top-2 duration-300">
          <div className="p-5 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
            <h4 className="font-black text-gray-900 text-sm uppercase tracking-tighter">Notifications</h4>
            <span className="text-[10px] px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full font-black">
              {unreadCount} NEW
            </span>
          </div>

          <div className="max-h-[400px] overflow-y-auto divide-y divide-gray-50">
            {notifications.length > 0 ? (
              notifications.map((notif) => (
                <div
                  key={notif._id}
                  onClick={() => handleNotifClick(notif)}
                  className={`p-5 flex gap-4 cursor-pointer hover:bg-gray-50 transition-colors ${!notif.isRead ? "bg-blue-50/20" : ""}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    !notif.isRead ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-400"
                  }`}>
                    {notif.type === "CONTACT_MESSAGE" ? <FaEnvelopeOpenText /> : notif.type === "PAPER_REVIEWED" ? <FaGavel /> : notif.type.includes("PAPER") ? <FaCheckCircle /> : <FaBell />}
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <p className={`text-sm font-bold ${notif.isRead ? "text-gray-600" : "text-gray-900"}`}>
                      {notif.title}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {notif.message}
                    </p>
                    <p className="text-[9px] text-gray-400 font-bold uppercase pt-1">
                      {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center space-y-3">
                <FaBell className="mx-auto text-4xl text-gray-100" />
                <p className="text-sm font-medium text-gray-400 italic">Everything is up to date.</p>
              </div>
            )}
          </div>

          <button 
            onClick={async () => {
              try {
                await markAllNotificationsAsRead();
                setNotifications([]);
                setUnreadCount(0);
                setShowDropdown(false);
              } catch (err) {
                console.error("Clear Notif Error:", err);
              }
            }}
            className="w-full p-4 text-center text-[10px] font-black text-rose-600 hover:bg-rose-50 border-t border-gray-50 uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
          >
            <FaTrash className="text-[8px]" /> Clear Notifications
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
