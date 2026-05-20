import React, { useState, useEffect } from "react";
import { 
  FaChartPie, FaUsers, FaFileAlt, FaUserEdit, 
  FaBell, FaCog, FaHistory, FaSignOutAlt,
  FaBars, FaSearch, FaUserShield, FaCheckCircle, FaClock,
  FaDollarSign, FaTimes, FaEnvelope
} from "react-icons/fa";
import { logoutUser } from "../../../services/api/auth/api";
import AdminDashboardHome from "../../../components/dashboard/chief-editor/AdminDashboardHome";
import AdminUserManagement from "../../../components/dashboard/admin/role-management/AdminUserManagement";
import PaperManagement from "../../../components/dashboard/chief-editor/PaperManagement";
import ActivityLogs from "../../../components/dashboard/chief-editor/ActivityLogs";
import AdminSettings from "../../../components/dashboard/chief-editor/AdminSettings";
import ContactMessages from "../../../components/dashboard/chief-editor/ContactMessages";
import ReviewMonitoring from "../../../components/dashboard/chief-editor/ReviewMonitoring";
import AdminPaymentManagement from "../../../components/dashboard/admin/AdminPaymentManagement";
import { io } from "socket.io-client";
import NotificationBell from "../../../components/common/NotificationBell";
import Swal from "sweetalert2";
import { SERVER_URL } from "../../../services/config";

import Messages from "../common/Messages";
import { useNotifications } from "../../../hooks/useNotifications";

const AdminDashboardSystem = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const user = JSON.parse(localStorage.getItem('user') || "{}");
  const { unreadCount } = useNotifications(user);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);

    const handleInquiry = (e) => {
      const data = e.detail;
      Swal.fire({
        title: "New System Inquiry!",
        text: data.message,
        icon: "info",
        toast: true,
        position: "top-end",
        timer: 5000,
        showConfirmButton: false,
        timerProgressBar: true
      });
    };

    window.addEventListener("newInquiryReceived", handleInquiry);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener("newInquiryReceived", handleInquiry);
    };
  }, []);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: FaChartPie },
    { id: "users", label: "User Management", icon: FaUsers },
    { id: "submissions", label: "Papers Management", icon: FaFileAlt },
    { id: "payments", label: "Payment Management", icon: FaDollarSign },
    { id: "reviews", label: "Review Monitoring", icon: FaClock },
    { id: "messages", label: "Messages", icon: FaBell, badge: unreadCount },
    { id: "inquiries", label: "User Inquiries", icon: FaEnvelope },
    { id: "logs", label: "Activity Logs", icon: FaHistory },
    // { id: "settings", label: "Platform Settings", icon: FaCog },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard": return <AdminDashboardHome />;
      case "users": return <AdminUserManagement />;
      case "submissions": return <PaperManagement />;
      case "payments": return <AdminPaymentManagement />;
      case "reviews": return <ReviewMonitoring />;
      case "messages": return <Messages />;
      case "inquiries": return <ContactMessages />;
      case "logs": return <ActivityLogs />;
      case "settings": return <AdminSettings />;
      default: return <AdminDashboardHome />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden relative">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 bg-[#020617] text-white transition-all duration-300 ease-in-out
        ${sidebarOpen ? "w-[260px] md:w-72 translate-x-0" : "w-72 -translate-x-full lg:w-20 lg:translate-x-0"} 
        flex flex-col shadow-2xl z-50
      `}>
        <div className="p-4 lg:p-6 flex items-center justify-between border-b border-white/5">
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">
                  <FaUserShield className="text-white text-lg lg:text-xl" />
              </div>
              <span className={`font-black text-lg lg:text-xl tracking-tighter uppercase italic transition-all duration-300 ${!sidebarOpen && "lg:hidden"}`}>
                Admin<span className="text-blue-500">System</span>
              </span>
           </div>
           
           {/* Mobile Close Toggle */}
            <button 
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
            >
                <FaTimes />
            </button>
        </div>

        <nav className="flex-1 px-3 lg:px-4 py-4 lg:py-8 space-y-1 lg:space-y-2 overflow-y-auto custom-scrollbar">
           {navItems.map(item => (
             <button
               key={item.id}
               onClick={() => {
                 setActiveSection(item.id);
                 if (window.innerWidth < 1024) setSidebarOpen(false);
               }}
               className={`w-full flex items-center gap-3 lg:gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-xl lg:rounded-2xl transition-all duration-200 group ${activeSection === item.id ? "bg-blue-600 text-white shadow-xl shadow-blue-600/20" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}
             >
                <item.icon className={`${activeSection === item.id ? "scale-110" : "group-hover:scale-110"} transition-transform text-lg lg:text-xl`} />
                {(sidebarOpen || !sidebarOpen) && (
                  <>
                    <span className={`font-bold text-xs lg:text-sm tracking-wide flex-1 text-left whitespace-nowrap transition-all duration-300 ${!sidebarOpen && "lg:hidden"}`}>
                      {item.label}
                    </span>
                    {item.badge > 0 && (
                      <span className={`bg-rose-500 text-white text-[9px] lg:text-[10px] px-1.5 lg:px-2 py-0.5 rounded-full font-black transition-all duration-300 ${!sidebarOpen && "lg:hidden"}`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
             </button>
           ))}
        </nav>

        <div className="p-3 lg:p-4 border-t border-slate-800">
          <button 
            onClick={logoutUser}
            className={`w-full flex items-center gap-3 lg:gap-4 px-3 lg:px-4 py-3 lg:py-4 text-rose-400 hover:bg-rose-500/10 rounded-xl lg:rounded-2xl transition-colors font-bold uppercase tracking-widest text-[10px] lg:text-xs`}
          >
             <FaSignOutAlt className="text-lg lg:text-xl" />
             {(sidebarOpen || !sidebarOpen) && (
               <span className={`transition-all duration-300 ${!sidebarOpen && "lg:hidden"}`}>Logout System</span>
             )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#f8fafc] h-full overflow-hidden">
        <header className="h-16 lg:h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
           <div className="flex items-center gap-3 lg:gap-4">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 lg:p-2.5 bg-gray-50 text-gray-400 hover:text-blue-600 rounded-xl hover:bg-blue-50 transition-all border border-gray-100"
              >
                 <FaBars className="text-sm lg:text-base" />
              </button>
              <div className="relative group hidden sm:block">
                 <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-500 transition-colors" />
                 <input 
                  type="text" 
                  placeholder="Universal search..."
                  className="bg-gray-50 border-0 rounded-2xl py-2 lg:py-2.5 pl-11 lg:pl-12 pr-6 text-xs lg:text-sm font-medium w-48 lg:w-64 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                 />
              </div>
           </div>

           <div className="flex items-center gap-4 lg:gap-6">
              <NotificationBell user={user} />
              <div className="flex items-center gap-2 lg:gap-3">
                 <div className="text-right hidden md:block">
                    <p className="text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Journal Administrator</p>
                    <p className="text-xs lg:text-sm font-bold text-gray-800 mt-1">System Master</p>
                 </div>
                 <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden border-2 border-white shadow-sm ring-1 ring-gray-100">
                    <img src="https://ui-avatars.com/api/?name=Admin+System&background=020617&color=fff" alt="admin" />
                 </div>
              </div>
           </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-10 overflow-y-auto scroll-smooth bg-[#f8fafc]">
           <div className="max-w-[1600px] mx-auto">
              {renderContent()}
           </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardSystem;
