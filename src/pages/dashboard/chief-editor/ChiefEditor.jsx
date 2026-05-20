import {
  FaUserTie,
  FaUserCheck,
  FaCog,
  FaHome,
  FaUsers,
  FaBookOpen,
  FaFileAlt,
  FaBook,
  FaUserEdit,
  FaUserClock,
  FaEnvelope,
  FaHistory,
  FaChartPie
} from "react-icons/fa";


import Sidebar from "../../../components/layout/Sidebar";
import TopBar from "../../../components/layout/TopBar";
import { useGetUser } from "../../../hooks/auth/useGetUser";
import PaperManagement from "../../../components/dashboard/chief-editor/PaperManagement";
import PaymentManagement from "../../../components/dashboard/chief-editor/PaymentManagement";
import PublishedPapers from "../../../components/dashboard/chief-editor/PublishedPapers";

import PendingApplications from "../../../components/dashboard/chief-editor/role-management/PendingApplications";
import UserManagement from "../../../components/dashboard/chief-editor/role-management/UserManagement";
import RoleList from "../../../components/dashboard/chief-editor/role-management/RoleList";
import HomeSection from "../../../components/dashboard/HomeSection";
import AdminDashboardHome from "../../../components/dashboard/chief-editor/AdminDashboardHome";
import ContactUs from "../../contact/ContactUs";
import ContactMessages from "../../../components/dashboard/chief-editor/ContactMessages";
import ActivityLogs from "../../../components/dashboard/chief-editor/ActivityLogs";
import AdminSettings from "../../../components/dashboard/chief-editor/AdminSettings";
import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import Swal from "sweetalert2";
import BlockedOverlay from "../../../components/common/BlockedOverlay";

// NAV ITEMS
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: FaChartPie },
  { id: "pendingApplications", label: "Pending Applications", icon: FaUserClock },
  { id: "userManagement", label: "Users Management", icon: FaUsers },
  { id: "papers", label: "Paper Management", icon: FaFileAlt },
  { id: "published", label: "Published Papers", icon: FaBook },
  { id: "logs", label: "Activity Logs", icon: FaHistory },
  // { id: "contact", label: "Support Chat", icon: FaEnvelope },
  // { id: "settings", label: "Platform Settings", icon: FaCog },
];

function ChiefEditor() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");



  const { user, loading: userLoading } = useGetUser();

  const renderContent = () => {
    if (user && !user.isActive && activeSection !== "contact") {
      return <BlockedOverlay />;
    }

    switch (activeSection) {
      case "dashboard":
        return <AdminDashboardHome />;
      case "papers":
        return <PaperManagement />;
      case "payments":
        return <PaymentManagement />;
      case "published":
        return <PublishedPapers />;
      case "pendingApplications":
        return <PendingApplications />;
      case "userManagement":
        return <UserManagement />;
      case "contact":
        return <ContactUs />;
      case "inquiries":
      case "logs":
        return <ActivityLogs />;
      case "settings":
        return <AdminSettings />;
      default:
        return (
          <div className="flex flex-col items-center justify-center p-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
             <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-4 transform rotate-12">
                <FaCog className="w-8 h-8" />
             </div>
             <h3 className="text-gray-600 font-bold uppercase tracking-widest text-sm">{activeSection}</h3>
             <p className="text-gray-400 text-xs mt-2 italic font-medium">This section is currently under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        navItems={navItems}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
      />

      {/* Main Layout */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          sidebarOpen ? "lg:ml-64" : "lg:ml-[72px]"
        }`}
      >
        {/* Top Bar */}
        <TopBar
          activeSection={activeSection}
          onMenuClick={() => setMobileSidebarOpen(true)}
          user={user}
          userLoading={userLoading}
        />

        {/* Main Content Area */}
        <div className="flex-1 bg-gray-50 overflow-y-auto w-full">
          <main className="p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto min-h-[calc(100vh-80px)]">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 lg:p-8 min-h-[calc(100vh-140px)]">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default ChiefEditor;