import React, { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../../../services/config";
import {
  FaUsers,
  FaFileAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaArrowUp,
  FaChartBar,
} from "react-icons/fa";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AdminDashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/editor-in-chief/dashboard-stats`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
        });
        if (res.data.success) {
          setStats(res.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers || 0, icon: FaUsers, color: "bg-blue-500", shadow: "shadow-blue-200" },
    { label: "Authors", value: stats?.users?.author || 0, icon: FaUsers, color: "bg-indigo-500", shadow: "shadow-indigo-200" },
    { label: "Reviewers", value: stats?.users?.reviewer || 0, icon: FaUsers, color: "bg-purple-500", shadow: "shadow-purple-200" },
    { label: "Total Submissions", value: stats?.totalPapers || 0, icon: FaFileAlt, color: "bg-emerald-500", shadow: "shadow-emerald-200" },
    { label: "Accepted Papers", value: stats?.papers?.accepted || 0, icon: FaCheckCircle, color: "bg-green-500", shadow: "shadow-green-200" },
    { label: "Rejected Papers", value: stats?.papers?.rejected || 0, icon: FaTimesCircle, color: "bg-rose-500", shadow: "shadow-rose-200" },
    { label: "Submitted Papers", value: stats?.papers?.submitted || 0, icon: FaClock, color: "bg-amber-500", shadow: "shadow-amber-200" },
    { label: "Completed Reviews", value: stats?.reviewsCompleted || 0, icon: FaArrowUp, color: "bg-cyan-500", shadow: "shadow-cyan-200" },
  ];

  // Chart Data
  const paperData = {
    labels: ["Submitted", "Accepted", "Rejected", "Under Review"],
    datasets: [
      {
        label: "Submissions by Status",
        data: [
          stats?.papers?.submitted || 0,
          stats?.papers?.accepted || 0,
          stats?.papers?.rejected || 0,
          stats?.papers?.underreview || 0,
        ],
        backgroundColor: [
          "rgba(245, 158, 11, 0.6)",
          "rgba(16, 185, 129, 0.6)",
          "rgba(244, 63, 94, 0.6)",
          "rgba(59, 130, 246, 0.6)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const userData = {
    labels: ["Authors", "Reviewers", "Editors", "Others"],
    datasets: [
      {
        data: [
          stats?.users?.author || 0,
          stats?.users?.reviewer || 0,
          stats?.users?.editor || 0,
          (stats?.totalUsers || 0) - (stats?.users?.author || 0) - (stats?.users?.reviewer || 0) - (stats?.users?.editor || 0),
        ],
        backgroundColor: [
          "#1115d8ff",
          "#b6dd4bff",
          "#4ad645ff",
          "#c78db6ff",
        ],
        hoverOffset: 4,
      },
    ],
  };

  return (
    <div className="space-y-6 lg:space-y-10 animate-in fade-in duration-500">
      <div className="px-1 lg:px-0 min-w-max">
        <h2 className="text-xl lg:text-3xl font-black text-gray-900 tracking-tighter uppercase whitespace-normal"> <span className="text-blue-600">Overview</span></h2>
        <p className="text-gray-400 font-bold text-[10px] lg:text-base uppercase tracking-widest italic mt-1">Real-time platform insights & analytics</p>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statCards.map((card, idx) => (
          <div key={idx} className={`bg-white rounded-2xl lg:rounded-3xl p-4 lg:p-6 border border-gray-100 shadow-xl ${card.shadow} hover:scale-[1.02] transition-transform duration-300`}>
            <div className="flex items-center justify-between mb-4 lg:mb-6">
              <div className={`${card.color} p-3 lg:p-4 rounded-xl lg:rounded-2xl text-white shadow-lg`}>
                <card.icon className="text-sm lg:text-xl" />
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{card.label}</span>
                <h3 className="text-lg lg:text-2xl font-black text-gray-900 mt-1">{card.value}</h3>
              </div>
            </div>
            <div className="h-1 w-full bg-gray-50 rounded-full overflow-hidden">
               <div className={`${card.color} h-full w-[70%] rounded-full`}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="bg-white p-6 lg:p-8 rounded-2xl lg:rounded-3xl border border-gray-100 shadow-sm">
           <div className="flex items-center gap-3 mb-6 lg:mb-8">
            <FaUsers className="text-purple-600 text-sm lg:text-base" />
            <h3 className="font-black text-gray-800 tracking-tighter uppercase text-xs lg:text-base">User Distribution</h3>
          </div>
          <div className="h-48 lg:h-64 flex items-center justify-center">
            <Pie data={userData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardHome;
