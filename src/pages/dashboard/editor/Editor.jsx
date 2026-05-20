import { useState, useEffect, useCallback } from "react";
import {
  FaHome,
  FaFileAlt,
  FaSearch,
  FaEye,
  FaUserCheck,
  FaUserCircle,
  FaCog,
  FaEnvelope,
  FaShieldAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaEnvelopeOpenText,
  FaCommentDots,
  FaTimes,
  FaSpinner
} from "react-icons/fa";
import ContactUs from "../../contact/ContactUs";
import Sidebar from "../../../components/layout/Sidebar";
import TopBar from "../../../components/layout/TopBar";
import { useGetUser } from "../../../hooks/auth/useGetUser";
import { getPapers, checkPlagiarism, requestRevision, editorRecommendation } from "../../../services/api/paper/api";
import { showError, showSuccess } from "../../../utils/swal";
import PaperDetailsModal from "../../../components/dashboard/chief-editor/PaperDetailsModal";
import HomeSection from "../../../components/dashboard/HomeSection";
import Messages from "../common/Messages";
import AssignReviewerModal from "../../../components/dashboard/editor/AssignReviewerModal";
import { useNotifications } from "../../../hooks/useNotifications";
import MessagingSystem from "../../../components/common/MessagingSystem";
import Swal from "sweetalert2";
import BlockedOverlay from "../../../components/common/BlockedOverlay";
import PlagiarismReportModal from "../../../components/dashboard/editor/PlagiarismReportModal";

