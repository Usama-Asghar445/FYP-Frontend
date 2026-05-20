import React, { useState, useEffect } from "react";
import { FaTimes, FaSearch, FaUserCheck, FaSpinner } from "react-icons/fa";
import { getRelatedUsers } from "../../../services/api/user/api";
import { assignReviewer, assignToAssociateEditor } from "../../../services/api/paper/api";
import { showError, showSuccess } from "../../../utils/swal";

const AssignReviewerModal = ({ paper, onClose, onAssigned, isReadOnly = false, roleFilter = "Reviewer" }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [assigningId, setAssigningId] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getRelatedUsers();
        if (res.success && res.data) {
          // Dynamic filtering based on roleFilter prop
          if (roleFilter === "Associate Editor") {
            setUsers(res.data.associateEditors || []);
          } else {
            setUsers(res.data.reviewers || []);
          }
        }
      } catch (error) {
        showError(error.message || "Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleAssign = async (targetId) => {
    setAssigningId(targetId);
    try {
      if (roleFilter === "Associate Editor") {
        await assignToAssociateEditor(paper._id, targetId);
        showSuccess("Associate Editor successfully assigned!");
      } else {
        await assignReviewer(paper._id, targetId);
        showSuccess("Reviewer successfully assigned!");
      }
      onAssigned();
    } catch (error) {
      showError(error.message || `Failed to assign ${roleFilter}`);
    } finally {
      setAssigningId(null);
    }
  };

  const filteredUsers = users.filter((r) =>
    `${r.firstName} ${r.lastName} ${r.email}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!paper) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-fade-in-up">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between z-10 rounded-t-2xl">
          <div>
            <h2 className="text-base sm:text-lg font-black text-gray-800 tracking-tight">Assign Reviewer</h2>
            <p className="text-[9px] sm:text-[11px] text-gray-400 mt-0.5 truncate max-w-[150px] sm:max-w-md italic">
              {paper.paperDetails.title}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 sm:p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <FaTimes className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="relative mb-3 sm:mb-5">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[10px] sm:text-xs" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 sm:pl-11 pr-4 py-2 sm:py-3 rounded-xl border border-gray-100 bg-gray-50 text-[11px] sm:text-xs font-bold outline-none focus:bg-white focus:border-blue-200 transition-all"
            />
          </div>

          <div className="max-h-[50vh] overflow-y-auto space-y-3 pr-2">
            {loading ? (
              <div className="flex items-center justify-center py-10 text-gray-400">
                <FaSpinner className="w-8 h-8 animate-spin" />
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-500 font-medium">No available {roleFilter}s found in this area.</p>
              </div>
            ) : (
              filteredUsers.map((userItem) => {
                const isAlreadyAssigned = paper.reviewers?.some(r => r.reviewerId?._id === userItem._id || r.reviewerId === userItem._id) || 
                                          (paper.assignedAssociateEditor?._id === userItem._id || paper.assignedAssociateEditor === userItem._id);
                                return (
                  <div
                    key={userItem._id}
                    className={`p-3 sm:p-4 rounded-xl border flex items-center justify-between transition-all ${
                      isAlreadyAssigned ? "bg-gray-50 border-gray-100" : "bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 text-blue-600 rounded-full flex flex-col items-center justify-center font-bold text-xs sm:text-sm">
                        {userItem.firstName[0]}{userItem.lastName[0]}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[11px] sm:text-sm font-bold text-gray-800 truncate">{userItem.firstName} {userItem.lastName}</h4>
                        <p className="text-[9px] sm:text-xs text-gray-400 font-medium truncate">{userItem.email}</p>
                        <p className="text-[8px] sm:text-[10px] font-black text-blue-500 mt-0.5 sm:mt-1 uppercase tracking-tighter">{userItem.institution || "Independent"}</p>
                      </div>
                    </div>
                    {!isReadOnly && (
                      <button
                        disabled={isAlreadyAssigned || assigningId === userItem._id}
                        onClick={() => handleAssign(userItem._id)}
                        className={`px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-sm font-bold rounded-lg transition-all flex items-center gap-1.5 sm:gap-2 ${
                          isAlreadyAssigned
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                        }`}
                      >
                        {assigningId === userItem._id ? (
                          <><FaSpinner className="animate-spin"/> Selecting</>
                        ) : isAlreadyAssigned ? (
                          <><FaUserCheck /> Selected</>
                        ) : (
                          "Select"
                        )}
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignReviewerModal;
