import { useState, useEffect, useCallback } from "react";
import {
  FaHome,
  FaClipboardCheck,
  FaCheckDouble,
  FaUserCircle,
  FaCog,
  FaEnvelope,
  FaSearch,
  FaEye,
  FaFileSignature,
  FaFilePdf,
  FaCommentDots,
  FaTimes,
  FaGavel,
} from "react-icons/fa";
import ContactUs from "../../contact/ContactUs";
import Sidebar from "../../../components/layout/Sidebar";
import TopBar from "../../../components/layout/TopBar";
import { useGetUser } from "../../../hooks/auth/useGetUser";
import HomeSection from "../../../components/dashboard/HomeSection";
import Messages from "../common/Messages";
import { useNotifications } from "../../../hooks/useNotifications";
import { getReviewerPapers } from "../../../services/api/paper/api";
import { showError } from "../../../utils/swal";
import PaperDetailsModal from "../../../components/dashboard/chief-editor/PaperDetailsModal";
import ReviewSubmitModal from "../../../components/dashboard/reviewer/ReviewSubmitModal";
import PlagiarismReportModal from "../../../components/dashboard/editor/PlagiarismReportModal";
import { openInNewTab } from "../../../utils/openInNewTab";
import MessagingSystem from "../../../components/common/MessagingSystem";
import BlockedOverlay from "../../../components/common/BlockedOverlay";

