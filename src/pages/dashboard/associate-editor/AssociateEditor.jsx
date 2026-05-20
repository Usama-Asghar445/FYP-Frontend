import { useState } from "react";
import {
  FaFileAlt,
  FaHome,
  FaCog,
  FaCheckCircle,
  FaUsers,
  FaGavel,
  FaEnvelope,
  FaChartBar,
} from "react-icons/fa";
import { MdDashboard, MdRateReview } from "react-icons/md";
import ContactUs from "../../contact/ContactUs";
import BlockedOverlay from "../../../components/common/BlockedOverlay";

import Sidebar from "../../../components/layout/Sidebar";
import TopBar from "../../../components/layout/TopBar";
import { useGetUser } from "../../../hooks/auth/useGetUser";

import Messages from "../common/Messages";
import { useNotifications } from "../../../hooks/useNotifications";
import AssignedPapersAE from "../../../components/dashboard/associate-editor/AssignedPapersLayout";
import DecisionHistory from "../../../components/dashboard/associate-editor/DecisionHistory";

function AssociateEditor() {
  const { user, loading: userLoading } = useGetUser();
  const { unreadCount } = useNotifications(user);

  // NAV ITEMS
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: FaHome },
    // { id: "assignedPapers", label: "Assigned Papers", icon: FaFileAlt },
    // { id: "reviewManagement", label: "Review Management", icon: MdRateReview },
    { id: "reviewers", label: "Manage Reviewers", icon: FaUsers },
    // { id: "recommendations", label: "My Recommendations", icon: FaCheckCircle },
    { id: "decisions", label: "Decision History", icon: FaGavel },
    { id: "messages", label: "Messages", icon: FaEnvelope, badge: unreadCount },
    // { id: "statistics", label: "Performance Stats", icon: FaChartBar },
    // { id: "settings", label: "Profile Settings", icon: FaCog },
    { id: "contact", label: "Contact Us", icon: FaEnvelope },
  ];

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");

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
        <div className="flex-1 bg-gray-50 p-3 sm:p-5 lg:p-6 overflow-y-auto">
          {user && !user.isActive && activeSection !== "contact" ? (
            <BlockedOverlay />
          ) : activeSection === "contact" ? (
            <ContactUs />
          ) : activeSection === "messages" ? (
            <Messages user={user} />
          ) : activeSection === "decisions" ? (
            <DecisionHistory user={user} />
          ) : activeSection === "dashboard" ? (
            <AssignedPapersAE user={user} view="dashboard" />
          ) : [
              "assignedPapers", 
              "reviewManagement", 
              "reviewers"
            ].includes(activeSection) ? (
            <AssignedPapersAE user={user} view="reviewers" />
          ) : (
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 text-center text-gray-400">
               <h2 className="text-xl sm:text-2xl font-bold mb-2">Section Under Development</h2>
               <p className="tracking-tight text-[10px] sm:text-xs font-bold">{activeSection}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AssociateEditor;
