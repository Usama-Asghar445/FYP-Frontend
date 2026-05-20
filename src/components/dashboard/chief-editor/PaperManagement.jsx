import React, { useState, useEffect } from "react";
import {
  FaSearch,
  FaFilter,
  FaEye,
  FaCheck,
  FaTimes,
  FaUpload,
  FaFileAlt,
  FaChevronRight,
  FaCheckCircle,
  FaExclamationCircle,
  FaTrash,
  FaFilePdf,
  FaUserTie,
  FaUserPlus
} from "react-icons/fa";
import Swal from "sweetalert2";
import { showSuccess, showError } from "../../../utils/swal";
import {
  getChiefEditorPapers,
  updatePaperStatus,
  deletePaper,
} from "../../../services/api/chief-editor/api";
import { getAllUsers } from "../../../services/api/chief-editor/roleApi";
import { assignPaperToEditor, togglePublicVisibility } from "../../../services/api/paper/api";
import PaperDetailsModal from "./PaperDetailsModal";
import { openInNewTab } from "../../../utils/openInNewTab";
import { getImageUrl } from "../../../utils/imageUrl";

const PaperManagement = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [areaFilter, setAreaFilter] = useState("All");
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || "{}");
  const isAdmin = user.role === "Admin";

  // Assignment State
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [assigningPaper, setAssigningPaper] = useState(null);
  const [editors, setEditors] = useState([]);
  const [assignmentLoading, setAssignmentLoading] = useState(false);

  useEffect(() => {
    fetchPapers();
  }, []);

  const fetchPapers = async () => {
    setLoading(true);
    try {
      const res = await getChiefEditorPapers();
      if (res.success) {
        setPapers(res.data);
      }
    } catch (error) {
      showError(error.message || "Failed to fetch papers");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAssignModal = async (paper) => {
    setAssigningPaper(paper);
    setIsAssignModalOpen(true);
    setAssignmentLoading(true);
    try {
      const res = await getAllUsers("All");
      if (res.success) {
        // Filter only users with role 'Editor'
        const filteredEditors = (res.data || []).filter(u => u.role === "Editor" && u.isActive !== false);
        setEditors(filteredEditors);
      }
    } catch (err) {
      showError("Failed to fetch editors list");
    } finally {
      setAssignmentLoading(false);
    }
  };

  const handleAssignSubmit = async (editorId) => {
    try {
      const res = await assignPaperToEditor(assigningPaper._id, editorId);
      if (res.success) {
        showSuccess("Paper assigned to Editor successfully");
        setIsAssignModalOpen(false);
        setAssigningPaper(null);
        fetchPapers(); // Refresh
      }
    } catch (err) {
      showError(err.message || "Failed to assign paper");
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const res = await updatePaperStatus(id, newStatus);
      if (res.success) {
        showSuccess(`Paper successfully marked as ${newStatus}`);
        fetchPapers(); // Refresh the list
      }
    } catch (error) {
      showError(
        error.message || `Failed to update paper status to ${newStatus}`,
      );
    }
  };

  const handleDeletePaper = async (id) => {
    Swal.fire({
      title: "Delete Paper?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#f43f5e",
      cancelButtonColor: "#3b82f6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await deletePaper(id);
          if (res.success) {
            showSuccess(res.message);
            fetchPapers();
          }
        } catch (error) {
          showError(error.message || "Failed to delete paper");
        }
      }
    });
  };

  const handleTogglePublic = async (paperId, currentStatus) => {
    try {
      const res = await togglePublicVisibility(paperId, !currentStatus);
      if (res.success) {
        showSuccess(res.message);
        fetchPapers();
      }
    } catch (error) {
      showError(error.message || "Failed to update visibility");
    }
  };

  const filteredPapers = papers.filter((paper) => {
    const matchesSearch =
      paper.paperDetails.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      paper.paperDetails.correspondingName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || paper.status === statusFilter;
    const matchesArea =
      areaFilter === "All" || paper.areaOfResearch === areaFilter;
    return matchesSearch && matchesStatus && matchesArea;
  });

  const getStatusBadge = (status) => {
    const baseClasses =
      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[1.5px] border shadow-sm";
    switch (status) {
      case "Submitted":
        return `${baseClasses} bg-blue-50 text-blue-600 border-blue-200`;
      case "Under Review":
        return `${baseClasses} bg-yellow-50 text-yellow-600 border-yellow-200`;
      case "Accepted":
        return `${baseClasses} bg-emerald-50 text-emerald-600 border-emerald-200`;
      case "Rejected":
        return `${baseClasses} bg-rose-50 text-rose-600 border-rose-200`;
      case "Published":
        return `${baseClasses} bg-indigo-50 text-indigo-600 border-indigo-200`;
      case "Payment Pending":
        return `${baseClasses} bg-amber-50 text-amber-600 border-amber-200`;
      case "Payment Verification":
        return `${baseClasses} bg-sky-50 text-sky-600 border-sky-200`;
      case "Payment Failed":
        return `${baseClasses} bg-red-50 text-red-600 border-red-200`;
      case "Minor Revision":
      case "Major Revision":
        return `${baseClasses} bg-orange-50 text-orange-600 border-orange-200`;
      default:
        return `${baseClasses} bg-gray-50 text-gray-600 border-gray-200`;
    }
  };

  return (
    <div className="space-y-4 lg:space-y-6 animate-in fade-in duration-500">
      {/* Header Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
        {[
          {
            label: "Total Papers",
            value: papers.length,
            color: "blue",
            icon: FaFileAlt,
          },
          {
            label: "Pending Review",
            value: papers.filter((p) =>
              ["Submitted", "Under Review"].includes(p.status),
            ).length,
            color: "yellow",
            icon: FaExclamationCircle,
          },
          {
            label: "Accepted",
            value: papers.filter((p) => ["Accepted", "Payment Pending", "Payment Verification", "Payment Failed", "Published"].includes(p.status)).length,
            color: "emerald",
            icon: FaCheckCircle,
          },
          {
            label: "Published",
            value: papers.filter((p) => p.status === "Published").length,
            color: "indigo",
            icon: FaUpload,
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white p-3 lg:p-5 rounded-xl lg:rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex items-center justify-between"
          >
            <div>
              <p className="text-[9px] lg:text-[11px] font-black text-gray-400 uppercase tracking-widest">
                {stat.label}
              </p>
              <p className={`text-lg lg:text-2xl font-black text-${stat.color}-600 mt-1`}>
                {stat.value}
              </p>
            </div>
            <div
              className={`p-2 lg:p-3 bg-${stat.color}-50 text-${stat.color}-600 rounded-lg lg:rounded-xl`}
            >
              <stat.icon className="text-xs lg:text-base" />
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-4 bg-white p-3 lg:p-4 rounded-xl lg:rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-full">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search title, author..."
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border-0 focus:ring-2 focus:ring-blue-600/10 rounded-xl text-xs lg:text-sm transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <select
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            className="flex-shrink-0 px-3 py-2 rounded-lg lg:rounded-xl text-[10px] lg:text-xs font-bold bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {["All Area", "Computer Science", "Physics", "Biology"].map((area) => (
              <option key={area} value={area === "All Area" ? "All" : area}>
                {area}
              </option>
            ))}
          </select>
          {[
            "All",
            "Submitted",
            "Under Review",
            "Accepted",
            "Published",
            "Rejected",
          ].map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`px-3 py-2 rounded-lg lg:rounded-xl text-[10px] lg:text-xs font-bold transition-all whitespace-nowrap border ${
                statusFilter === filter
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100 border-gray-100"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl lg:rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center p-12 lg:p-20 gap-4">
            <div className="w-10 h-10 lg:w-12 lg:h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-gray-400 font-bold animate-pulse uppercase tracking-widest text-[10px] lg:text-xs">
              Loading submissions...
            </p>
          </div>
        ) : filteredPapers.length === 0 ? (
          <div className="p-12 lg:p-20 text-center">
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
              <FaFileAlt className="w-8 h-8 lg:w-10 lg:h-10" />
            </div>
            <h3 className="text-gray-600 font-black text-xs lg:text-base uppercase tracking-tighter">No papers found</h3>
            <p className="text-gray-400 text-[10px] lg:text-sm italic font-medium">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px] lg:min-w-0">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-4 lg:px-6 py-4 text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Paper Details
                  </th>
                  <th className="px-4 lg:px-6 py-4 text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Version
                  </th>
                  <th className="px-4 lg:px-6 py-4 text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Status
                  </th>
                  <th className="px-4 lg:px-6 py-4 text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredPapers.map((paper) => (
                  <tr
                    key={paper._id}
                    className="hover:bg-gray-50/50 transition-colors group"
                  >
                    <td className="px-4 lg:px-6 py-4 lg:py-5 min-w-[200px]">
                      <div className="max-w-[200px] sm:max-w-xs md:max-w-md">
                        <p className="font-bold text-gray-800 text-[13px] lg:text-sm group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight mb-1 uppercase tracking-tight break-words">
                          {paper.paperDetails.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <p className="text-[10px] text-gray-400 font-bold italic truncate">
                            By {paper.paperDetails.correspondingName}
                          </p>
                          <span className="text-[9px] font-black text-blue-500/60 uppercase tracking-widest truncate">
                            {paper.areaOfResearch}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 lg:px-6 py-4 lg:py-5">
                      <span className={`inline-flex px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider border ${
                        (paper.revisionCount || 0) === 0 
                          ? "bg-blue-50 text-blue-600 border-blue-100" 
                          : "bg-amber-50 text-amber-600 border-amber-100"
                      }`}>
                        {(paper.revisionCount || 0) === 0 ? "New Paper" : `Phase ${paper.revisionCount}`}
                      </span>
                    </td>
                    <td className="px-4 lg:px-6 py-4 lg:py-5">
                      <select
                        value={paper.status}
                        onChange={(e) => handleStatusUpdate(paper._id, e.target.value)}
                        className={`px-2 lg:px-3 py-1 lg:py-1.5 rounded-lg lg:rounded-xl text-[9px] lg:text-[10px] font-black uppercase tracking-wider border focus:outline-none transition-all
                          ${["Accepted", "Published"].includes(paper.status) ? "bg-emerald-50 text-emerald-600 border-emerald-100" : 
                            ["Rejected", "Payment Failed"].includes(paper.status) ? "bg-rose-50 text-rose-600 border-rose-100" :
                            paper.status === "Payment Pending" ? "bg-amber-50 text-amber-600 border-amber-100" :
                            "bg-blue-50 text-blue-600 border-blue-100"}`}
                      >
                        <option value="Submitted">Submitted</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Published">Published</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-4 lg:px-6 py-4 lg:py-5 text-center">
                      <div className="flex items-center justify-center gap-1.5 lg:gap-2">
                        <button
                          onClick={() => handleOpenAssignModal(paper)}
                          className={`p-2 lg:p-2.5 rounded-lg lg:rounded-xl transition-all ${
                            paper.assignedEditor 
                              ? "bg-emerald-50 text-emerald-500 cursor-default" 
                              : "bg-indigo-50 text-indigo-400 hover:text-indigo-600"
                          }`}
                          title={paper.assignedEditor ? `Assigned to ${paper.assignedEditor.firstName}` : "Hire/Assign Editor"}
                          disabled={paper.assignedEditor}
                        >
                          <FaUserTie className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        </button>
                        <button
                          onClick={() => { setSelectedPaper(paper); setIsModalOpen(true); }}
                          className="p-2 lg:p-2.5 bg-gray-50 text-gray-400 hover:text-blue-600 rounded-lg lg:rounded-xl transition-all"
                        >
                          <FaEye className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        </button>
                        <button
                          onClick={() => openInNewTab(paper.paperFiles.paper.url)}
                          className="p-2 lg:p-2.5 bg-gray-50 text-gray-400 hover:text-orange-600 rounded-lg lg:rounded-xl transition-all"
                        >
                          <FaFilePdf className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        </button>
                        {isAdmin && paper.status === "Published" && (
                          <button
                            onClick={() => handleTogglePublic(paper._id, paper.isPublic)}
                            className={`p-2 lg:p-2.5 rounded-lg lg:rounded-xl transition-all border ${
                              paper.isPublic
                                ? "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100"
                                : "bg-slate-50 text-slate-400 border-slate-200 hover:bg-slate-100"
                            }`}
                            title={paper.isPublic ? "Publicly Visible" : "Mark Public"}
                          >
                            <FaCheckCircle className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeletePaper(paper._id)}
                          className="p-2 lg:p-2.5 bg-rose-50 text-rose-400 hover:text-rose-600 rounded-lg lg:rounded-xl transition-all"
                        >
                          <FaTrash className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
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

      {/* Assignment Modal */}
      {isAssignModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100 transform animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-gray-50 bg-indigo-50/30">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Hire <span className="text-indigo-600">Editor</span></h3>
                  <p className="text-xs text-gray-500 font-bold mt-1 uppercase tracking-widest">Select an editor for this paper</p>
                </div>
                <button onClick={() => setIsAssignModalOpen(false)} className="p-2 hover:bg-white rounded-xl transition-colors">
                  <FaTimes className="text-gray-400" />
                </button>
              </div>
            </div>

            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {assignmentLoading ? (
                <div className="py-10 flex flex-col items-center gap-3">
                  <div className="w-8 h-8 border-3 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Fetching Editors...</p>
                </div>
              ) : editors.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-gray-400 text-sm italic font-medium">No active editors found.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {editors.map((editor) => (
                    <div 
                      key={editor._id}
                      className="group p-4 bg-gray-50 hover:bg-indigo-50 border border-gray-100 hover:border-indigo-200 rounded-2xl transition-all flex items-center justify-between cursor-pointer"
                      onClick={() => handleAssignSubmit(editor._id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center overflow-hidden">
                          <img 
                            src={`https://ui-avatars.com/api/?name=${editor.firstName}+${editor.lastName}&background=random`} 
                            alt={editor.firstName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-black text-gray-800 uppercase tracking-tight">{editor.firstName} {editor.lastName}</p>
                          <p className="text-[10px] text-gray-500 font-bold italic">{editor.email}</p>
                        </div>
                      </div>
                      <div className="p-2 bg-white text-gray-400 group-hover:text-indigo-600 rounded-lg border border-gray-100 group-hover:border-indigo-200 transition-all shadow-sm">
                        <FaUserPlus className="w-3 h-3" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {isModalOpen && selectedPaper && (
        <PaperDetailsModal
          paper={selectedPaper}
          onClose={() => { setIsModalOpen(false); setSelectedPaper(null); }}
        />
      )}
    </div>
  );
};

export default PaperManagement;
