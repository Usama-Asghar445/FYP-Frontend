import React, { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../../../services/config";
import { FaHistory, FaUserShield, FaPaperPlane, FaEdit, FaTrash } from "react-icons/fa";

const formatDate = (dateString) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date(dateString));
};

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/editor-in-chief/activity-logs`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
        });
        if (res.data.success) {
          setLogs(res.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch activity logs", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const getActionIcon = (action) => {
    if (action.includes("Blocked") || action.includes("Unblocked")) return <FaUserShield className="text-amber-500" />;
    if (action.includes("Deleted")) return <FaTrash className="text-rose-500" />;
    if (action.includes("Role")) return <FaEdit className="text-blue-500" />;
    return <FaHistory className="text-gray-400" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <div className="px-1 min-w-max">
        <h2 className="text-xl lg:text-3xl font-black text-gray-900 tracking-tighter uppercase whitespace-normal">Activity <span className="text-blue-600">Logs</span></h2>
        <p className="text-gray-400 font-bold text-[10px] lg:text-sm uppercase tracking-widest mt-1 italic">Audit trail of administrative actions</p>
      </div>

      <div className="bg-white rounded-2xl lg:rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[1000px] lg:min-w-0">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-5 lg:px-6 py-4 lg:py-5 font-black text-gray-400 uppercase tracking-widest text-[9px] lg:text-[10px]">Action</th>
                <th className="px-5 lg:px-6 py-4 lg:py-5 font-black text-gray-400 uppercase tracking-widest text-[9px] lg:text-[10px]">Source</th>
                <th className="px-5 lg:px-6 py-4 lg:py-5 font-black text-gray-400 uppercase tracking-widest text-[9px] lg:text-[10px]">Details</th>
                <th className="px-5 lg:px-6 py-4 lg:py-5 font-black text-gray-400 uppercase tracking-widest text-[9px] lg:text-[10px]">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {logs.length > 0 ? (
                logs.map((log) => (
                  <tr key={log._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-5 lg:px-6 py-4 lg:py-5">
                      <div className="flex items-center gap-2 lg:gap-3">
                        <div className="p-1.5 lg:p-2 bg-gray-50 rounded-lg shrink-0">
                          {getActionIcon(log.action)}
                        </div>
                        <span className="font-bold text-gray-800 text-xs lg:text-sm uppercase tracking-tight">{log.action}</span>
                      </div>
                    </td>
                    <td className="px-5 lg:px-6 py-4 lg:py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-600 text-[11px] lg:text-xs">
                          {log.adminId ? `${log.adminId.firstName} ${log.adminId.lastName}` : "System"}
                        </span>
                        <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">
                          {log.targetType}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 lg:px-6 py-4 lg:py-5">
                      <p className="text-[11px] lg:text-sm text-gray-500 font-medium line-clamp-1 max-w-[200px] lg:max-w-xs">{log.details}</p>
                    </td>
                    <td className="px-5 lg:px-6 py-4 lg:py-5">
                      <span className="text-[10px] lg:text-xs font-black text-gray-400 uppercase">
                        {formatDate(log.createdAt)}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-12 lg:py-20 text-center text-gray-400 font-black uppercase tracking-widest text-[10px] lg:text-xs italic">
                    No activity logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;
