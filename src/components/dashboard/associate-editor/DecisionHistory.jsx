import React, { useState, useEffect } from "react";
import { 
  FaHistory, FaCheckCircle, FaTimesCircle, FaExclamationCircle, 
  FaSpinner, FaEye, FaCommentDots, FaClock 
} from "react-icons/fa";
import { getPapers } from "../../../services/api/paper/api";
import { showError } from "../../../utils/swal";
import MessagingSystem from "../../common/MessagingSystem";

const DecisionHistory = ({ user }) => {
  const [decisions, setDecisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChatPaper, setSelectedChatPaper] = useState(null);

  useEffect(() => {
    fetchDecisions();
  }, []);

  const fetchDecisions = async () => {
    try {
      setLoading(true);
      const res = await getPapers();
      if (res.success) {
        // Filter papers that have an AE recommendation OR are in Revision status
        const filtered = res.data.filter(p => 
          p.aeRecommendation?.status || 
          p.status.toLowerCase().includes("revision") ||
          p.status === "Resubmitted"
        );
        setDecisions(filtered);
      }
    } catch (error) {
      showError("Failed to fetch decision history");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    if (status?.toLowerCase().includes("revision") || status === "Revise") {
      return <FaExclamationCircle className="text-amber-500" />;
    }
    switch (status) {
      case "Accepted": return <FaCheckCircle className="text-emerald-500" />;
      case "Rejected": return <FaTimesCircle className="text-rose-500" />;
      default: return <FaClock className="text-gray-400" />;
    }
  };

  const getDecisionStatus = (paper) => {
    if (paper.aeRecommendation?.status) return paper.aeRecommendation.status;
    if (paper.status.toLowerCase().includes("revision")) return "Revision Requested";
    return paper.status;
  };

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-700">
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 border border-gray-100 shadow-sm">
        <h2 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 tracking-tight">Decision History</h2>
        <p className="text-gray-400 text-[10px] sm:text-[11px] font-bold tracking-tight mt-0.5 sm:mt-1">Review your past recommendations and discussions</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="bg-white p-12 sm:p-20 rounded-2xl sm:rounded-3xl border border-gray-100 text-center flex flex-col items-center">
            <FaSpinner className="animate-spin text-blue-600 mb-4 h-6 w-6 sm:h-8 sm:w-8" />
            <p className="text-gray-400 font-bold tracking-tight text-[10px] sm:text-xs">Loading history...</p>
          </div>
        ) : decisions.length === 0 ? (
          <div className="bg-white p-12 sm:p-20 rounded-2xl sm:rounded-3xl border border-gray-100 text-center flex flex-col items-center">
            <FaHistory className="text-gray-200 mb-4 h-8 w-8 sm:h-10 sm:w-10" />
            <p className="text-gray-400 font-bold tracking-tight text-[10px] sm:text-xs">No decisions recorded yet</p>
          </div>
        ) : (
          decisions.map((paper) => (
            <div key={paper._id} className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-500 group">
              <div className="p-4 sm:p-5 lg:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="px-2 py-0.5 sm:px-3 sm:py-1 bg-gray-50 text-gray-400 rounded-lg text-[8px] sm:text-[9px] font-black italic">ID: {paper._id.slice(-6).toUpperCase()}</span>
                    <span className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-black text-gray-500 bg-gray-50 px-2 py-0.5 sm:px-3 sm:py-1 rounded-lg">
                       {getStatusIcon(getDecisionStatus(paper))}
                       Action: {getDecisionStatus(paper)}
                    </span>
                  </div>
                  <h3 className="text-[13px] sm:text-base font-bold text-gray-800 group-hover:text-blue-600 transition-colors truncate">{paper.paperDetails.title}</h3>
                  <p className="text-[11px] sm:text-xs text-gray-500 italic line-clamp-2">
                    "{paper.aeRecommendation?.comments || "Revision request and feedback discussed in real-time discussion."}"
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 text-[8px] sm:text-[9px] font-black text-gray-400 tracking-tight">
                     <span>Submitted: {new Date(paper.aeRecommendation?.date || paper.updatedAt).toLocaleDateString()}</span>
                     <span>Status: {paper.status}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setSelectedChatPaper(paper)}
                    className="w-full md:w-auto p-3 sm:p-4 bg-blue-50 text-blue-600 rounded-xl sm:rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-sm flex items-center justify-center gap-2 font-bold text-[10px] sm:text-xs tracking-tight"
                  >
                    <FaCommentDots /> Discussion
                  </button>
                </div>
              </div>
              
              {/* Detailed Real-time Discussion Section (If selected) */}
              {selectedChatPaper?._id === paper._id && (
                <div className="border-t border-gray-50 bg-gray-50/30 h-[400px] animate-in slide-in-from-top duration-500">
                  <MessagingSystem 
                    paperId={paper._id}
                    currentUser={user}
                    receiverId={paper.userId} // Usually AE wants to see conversation with Author/Editor context
                    contextRole="Associate Editor History"
                  />
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {selectedChatPaper && (
        <div className="fixed bottom-8 right-8 z-50">
           <button 
            onClick={() => setSelectedChatPaper(null)}
            className="px-4 py-2 sm:px-6 sm:py-3 bg-rose-600 text-white rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-xs tracking-tight shadow-2xl hover:bg-rose-700 transition-all flex items-center gap-2"
           >
              Close Active Chat
           </button>
        </div>
      )}
    </div>
  );
};

export default DecisionHistory;