function Reviewer() {
  const { user, loading: userLoading } = useGetUser();
  const { unreadCount } = useNotifications(user);

  const [chatPaper, setChatPaper] = useState(null);
  const [chatReceiver, setChatReceiver] = useState(null);

  const navItems = [
    { id: "home", label: "Journal Home", icon: FaHome },
    { id: "dashboard", label: "Dashboard", icon: FaHome },
    // { id: "assignedPapers", label: "Assigned Papers", icon: FaClipboardCheck },
    { id: "completedReviews", label: "Completed Reviews", icon: FaCheckDouble },
    { id: "messages", label: "Messages", icon: FaEnvelope, badge: unreadCount },
    // { id: "profile", label: "Profile", icon: FaUserCircle },
    // { id: "settings", label: "Settings", icon: FaCog },
    { id: "contact", label: "Contact Us", icon: FaEnvelope },
  ];

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("assignedPapers");

  const [papers, setPapers] = useState([]);
  const [loadingPapers, setLoadingPapers] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedPaper, setSelectedPaper] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [reviewPaper, setReviewPaper] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const [viewingPlagiarism, setViewingPlagiarism] = useState(null);

  const fetchPapers = useCallback(async () => {
    setLoadingPapers(true);
    try {
      const res = await getReviewerPapers();
      setPapers(res.data || []);
    } catch (error) {
      showError(error.message || "Failed to fetch assigned papers");
    } finally {
      setLoadingPapers(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchPapers();
    }
  }, [user, fetchPapers]);

  const filteredPapers = papers.filter((paper) => {
    if (activeSection === "completedReviews") {
      // Show papers where this reviewer has finished review
      const myReview = paper.reviewers?.find(
        (r) => (r.reviewerId?._id || r.reviewerId) === user?._id,
      );
      if (!myReview || myReview.status !== "Reviewed") return false;
    } else if (activeSection === "assignedPapers") {
      // Show papers where this reviewer is assigned and hasn't finished review
      const myReview = paper.reviewers?.find(
        (r) => (r.reviewerId?._id || r.reviewerId) === user?._id,
      );
      // Include Invited, Pending, Accepted, etc. Hide only if already Reviewed.
      if (myReview && myReview.status === "Reviewed") return false;
    }

    if (!searchTerm) return true;
    const lowerSearch = searchTerm.toLowerCase();
    return (
      paper.paperDetails.title.toLowerCase().includes(lowerSearch) ||
      paper.paperDetails.subject.toLowerCase().includes(lowerSearch)
    );
  });

  const getPlagiarismBadge = (plagiarism, paper) => {
    if (!plagiarism || plagiarism.status === "Not Checked") {
      return (
        <span className="text-[10px] sm:text-xs text-gray-400 italic">
          Not Checked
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
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        navItems={navItems}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
      />

      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          sidebarOpen ? "lg:ml-64" : "lg:ml-[72px]"
        }`}
      >
        <TopBar
          activeSection={activeSection}
          onMenuClick={() => setMobileSidebarOpen(true)}
          user={user}
          userLoading={userLoading}
        />

        <div className="flex-1 bg-gray-50 overflow-y-auto w-full">
          <main className="p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto min-h-[calc(100vh-80px)]">
            {user &&
            !user.isActive &&
            activeSection !== "contact" &&
            activeSection !== "home" ? (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <BlockedOverlay />
              </div>
            ) : ["home", "contact", "messages", "profile", "settings"].includes(
                activeSection,
              ) ? (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                {activeSection === "home" ? (
                  <HomeSection />
                ) : activeSection === "contact" ? (
                  <ContactUs />
                ) : activeSection === "messages" ? (
                  <Messages />
                ) : (
                  <div className="text-center py-12 sm:py-24">
                    <p className="text-gray-500">Under Construction</p>
                  </div>
                )}
              </div>
            ) : (
              // Papers Section
              <>
                <div className="mb-4 sm:mb-6 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                      {activeSection === "completedReviews"
                        ? "Completed Reviews"
                        : "Assigned Submissions"}
                    </h1>
                    <p className="text-gray-400 text-[10px] sm:text-xs font-bold leading-relaxed mt-1 sm:mt-2">
                      {activeSection === "completedReviews"
                        ? "History of all papers you have evaluated."
                        : "Add your action: Accept, Reject or Comment for updation."}
                    </p>
                  </div>
                  <div className="w-full md:w-80 lg:w-96">
                    <label className="sr-only" htmlFor="reviewer-search">
                      Search papers
                    </label>
                    <div className="relative group">
                      <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors text-sm" />
                      <input
                        id="reviewer-search"
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by title..."
                        className="w-full pl-10 pr-4 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl border-none bg-white text-[11px] sm:text-xs font-bold text-gray-700 shadow-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 p-3 sm:p-5 lg:p-6">
                  {userLoading || loadingPapers ? (
                    <div className="flex flex-col items-center justify-center p-12 sm:p-28 gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-14 sm:h-14 border-3 sm:border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
                      <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] sm:text-xs">
                        Loading...
                      </p>
                    </div>
                  ) : activeSection === "completedReviews" ? (
                    // Notification Style List for Completed Reviews
                    <div className="space-y-3 sm:space-y-4 py-4 sm:py-8 px-2 sm:px-4">
                      {filteredPapers.length === 0 ? (
                        <div className="text-center py-10 sm:py-20">
                          <FaCheckDouble
                            className="mx-auto text-gray-200 mb-3 sm:mb-4"
                            size={32}
                          />
                          <p className="text-gray-400 font-bold text-[10px] sm:text-xs">
                            No review actions recorded yet
                          </p>
                        </div>
                      ) : (
                        filteredPapers.map((paper) => {
                          const myReview =
                            paper.reviewers?.find(
                              (r) =>
                                (r.reviewerId?._id || r.reviewerId) ===
                                user?._id,
                            ) || {};
                          return (
                            <div
                              key={paper._id}
                              className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-gray-50/50 rounded-xl sm:rounded-2xl border border-gray-100 hover:bg-white hover:shadow-md transition-all"
                            >
                              <div
                                className={`p-2.5 sm:p-3 rounded-full flex-shrink-0 ${
                                  myReview.status === "Accepted"
                                    ? "bg-emerald-100 text-emerald-600"
                                    : myReview.status === "Rejected"
                                    ? "bg-rose-100 text-rose-600"
                                    : "bg-amber-100 text-amber-600"
                                }`}
                              >
                                <FaCheckDouble className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start gap-2">
                                  <h4 className="font-bold text-gray-800 text-[13px] sm:text-sm">
                                    Action: {myReview.status}
                                  </h4>
                                  <span className="text-[9px] text-gray-400 font-bold flex-shrink-0">
                                    {new Date(
                                      myReview.completedAt ||
                                        myReview.assignedAt,
                                    ).toLocaleDateString()}
                                  </span>
                                </div>
                                <p className="text-gray-500 text-[11px] mt-0.5 sm:mt-1 line-clamp-2">
                                  Decision for{" "}
                                  <span className="font-bold text-gray-700">
                                    "{paper.paperDetails.title}"
                                  </span>
                                  .
                                </p>
                                {myReview.comments && (
                                  <div className="mt-2 sm:mt-3 p-2.5 sm:p-3 bg-white border border-gray-100 rounded-lg sm:rounded-xl italic text-[10px] sm:text-[11px] text-gray-600">
                                    "{myReview.comments}"
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  ) : filteredPapers.length === 0 ? (
                    <div className="text-center py-24">
                      <div className="w-20 h-20 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FaClipboardCheck className="w-8 h-8" />
                      </div>
                      <p className="text-gray-700 text-xl font-bold">
                        No papers found
                      </p>
                      <p className="text-gray-500 mt-2">
                        You have no pending assignments matching your search.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50 border-y border-gray-100">
                            <th className="px-4 sm:px-8 py-3 sm:py-5 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider w-[40%]">
                              Submission Title
                            </th>
                            <th className="px-4 sm:px-8 py-3 sm:py-5 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider">
                              Subject
                            </th>
                            <th className="px-4 sm:px-8 py-3 sm:py-5 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider">
                              Date
                            </th>
                            <th className="px-4 sm:px-8 py-3 sm:py-5 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">
                              Plagiarism
                            </th>
                            <th className="px-4 sm:px-8 py-3 sm:py-5 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">
                              Status
                            </th>
                            <th className="px-4 sm:px-8 py-3 sm:py-5 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {filteredPapers.map((paper) => {
                            const myReview =
                              paper.reviewers?.find(
                                (r) =>
                                  (r.reviewerId?._id || r.reviewerId) ===
                                  user?._id,
                              ) || {};
                            return (
                              <tr
                                key={paper._id}
                                className="group hover:bg-blue-50/30 transition-all duration-300"
                              >
                                <td className="px-4 sm:px-8 py-4 sm:py-6">
                                  <div className="space-y-1">
                                    <div className="font-bold text-gray-800 text-[13px] sm:text-sm group-hover:text-blue-600 transition-colors line-clamp-1">
                                      {paper.paperDetails.title}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="px-1.5 py-0.5 bg-gray-100 text-[9px] font-black text-gray-400 rounded uppercase">
                                        ID: {paper._id.slice(-6)}
                                      </span>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-4 sm:px-8 py-4 sm:py-6">
                                  <div className="text-[11px] sm:text-xs font-bold text-gray-700 truncate max-w-[100px]">
                                    {paper.paperDetails.subject}
                                  </div>
                                  <div className="text-[9px] text-gray-400 font-bold mt-0.5">
                                    {paper.paperDetails.type}
                                  </div>
                                </td>
                                <td className="px-4 sm:px-8 py-4 sm:py-6">
                                  <div className="text-[11px] sm:text-xs font-bold text-gray-600">
                                    {myReview.assignedAt
                                      ? new Date(
                                          myReview.assignedAt,
                                        ).toLocaleDateString()
                                      : "---"}
                                  </div>
                                </td>
                                <td className="px-4 sm:px-8 py-4 sm:py-6 text-center">
                                  {getPlagiarismBadge(paper.plagiarism, paper)}
                                </td>
                                <td className="px-4 sm:px-8 py-4 sm:py-6 text-center">
                                  <span
                                    className={`inline-flex px-2 sm:px-4 py-1 rounded sm:rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-wider ${
                                      myReview.status === "Pending"
                                        ? "bg-amber-50 text-amber-600 border border-amber-100"
                                        : "bg-blue-50 text-blue-600 border border-blue-100"
                                    }`}
                                  >
                                    {myReview.status === "Pending"
                                      ? "Pending"
                                      : "Reviewed"}
                                  </span>
                                </td>
                                <td className="px-4 sm:px-8 py-4 sm:py-6">
                                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                                    <button
                                      onClick={() => {
                                        setReviewPaper(paper);
                                        setIsReviewModalOpen(true);
                                      }}
                                      title="Submit Action"
                                      className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl border border-emerald-100 bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                                    >
                                      <FaGavel className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </button>
                                    <button
                                      onClick={() =>
                                        openInNewTab(paper.paperFiles.paper.url)
                                      }
                                      title="Manuscript PDF"
                                      className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl border border-orange-100 bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white transition-all shadow-sm"
                                    >
                                      <FaFilePdf className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </button>
                                    <button
                                      onClick={() => {
                                        setChatPaper(paper);
                                        setChatReceiver(
                                          paper.assignedAssociateEditor ||
                                            paper.assignedEditor,
                                        );
                                      }}
                                      title="Message Associate Editor"
                                      className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                                    >
                                      <FaUserCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </button>
                                    <button
                                      onClick={() => {
                                        setSelectedPaper(paper);
                                        setIsModalOpen(true);
                                      }}
                                      title="Submission Details"
                                      className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl border border-gray-100 bg-white text-gray-700 hover:bg-gray-800 hover:text-white transition-all shadow-sm"
                                    >
                                      <FaEye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}
          </main>
        </div>
      </div>

      {isModalOpen && selectedPaper && (
        <PaperDetailsModal
          paper={selectedPaper}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedPaper(null);
          }}
        />
      )}

      {isReviewModalOpen && reviewPaper && (
        <ReviewSubmitModal
          paper={reviewPaper}
          onClose={() => {
            setIsReviewModalOpen(false);
            setReviewPaper(null);
          }}
          onSubmitted={() => {
            setIsReviewModalOpen(false);
            setReviewPaper(null);
            fetchPapers(); // refresh table
          }}
        />
      )}

      {/* Discussion Modal - Animated Comment Box */}
      {chatPaper && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-hidden">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl relative overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-500 ease-out">
            {/* Header */}
            <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
              <div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                  <span className="w-10 h-10 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
                    <FaCommentDots className="text-lg" />
                  </span>
                  Discussion with AE
                </h3>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mt-2 opacity-60">
                  Paper ID: {chatPaper._id.slice(-8).toUpperCase()}
                </p>
              </div>
              <button
                onClick={() => {
                  setChatPaper(null);
                  setChatReceiver(null);
                }}
                className="p-4 hover:bg-rose-50 hover:text-rose-500 rounded-2xl text-gray-400 transition-all duration-300 group"
              >
                <FaTimes className="w-6 h-6 group-hover:rotate-90 transition-transform" />
              </button>
            </div>

            {/* Chat Area - Scrollable */}
            <div className="h-[450px] overflow-hidden">
              <MessagingSystem
                paperId={chatPaper._id}
                currentUser={user}
                receiverId={
                  chatReceiver?._id ||
                  chatReceiver ||
                  chatPaper.assignedAssociateEditor?._id ||
                  chatPaper.assignedAssociateEditor
                }
                contextRole="Reviewer"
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
}

export default Reviewer;
