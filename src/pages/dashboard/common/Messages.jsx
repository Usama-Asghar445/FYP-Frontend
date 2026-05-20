import React, { useState, useEffect } from "react";
import { 
  FaBell, FaCheck, FaTrash, FaExternalLinkAlt, 
  FaFileAlt, FaUserPlus, FaExclamationTriangle, FaClock,
  FaWallet, FaEnvelopeOpenText, FaGavel
} from "react-icons/fa";
import { 
  fetchNotifications, markNotificationAsRead, markAllNotificationsAsRead,
  deleteNotification, deleteAllNotifications 
} from "../../../services/api/notification/notificationApi";
import { showError, showSuccess } from "../../../utils/swal";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:4000";

const Messages = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const navigate = useNavigate();

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const res = await fetchNotifications();
      if (res.success) {
        setNotifications(res.data);
        setUnreadCount(res.unreadCount);
      }
    } catch (err) {
      showError(err.message || "Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();

    const socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        reconnectionAttempts: 5,
        timeout: 10000
    });
    
    socket.on("connect", () => {
      console.log("Admin Socket Connected");
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      if (userData._id) {
        socket.emit("join-room", userData._id);
        if (["Admin", "Editor in Chief"].includes(userData.role)) {
          socket.emit("join-room", "admin-room");
        }
      }
    });

    socket.on("newNotification", (notif) => {
      setNotifications(prev => [notif, ...prev]);
      setUnreadCount(prev => prev + 1);
    });

    socket.on("newAdminNotification", (notif) => {
      setNotifications(prev => {
        if (prev.find(n => n._id === notif._id)) return prev;
        return [notif, ...prev];
      });
      setUnreadCount(prev => prev + 1);
    });

    return () => {
      if (socket.connected) {
        socket.disconnect();
      }
    };
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await markNotificationAsRead(id);
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
      window.dispatchEvent(new CustomEvent("notificationsUpdated"));
    } catch (err) {
      showError("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNotification(id);
      setNotifications(prev => prev.filter(n => n._id !== id));
      window.dispatchEvent(new CustomEvent("notificationsUpdated"));
      showSuccess("Message removed");
    } catch (err) {
      showError("Failed to delete message");
    }
  };

  const handleClearAll = async () => {
    try {
      await deleteAllNotifications();
      setNotifications([]);
      setUnreadCount(0);
      window.dispatchEvent(new CustomEvent("notificationsUpdated"));
      showSuccess("All messages cleared");
    } catch (err) {
      showError("Failed to clear messages");
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
      window.dispatchEvent(new CustomEvent("notificationsUpdated"));
      showSuccess("All messages marked as read");
    } catch (err) {
      showError("Failed to update messages");
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "PAPER_SUBMITTED": return <FaFileAlt className="text-blue-500" />;
      case "USER_REGISTERED": return <FaUserPlus className="text-emerald-500" />;
      case "SYSTEM_ALERT": return <FaExclamationTriangle className="text-rose-500" />;
      case "CONTACT_MESSAGE": return <FaEnvelopeOpenText className="text-blue-500 animate-pulse" />;
      case "PAYMENT_REQUIRED": return <FaWallet className="text-amber-500 animate-bounce" />;
      case "PAPER_REVIEWED": return <FaGavel className="text-emerald-500" />;
      default: return <FaBell className="text-amber-500" />;
    }
  };

  return (
    <div className="space-y-4 lg:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 sm:gap-4 px-1">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 tracking-tight whitespace-normal">System <span className="text-blue-600">Messages</span></h1>
          <p className="text-gray-400 font-bold text-[10px] sm:text-xs mt-0.5 italic">User alerts & activity feed</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {unreadCount > 0 && (
            <button 
                onClick={handleMarkAllRead}
                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-blue-50 text-blue-600 rounded-xl font-bold text-[10px] sm:text-[11px]  hover:bg-blue-100 transition-all border border-blue-100"
            >
                <FaCheck className="text-[10px]" /> Mark Read
            </button>
            )}
            {notifications.length > 0 && (
            <button 
                onClick={handleClearAll}
                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-rose-50 text-rose-600 rounded-xl font-bold text-[10px] sm:text-[11px] hover:bg-rose-100 transition-all border border-rose-100"
            >
                <FaTrash className="text-[10px]" /> Clear All
            </button>
            )}
        </div>
      </div>

      <div className="bg-white rounded-2xl lg:rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden">
        {loading ? (
          <div className="p-12 lg:p-24 flex flex-col items-center justify-center space-y-4">
             <div className="w-8 h-8 sm:w-10 sm:h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
             <p className="text-gray-400 font-bold text-[10px] sm:text-xs">Processing feed...</p>
          </div>
        ) : notifications.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {notifications.map((notif) => (
              <div 
                key={notif._id}
                className={`p-3 sm:p-5 lg:p-8 flex gap-3 sm:gap-4 lg:gap-6 transition-all group hover:bg-gray-50/50 ${!notif.isRead ? "bg-blue-50/30" : ""}`}
              >
                <div className={`w-9 h-9 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl lg:rounded-2xl flex items-center justify-center text-sm sm:text-base lg:text-xl shrink-0 ${
                  notif.isRead ? "bg-gray-100" : "bg-white border-2 border-blue-100 shadow-sm"
                }`}>
                  {getIcon(notif.type)}
                </div>
                
                <div className="flex-1 space-y-0.5 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`text-xs sm:text-sm lg:text-lg font-black tracking-tight leading-tight shrink truncate ${notif.isRead ? "text-gray-500 font-bold" : "text-gray-900"}`}>
                      {notif.title}
                    </h3>
                    <span className="text-[8px] sm:text-[9px] font-bold text-gray-400 shrink-0 pt-0.5">
                       {new Date(notif.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className={`text-[10px] sm:text-[12px] lg:text-sm leading-relaxed font-medium ${notif.isRead ? "text-gray-400" : "text-gray-600"}`}>
                    {notif.message}
                  </p>
                  
                  <div className="pt-2 lg:pt-3 flex flex-wrap items-center gap-3 lg:gap-4">
                    {!notif.isRead && (
                      <button 
                        onClick={() => handleMarkRead(notif._id)}
                        className="text-[9px] lg:text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-800 underline underline-offset-4 decoration-2"
                      >
                        Accept
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(notif._id)}
                      className="text-[9px] lg:text-[10px] font-black text-rose-400 uppercase tracking-widest hover:text-rose-600"
                    >
                      Delete
                    </button>
                    {notif.type === "PAYMENT_REQUIRED" && (
                      <div className="relative inline-block overflow-hidden shadow-sm rounded-lg lg:rounded-xl">
                        <button className="flex items-center gap-1.5 text-[9px] lg:text-[10px] px-2.5 py-1.5 bg-slate-900 text-rose-500 font-black uppercase tracking-widest hover:bg-black transition-all">
                          <FaWallet className="text-[10px]" /> Screenshot
                        </button>
                        <input 
                          type="file" 
                          accept="image/*"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          onChange={async (e) => {
                             const file = e.target.files[0];
                             if(!file) return;
                             try {
                                const formData = new FormData();
                                formData.append("screenshot", file);
                                const token = localStorage.getItem("authToken");
                                const res = await fetch(`http://localhost:4000/api/v1/paper/submit-payment/${notif.relatedPaperId}`, {
                                   method: "POST",
                                   body: formData,
                                   headers: { "Authorization": `Bearer ${token}` }
                                });
                                const data = await res.json();
                                if(res.ok && data.success) { showSuccess("Proof uploaded"); handleMarkRead(notif._id); }
                                else { showError(data.message || "Upload failed"); }
                             } catch(err) { showError("Error uploading proof"); }
                          }}
                        />
                      </div>
                    )}
                    {notif.actionUrl && notif.type !== "PAYMENT_REQUIRED" && (
                      <button 
                        onClick={() => navigate(notif.actionUrl)}
                        className="flex items-center gap-1 text-[9px] lg:text-[10px] font-black text-gray-400 hover:text-blue-600 transition-colors uppercase tracking-widest"
                      >
                        {/* <FaExternalLinkAlt className="text-[8px]" /> Details */}
                      </button>
                    )}
                  </div>
                </div>

                {!notif.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 lg:mt-4 shrink-0"></div>}
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 lg:p-32 flex flex-col items-center justify-center text-center space-y-4 lg:space-y-6">
             <div className="w-14 h-14 lg:w-24 lg:h-24 bg-gray-50 rounded-2xl lg:rounded-[2.5rem] flex items-center justify-center text-2xl lg:text-4xl text-gray-200">
                <FaBell className="opacity-50" />
             </div>
             <div className="space-y-1">
                <h3 className="text-lg lg:text-xl font-black text-slate-800 uppercase tracking-tighter italic">All Caught Up</h3>
                <p className="text-gray-400 font-bold text-[10px] lg:text-sm uppercase tracking-widest opacity-60">No pending messages</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