function Editor() {
  const { user, loading: userLoading } = useGetUser();
  const { unreadCount } = useNotifications(user);

  const navItems = [
    { id: "home", label: "Journal Home", icon: FaHome },
    { id: "dashboard", label: "Dashboard", icon: FaHome },
    // { id: "managePapers", label: "Manage Papers", icon: FaFileAlt },
    { id: "reviewers", label: "Reviewers", icon: FaUserCheck },
    { id: "messages", label: "Messages", icon: FaEnvelope, badge: unreadCount },
    { id: "contact", label: "Contact Us", icon: FaEnvelope },
  ];

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [papers, setPapers] = useState([]);
  const [loadingPapers, setLoadingPapers] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [paperToAssign, setPaperToAssign] = useState(null);
  const [chatPaper, setChatPaper] = useState(null);
  const [checkingPlagiarism, setCheckingPlagiarism] = useState(null);
  const [viewingPlagiarism, setViewingPlagiarism] = useState(null);

  const handleRecommendation = async (paper) => {
    const { value: formValues } = await Swal.fire({
      title: 'Submit Recommendation',
      html:
        '<select id="recom-status" class="swal2-input">' +
        '<option value="Accepted">Accept (Recommend)</option>' +
        '<option value="Rejected">Reject (Recommend)</option>' +
        '<option value="Revise">Request Revision</option>' +
        '</select>' +
        '<textarea id="recom-comments" class="swal2-textarea" placeholder="Add your comments for Chief Editor..."></textarea>',
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Submit to Chief Editor',
      preConfirm: () => {
        return {
          recommendation: {
            status: document.getElementById('recom-status').value,
            comments: document.getElementById('recom-comments').value
          }
        }
      }
    });

    if (formValues) {
      try {
        await editorRecommendation(paper._id, formValues);
        showSuccess("Recommendation sent to Chief Editor!");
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

  const getPlagiarismBadge = (plagiarism) => {
    if (!plagiarism || plagiarism.status === "Not Checked") {
      return <span className="text-gray-400 italic text-[10px]">Not Checked</span>;
    }
    const score = plagiarism.score;
    let config = { color: "text-green-600 bg-green-50", icon: <FaCheckCircle/>, label: "Low" };
    if (score >= 40) config = { color: "text-red-600 bg-red-50", icon: <FaTimesCircle/>, label: "High" };
    else if (score >= 20) config = { color: "text-amber-600 bg-amber-50", icon: <FaExclamationTriangle/>, label: "Medium" };

    return (
      <div 
        onClick={() => setViewingPlagiarism(plagiarism)}
        className={`inline-flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg font-bold text-[10px] sm:text-xs tracking-tight cursor-pointer hover:opacity-80 transition-opacity ${config.color}`}
      >
        {config.icon}
        {score}% ({config.label})
      </div>
    );
  };

  const fetchPapers = useCallback(async () => {
    setLoadingPapers(true);
    try {
      if (!user?.fieldOfStudy) {
        setPapers([]);
        return;
      }

      const res = await getPapers({ areaOfResearch: user.fieldOfStudy });
      setPapers(res.data || []);
    } catch (error) {
      showError(error.message || "Failed to fetch papers");
    } finally {
      setLoadingPapers(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    // Removed auto-redirect to profile since it's now hidden
    fetchPapers();
  }, [user, fetchPapers, activeSection]);

  const filteredPapers = papers.filter((paper) => {
    if (!searchTerm) return true;
    const lowerSearch = searchTerm.toLowerCase();
    return (
      paper.paperDetails.title.toLowerCase().includes(lowerSearch) ||
      paper.paperDetails.correspondingName
        .toLowerCase()
        .includes(lowerSearch) ||
      paper.paperDetails.correspondingEmail.toLowerCase().includes(lowerSearch)
    );
  });

  const sectionTitles = {
    dashboard: "Editor Dashboard",
    managePapers: "Manage Papers",
    reviewers: "Reviewer Directory",
  };

  const sectionSubtitles = {
    dashboard: user?.fieldOfStudy
      ? `Showing papers for your field of study: ${user.fieldOfStudy}`
      : "Please complete your profile with a field of study to view related papers.",
    managePapers: user?.fieldOfStudy
      ? `Assigned submissions in your area of expertise: ${user.fieldOfStudy}`
      : "Please complete your profile with a field of study to view related papers.",
    reviewers: "Browse all available reviewers who can evaluate research papers.",
  };

  const handleRequestRevision = async (paper) => {
     const { value: text } = await Swal.fire({
       title: 'Request Update from Author',
       input: 'textarea',
       inputLabel: 'Message to Author',
       inputPlaceholder: 'Explain what needs to be updated...',
       inputAttributes: {
         'aria-label': 'Type your message here'
       },
       showCancelButton: true,
       confirmButtonText: 'Send Message',
       confirmButtonColor: '#2563eb',
       cancelButtonColor: '#64748b'
     });

     if (text) {
       try {
         await requestRevision(paper._id, { notes: text });
         showSuccess("Update request sent to author!");
         fetchPapers();
       } catch (error) {
         showError(error.message || "Failed to send request");
       }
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
          sidebarOpen ? "lg:ml-64" : "lg:ml-18"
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
          <main className="p-3 sm:p-5 lg:p-8 w-full max-w-7xl mx-auto min-h-[calc(100vh-80px)]">
            <div className="mb-4 sm:mb-6 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
                  {sectionTitles[activeSection]}
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl">
                  {sectionSubtitles[activeSection]}
                </p>
              </div>
              <div className="w-full md:w-96">
                <label className="sr-only" htmlFor="editor-search">
                  Search papers
                </label>
                <div className="relative">
                  <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs sm:text-sm" />
                  <input
                    id="editor-search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search papers..."
                    className="w-full pl-10 sm:pl-11 pr-4 py-2 sm:py-3 rounded-xl sm:rounded-2xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 p-3 sm:p-6">
              {user && !user.isActive && activeSection !== "contact" && activeSection !== "home" ? (
              <BlockedOverlay />
            ) : activeSection === "home" ? (
                <HomeSection />
              ) : activeSection === "contact" ? (
                <ContactUs />
              ) : activeSection === "messages" ? (
                <Messages />
              ) : activeSection === "reviewers" ? (
                <div className="p-2 sm:p-4">
                    <AssignReviewerModal 
                        paper={{ paperDetails: { title: "General Directory" } }} 
                        onClose={() => setActiveSection("managePapers")} 
                        onAssigned={() => {}} 
                        isReadOnly={true}
                        roleFilter="Associate Editor"
                    />
                </div>
              ) : userLoading || loadingPapers ? (
                <div className="flex flex-col items-center justify-center p-12 sm:p-28 gap-4">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                  <p className="text-gray-500 font-bold tracking-tight text-[10px] sm:text-xs">
                    Loading papers...
                  </p>
                </div>
              ) : !user?.fieldOfStudy ? (
                <div className="text-center py-24">
                  <p className="text-gray-600 text-lg font-semibold">
                    Field of study not set.
                  </p>
                  <p className="text-gray-500 mt-3">
                    Please update your profile with your field of study so the
                    editor dashboard can load related papers.
                  </p>
                </div>
              ) : filteredPapers.length === 0 ? (
                <div className="text-center py-24">
                  <p className="text-gray-700 text-xl font-bold">
                    No related papers found
                  </p>
                  <p className="text-gray-500 mt-2">
                    There are currently no papers assigned to your area of
                    expertise.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-3 py-3 sm:px-5 sm:py-4 text-[10px] sm:text-[11px] font-black text-gray-400 tracking-tight">
                          Title
                        </th>
                        <th className="px-3 py-3 sm:px-5 sm:py-4 text-[10px] sm:text-[11px] font-black text-gray-400 tracking-tight">
                          Version
                        </th>
                        <th className="px-3 py-3 sm:px-5 sm:py-4 text-[10px] sm:text-[11px] font-black text-gray-400 tracking-tight">
                          Author
                        </th>
                        <th className="px-3 py-3 sm:px-5 sm:py-4 text-[10px] sm:text-[11px] font-black text-gray-400 tracking-tight">
                          Area
                        </th>
                        <th className="px-3 py-3 sm:px-5 sm:py-4 text-[10px] sm:text-[11px] font-black text-gray-400 tracking-tight">
                          Subject
                        </th>
                        <th className="px-3 py-3 sm:px-5 sm:py-4 text-[10px] sm:text-[11px] font-black text-gray-400 tracking-tight">
                          Status
                        </th>
                        <th className="px-3 py-3 sm:px-5 sm:py-4 text-[10px] sm:text-[11px] font-black text-gray-400 tracking-tight text-center">
                          Plagiarism
                        </th>
                        <th className="px-3 py-3 sm:px-5 sm:py-4 text-[10px] sm:text-[11px] font-black text-gray-400 tracking-tight text-center">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredPapers.map((paper) => (
                        <tr
                          key={paper._id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-3 py-3 sm:px-5 sm:py-4">
                            <div className="font-semibold text-gray-800 truncate max-w-[120px] sm:max-w-xs text-xs sm:text-sm">
                              {paper.paperDetails.title}
                            </div>
                          </td>
                          <td className="px-3 py-3 sm:px-5 sm:py-4">
                            <span className={`inline-flex px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                              (paper.revisionCount || 0) === 0 
                                ? "bg-blue-50 text-blue-600" 
                                : "bg-amber-50 text-amber-600"
                            }`}>
                              {(paper.revisionCount || 0) === 0 ? "New Paper" : `Phase ${paper.revisionCount}`}
                            </span>
                          </td>
                          <td className="px-3 py-3 sm:px-5 sm:py-4">
                            <div className="text-[11px] sm:text-sm text-gray-700 font-medium truncate max-w-[100px] sm:max-w-none">
                              {paper.paperDetails.correspondingName}
                            </div>
                            <div className="text-[10px] sm:text-xs text-gray-400 truncate max-w-[100px] sm:max-w-none">
                              {paper.paperDetails.correspondingEmail}
                            </div>
                          </td>
                          <td className="px-3 py-3 sm:px-5 sm:py-4">
                            <span className="inline-flex px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] sm:text-[11px] font-bold tracking-tight">
                              {paper.areaOfResearch || "N/A"}
                            </span>
                          </td>
                          <td className="px-3 py-3 sm:px-5 sm:py-4 text-[11px] sm:text-sm text-gray-600">
                            {paper.paperDetails.subject}
                          </td>
                          <td className="px-3 py-3 sm:px-5 sm:py-4">
                            <span className="inline-flex px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gray-100 text-gray-600 text-[10px] sm:text-[11px] font-bold tracking-tight">
                              {paper.status}
                            </span>
                          </td>
                          <td className="px-3 py-3 sm:px-5 sm:py-4 text-center">
                            {getPlagiarismBadge(paper.plagiarism)}
                          </td>
                          <td className="px-3 py-3 sm:px-5 sm:py-4">
                            <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                              <button
                                onClick={() => {
                                  setPaperToAssign(paper);
                                  setAssignModalOpen(true);
                                }}
                                title="Assign Reviewer"
                                className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl border border-gray-100 bg-white text-blue-700 hover:bg-blue-50 transition-all shadow-sm"
                              >
                                <FaUserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                              <button
                                disabled={checkingPlagiarism === paper._id || (paper.plagiarism && paper.plagiarism.status !== "Not Checked")}
                                onClick={() => handleCheckPlagiarism(paper._id)}
                                className={`p-2 rounded-xl border transition-all ${
                                  (paper.plagiarism && paper.plagiarism.status !== "Not Checked")
                                  ? "bg-gray-50 text-gray-400 border-gray-100 cursor-not-allowed opacity-70"
                                  : "bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100"
                                }`}
                                title={paper.plagiarism && paper.plagiarism.status !== "Not Checked" ? "Plagiarism Checked" : "Check Plagiarism"}
                              >
                                <FaShieldAlt className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${checkingPlagiarism === paper._id ? "animate-spin" : ""}`} />
                              </button>

                              <button
                                onClick={() => handleRecommendation(paper)}
                                title="Submit Final Recommendation"
                                className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl border border-gray-100 bg-white text-emerald-600 hover:bg-emerald-50 transition-all shadow-sm"
                              >
                                <FaCheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                              <button
                                onClick={() => handleRequestRevision(paper)}
                                title="Write message to author for updating"
                                className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl border border-gray-100 bg-white text-blue-600 hover:bg-blue-50 transition-all shadow-sm"
                              >
                                <FaEnvelopeOpenText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                              {paper.assignedAssociateEditor && (
                                <button
                                  onClick={() => setChatPaper(paper)}
                                  title="Comment to Associate Editor"
                                  className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl border border-blue-100 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                                >
                                  <FaCommentDots className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                </button>
                              )}
                              <button
                                onClick={() => {
                                  setSelectedPaper(paper);
                                  setIsModalOpen(true);
                                }}
                                title="View Details"
                                className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl border border-gray-100 bg-white text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
                              >
                                <FaEye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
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

      {assignModalOpen && paperToAssign && (
        <AssignReviewerModal
          paper={paperToAssign}
          roleFilter="Associate Editor"
          onClose={() => {
            setAssignModalOpen(false);
            setPaperToAssign(null);
          }}
          onAssigned={() => {
            setAssignModalOpen(false);
            setPaperToAssign(null);
            fetchPapers();
          }}
        />
      )}

      {/* Chat Modal */}
      {chatPaper && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl relative overflow-hidden animate-fade-in-up">
             {/* Header */}
             <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-white">
                <div>
                   <h3 className="text-2xl font-black text-gray-900 tracking-tight">Associate Editor Discussion</h3>
                   <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mt-1">
                     Paper ID: {chatPaper._id.slice(-8).toUpperCase()}
                   </p>
                </div>
                <button 
                  onClick={() => setChatPaper(null)}
                  className="p-4 hover:bg-rose-50 hover:text-rose-500 rounded-2xl text-gray-400 transition-all duration-300 group"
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
                  receiverId={chatPaper.assignedAssociateEditor?._id || chatPaper.assignedAssociateEditor}
                  contextRole="Editor"
                />
             </div>
          </div>
        </div>
      )}
      {/* Plagiarism Report Modal */}
      {viewingPlagiarism && (
        <PlagiarismReportModal 
          paper={papers.find(p => p.plagiarism?.reportId === viewingPlagiarism.reportId || p.plagiarism === viewingPlagiarism)}
          onClose={() => setViewingPlagiarism(null)}
        />
      )}
    </div>
  );
}

export default Editor;
