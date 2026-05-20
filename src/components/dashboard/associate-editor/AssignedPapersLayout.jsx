import React, { useState, useEffect } from "react";
import {
  FaFileAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaEnvelopeOpenText,
  FaEye,
  FaUserTag,
  FaGavel,
  FaSpinner,
  FaHistory,
  FaDownload,
  FaCommentDots,
  FaTimes,
  FaBell,
  FaUserCheck,
} from "react-icons/fa";
import {
  getPapers,
  aeRecommendation,
  checkPlagiarism,
  requestRevision,
} from "../../../services/api/paper/api";
import { showError, showSuccess } from "../../../utils/swal";
import PaperDetailsModal from "../../dashboard/chief-editor/PaperDetailsModal";
import AssignReviewerModal from "../editor/AssignReviewerModal";
import PlagiarismReportModal from "../editor/PlagiarismReportModal";
import MessagingSystem from "../../common/MessagingSystem";
import Swal from "sweetalert2";

const AssignedPapersAE = ({ user, view = "dashboard" }) => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [chatPaper, setChatPaper] = useState(null);
  const [chatReceiver, setChatReceiver] = useState(null);
  const [paperToAssign, setPaperToAssign] = useState(null);
  const [checkingPlagiarism, setCheckingPlagiarism] = useState(null);
  const [viewingPlagiarism, setViewingPlagiarism] = useState(null);

  useEffect(() => {
    fetchPapers();
  }, []);

  const fetchPapers = async () => {
    try {
      setLoading(true);
      const res = await getPapers();
      if (res.success) {
        setPapers(res.data);
      }
    } catch (error) {
      showError(error.message || "Failed to load papers");
    } finally {
      setLoading(false);
    }
  };

  const handleRecommendation = async (paper) => {
    const { value: formValues } = await Swal.fire({
      title: "Submit Recommendation to Editor",
      html:
        '<select id="ae-recom-status" class="swal2-input">' +
        '<option value="Accepted">Accept</option>' +
        '<option value="Rejected">Reject</option>' +
        '<option value="Revise">Request Revision</option>' +
        "</select>" +
        '<textarea id="ae-recom-comments" class="swal2-textarea" placeholder="Provide detailed feedback for the Field Editor..."></textarea>',
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Submit to Editor",
      preConfirm: () => {
        return {
          status: document.getElementById("ae-recom-status").value,
          comments: document.getElementById("ae-recom-comments").value,
        };
      },
    });

    if (formValues) {
      try {
        await aeRecommendation(paper._id, { recommendation: formValues });
        showSuccess("Recommendation sent to Field Editor!");
        fetchPapers();
      } catch (error) {
        showError(error.message || "Failed to submit recommendation");
      }
    }
  };

  const handleCheckPlagiarism = async (paperId) => {
    setCheckingPlagiarism(paperId);
    try {
      await checkPlagiarism(paperId);
      showSuccess("Plagiarism check completed!");
      fetchPapers();
    } catch (error) {
      showError(error.message || "Plagiarism check failed");
    } finally {
      setCheckingPlagiarism(null);
    }
  };

  const handleRequestRevision = async (paper) => {
    const { value: notes } = await Swal.fire({
      title: "Message to Author for Revision",
      input: "textarea",
      inputLabel: "What should the author update?",
      inputPlaceholder: "Type your message here...",
      inputAttributes: { "aria-label": "Type your message here" },
      showCancelButton: true,
    });

    if (notes) {
      try {
        await requestRevision(paper._id, { notes });
        showSuccess("Message sent and Paper status updated!");
        fetchPapers();
      } catch (error) {
        showError(error.message || "Failed to send revision request");
      }
    }
  };

  const filteredPapers = papers.filter((p) =>
    p.paperDetails.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getPlagiarismBadge = (plagiarism, paper) => {
    if (!plagiarism || plagiarism.status === "Not Checked") {
      return (
        <span className="text-[10px] sm:text-xs text-gray-400 italic">
          {" "}
          Checked by Editor
        </span>
      );
    }
    const colors = {
      Low: "bg-emerald-50 text-emerald-600 border-emerald-100",
      Medium: "bg-amber-50 text-amber-600 border-amber-100",
      High: "bg-rose-50 text-rose-600 border-rose-100",
    };
    return (
      <div
        onClick={() => setViewingPlagiarism(paper)}
        className={`flex flex-col items-center px-2 py-1 rounded-lg border ${
          colors[plagiarism.status]
        } cursor-pointer hover:opacity-80 transition-opacity`}
      >
        <span className="text-[10px] font-black leading-none">
          {plagiarism.score}%
        </span>
        <span className="text-[8px] font-bold uppercase tracking-tighter">
          ({plagiarism.status})
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 border border-gray-100 shadow-sm">
        <h2 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 tracking-tight">
          Decision History
        </h2>
        <p className="text-gray-400 text-[10px] sm:text-[11px] font-bold tracking-tight mt-0.5 sm:mt-1">
          Review your past recommendations and discussions
        </p>
      </div>
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[60vh]">
        <div className="p-4 sm:p-5 lg:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 tracking-tight">
              Assigned Submissions
            </h2>
            <p className="text-gray-400 text-[10px] sm:text-[11px] font-bold tracking-tight mt-0.5 sm:mt-1">
              Manage reviews and provide recommendations
            </p>
          </div>
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 sm:px-5 py-2 sm:py-3 bg-gray-50 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-bold border-transparent focus:bg-white focus:border-blue-200 transition-all outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-y border-gray-100">
                <th className="px-3 sm:px-5 py-3 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-3 sm:px-5 py-3 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider">
                  Version
                </th>
                <th className="px-3 sm:px-5 py-3 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider">
                  Author
                </th>
                <th className="px-3 sm:px-5 py-3 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-3 sm:px-5 py-3 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">
                  Plagiarism
                </th>
                {view === "reviewers" && (
                  <th className="px-3 sm:px-5 py-3 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider">
                    Reviewers
                  </th>
                )}
                <th className="px-3 sm:px-5 py-3 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={view === "reviewers" ? 6 : 5}
                    className="px-5 py-32 text-center text-gray-400 font-bold uppercase tracking-widest text-xs"
                  >
                    <FaSpinner className="animate-spin inline mr-2 h-4 w-4" />{" "}
                    Fetching assigned papers...
                  </td>
                </tr>
              ) : filteredPapers.length === 0 ? (
                <tr>
                  <td
                    colSpan={view === "reviewers" ? 6 : 5}
                    className="px-5 py-32 text-center text-gray-300 italic"
                  >
                    No assigned papers found
                  </td>
                </tr>
              ) : (
                filteredPapers.map((paper) => (
                  <React.Fragment key={paper._id}>
                    <tr
                      className={`hover:bg-blue-50/30 transition-colors border-l-4 border-transparent hover:border-blue-500 ${
                        view === "reviewers" ? "bg-white" : ""
                      }`}
                    >
                      <td className="px-3 sm:px-5 py-3 sm:py-5">
                        <div className="font-bold text-gray-800 text-[11px] sm:text-sm truncate max-w-[100px] sm:max-w-xs">
                          {paper.paperDetails.title}
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-gray-400 font-bold mt-0.5 sm:mt-1 italic">
                          ID: {paper._id.slice(-6)}
                        </div>
                      </td>
                      <td className="px-3 sm:px-5 py-3 sm:py-5">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                            (paper.revisionCount || 0) === 0
                              ? "bg-blue-50 text-blue-600"
                              : "bg-amber-50 text-amber-600"
                          }`}
                        >
                          {(paper.revisionCount || 0) === 0
                            ? "New Paper"
                            : `Phase ${paper.revisionCount}`}
                        </span>
                      </td>
                      <td className="px-3 sm:px-5 py-3 sm:py-5">
                        <div className="text-[11px] sm:text-xs font-bold text-gray-700 truncate max-w-[60px] sm:max-w-none">
                          {(paper.authors && paper.authors[0]?.fullName) ||
                            "Author"}
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-gray-400 truncate max-w-[60px] sm:max-w-none">
                          {paper.authors && paper.authors[0]?.email}
                        </div>
                      </td>
                      <td className="px-3 sm:px-5 py-3 sm:py-5">
                        <span className="inline-flex px-1.5 py-0.5 sm:px-3 sm:py-1 rounded sm:rounded-full bg-blue-50 text-blue-600 font-bold text-[9px] sm:text-[10px] tracking-tight">
                          {paper.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 sm:px-5 sm:py-4 text-center">
                        {getPlagiarismBadge(paper.plagiarism, paper)}
                      </td>
                      {view === "reviewers" && (
                        <td className="px-3 py-3 sm:px-5 sm:py-4">
                          <div className="flex -space-x-1.5 sm:-space-x-2 overflow-hidden">
                            {paper.reviewers && paper.reviewers.length > 0 ? (
                              paper.reviewers.map((rev, idx) => (
                                <div
                                  key={idx}
                                  title={`${
                                    rev.reviewerId?.firstName || "Reviewer"
                                  } - ${rev.status}`}
                                  className={`d-none h-5 w-5 sm:h-6 sm:w-6 rounded-full ring-2 ring-white text-[8px] sm:text-[10px] flex items-center justify-center font-bold text-white shadow-sm pointer-events-auto cursor-help ${
                                    rev.status === "Reviewed"
                                      ? "bg-emerald-500"
                                      : rev.status === "Accepted"
                                      ? "bg-blue-500"
                                      : "bg-gray-400"
                                  }`}
                                >
                                  {rev.reviewerId?.firstName
                                    ? rev.reviewerId.firstName[0]
                                    : idx + 1}
                                </div>
                              ))
                            ) : (
                              <span className="text-[9px] sm:text-[10px] text-gray-400 font-bold italic">
                                None
                              </span>
                            )}
                          </div>
                        </td>
                      )}
                      <td className="px-3 sm:px-5 py-3 sm:py-5">
                        <div className="flex items-center justify-center gap-2 sm:gap-3">
                          {/* Plagiarism Button */}
                          {/* <button
                            disabled={checkingPlagiarism === paper._id || (paper.plagiarism && paper.plagiarism.status !== "Not Checked")}
                            onClick={() => handleCheckPlagiarism(paper._id)}
                            className={`p-2 rounded-xl border transition-all ${
                              (paper.plagiarism && paper.plagiarism.status !== "Not Checked")
                              ? "bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed opacity-70"
                              : "bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-500 hover:text-white"
                            }`}
                            title="Check Plagiarism"
                          >
                            <FaShieldAlt className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${checkingPlagiarism === paper._id ? "animate-spin" : ""}`} />
                          </button> */}

                          {/* Invite Reviewers Button */}
                          <button
                            onClick={() => {
                              setPaperToAssign(paper);
                              setAssignModalOpen(true);
                            }}
                            className="p-2 rounded-xl border border-blue-100 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                            title="Assign Reviewer"
                          >
                            <FaUserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>

                          {/* Recommendation Button */}
                          <button
                            onClick={() => handleRecommendation(paper)}
                            className="p-2 rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                            title="Recommendation"
                          >
                            <FaGavel className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>

                          {/* View Button */}
                          <button
                            onClick={() => {
                              setSelectedPaper(paper);
                              setIsModalOpen(true);
                            }}
                            className="p-2 rounded-xl border border-gray-100 bg-white text-gray-700 hover:bg-gray-800 hover:text-white transition-all shadow-sm"
                            title="Details"
                          >
                            <FaEye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {/* Reviewers Detail Row - ONLY show if in reviewers view */}
                    {view === "reviewers" &&
                      paper.reviewers &&
                      paper.reviewers.length > 0 && (
                        <tr className="bg-gray-50/30">
                          <td colSpan="6" className="px-8 py-3">
                            <div className="flex flex-wrap gap-4">
                              {paper.reviewers.map((rev, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-3 bg-white p-2 px-4 rounded-2xl border border-gray-100 shadow-sm min-w-[200px]"
                                >
                                  <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                                      rev.status === "Reviewed"
                                        ? "bg-emerald-500"
                                        : "bg-gray-300"
                                    }`}
                                  >
                                    {rev.reviewerId?.firstName
                                      ? rev.reviewerId.firstName[0]
                                      : idx + 1}
                                  </div>

                                  <div className="flex-1 min-w-0 group transition-all duration-300 ease-in-out">
                                    {/* Reviewer Name */}
                                    <p className="text-xs sm:text-sm font-extrabold text-gray-800 truncate group-hover:text-blue-600 transition-colors duration-300">
                                      {rev.reviewerId?.firstName}{" "}
                                      {rev.reviewerId?.lastName || "Reviewer"}
                                    </p>

                                    {/* Bottom Row */}
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mt-1 min-w-0">
                                      {/* Status */}
                                      <span
                                        className={`text-[10px] sm:text-xs font-extrabold tracking-wide px-2 py-[2px] rounded-full w-fit transition-all duration-300
        ${
          rev.status === "Reviewed"
            ? "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-200"
            : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"
        }`}
                                      >
                                        {rev.status}
                                      </span>

                                      {/* Actions */}
                                      <div className="flex flex-wrap items-center gap-2 mt-1 sm:mt-0">
                                        {/* Review Added */}
                                        {rev.comments && (
                                          <span className="text-[10px] sm:text-xs text-blue-500 font-bold italic animate-pulse">
                                            Review Added
                                          </span>
                                        )}

                                        {/* Comment Button */}
                                        <button
                                          onClick={() => {
                                            setChatPaper(paper);
                                            setChatReceiver(rev.reviewerId);
                                          }}
                                          className="flex items-center gap-1 px-2 py-1 text-[9px] sm:text-xs font-black uppercase rounded-lg 
        bg-blue-50 text-blue-600 hover:bg-blue-100 hover:scale-105 active:scale-95 
        transition-all duration-200 shadow-sm hover:shadow-md"
                                          title="Message Reviewer"
                                        >
                                          <FaCommentDots className="w-3 h-3" />
                                          Comment
                                        </button>

                                        {/* Reminder Button */}
                                        {rev.status !== "Reviewed" && (
                                          <button
                                            onClick={() =>
                                              showSuccess(
                                                "Reminder sent to " +
                                                  (rev.reviewerId?.firstName ||
                                                    "Reviewer"),
                                              )
                                            }
                                            className="flex items-center gap-1 px-2 py-1 text-[9px] sm:text-xs font-black uppercase rounded-lg 
          bg-amber-50 text-amber-600 hover:bg-amber-100 hover:scale-105 active:scale-95 
          transition-all duration-200 shadow-sm hover:shadow-md"
                                          >
                                            <FaBell className="w-3 h-3 animate-bounce" />
                                            Remind
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </td>
                        </tr>
                      )}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && selectedPaper && (
        <PaperDetailsModal
          paper={selectedPaper}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {assignModalOpen && paperToAssign && (
        <AssignReviewerModal
          paper={paperToAssign}
          onClose={() => setAssignModalOpen(false)}
          onAssigned={() => {
            fetchPapers();
            setAssignModalOpen(false);
          }}
        />
      )}

      {/* Chat Modal */}
      {chatPaper && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl relative overflow-hidden animate-fade-in-up">
            {/* Header */}
            <div className="p-3 border-b border-gray-50 flex items-center justify-between bg-white">
              <div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                  Correspondence
                </h3>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mt-1">
                  Paper ID: {chatPaper._id.slice(-8).toUpperCase()}
                </p>
              </div>
              <button
                onClick={() => setChatPaper(null)}
                className="p-2 hover:bg-rose-50 hover:text-rose-500 rounded-2xl text-gray-400 transition-all duration-300 group"
                title="Close Discussion"
              >
                <FaTimes className="w-6 h-6 group-hover:rotate-90 transition-transform" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="h-[450px]">
              <MessagingSystem
                paperId={chatPaper._id}
                currentUser={user}
                receiverId={chatReceiver?._id || chatPaper.userId}
                contextRole={chatReceiver ? "AE_TO_REVIEWER" : "AE_TO_AUTHOR"}
              />
            </div>
          </div>
        </div>
      )}

      {/* Plagiarism Report Modal */}
      {viewingPlagiarism && (
        <PlagiarismReportModal
          paper={viewingPlagiarism}
          onClose={() => setViewingPlagiarism(null)}
        />
      )}
    </div>
  );
};

export default AssignedPapersAE;
