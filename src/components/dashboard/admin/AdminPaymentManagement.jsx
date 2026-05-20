import React, { useState, useEffect } from "react";
import {
  FaSearch,
  FaCheck,
  FaTimes,
  FaFileAlt,
  FaEye,
  FaImage,
  FaPlus,
  FaPaperPlane,
  FaCalendarAlt,
  FaDollarSign,
  FaCommentDots,
  FaGlobe
} from "react-icons/fa";
import { getPapers, adminCreatePaymentSlip, adminVerifyPayment, togglePublicVisibility } from "../../../services/api/paper/api";
import { showSuccess, showError } from "../../../utils/swal";
import PaperDetailsModal from "../chief-editor/PaperDetailsModal";
import { getImageUrl } from "../../../utils/imageUrl";

const AdminPaymentManagement = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  
  const [showSlipModal, setShowSlipModal] = useState(false);
  const [slipData, setSlipData] = useState({
    paperId: "",
    paymentAmount: "",
    paymentDetails: "",
    paymentDueDate: ""
  });

  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyData, setVerifyData] = useState({
    paperId: "",
    status: "",
    comments: ""
  });

  useEffect(() => {
    fetchPapers();
  }, []);

  const fetchPapers = async () => {
    setLoading(true);
    try {
      // Admin should be able to see all papers
      const res = await getPapers();
      if (res.success) {
        // We care about Accepted, Payment Pending, , Payment Failed, Published
        const relevantStatuses = ["Accepted", "Payment Pending", "Payment Verification", "Payment Failed", "Published"];
        setPapers(res.data.filter(p => relevantStatuses.includes(p.status)));
      }
    } catch (error) {
      showError(error.message || "Failed to fetch papers");
    } finally {
      setLoading(false);
    }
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

  const handleCreateSlip = async () => {
    if (!slipData.paymentAmount || !slipData.paymentDetails || !slipData.paymentDueDate) {
      return showError("Please fill all fields");
    }
    try {
      const res = await adminCreatePaymentSlip(slipData.paperId, slipData);
      if (res.success) {
        showSuccess("Payment slip sent to author");
        setShowSlipModal(false);
        fetchPapers();
      }
    } catch (error) {
      showError(error.message);
    }
  };

  const handleVerification = async () => {
    if (!verifyData.comments && verifyData.status === "Payment Failed") {
      return showError("Please provide a reason for rejection");
    }
    try {
      const res = await adminVerifyPayment(verifyData.paperId, {
        status: verifyData.status,
        comments: verifyData.comments
      });
      if (res.success) {
        showSuccess(`Payment ${verifyData.status === "Published" ? "Accepted" : "Rejected"}`);
        setShowVerifyModal(false);
        fetchPapers();
      }
    } catch (error) {
      showError(error.message);
    }
  };

  const filteredPapers = papers.filter((paper) => {
    const matchesSearch =
      paper.paperDetails.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.paperDetails.correspondingName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || paper.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4 lg:space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between bg-white p-3 lg:p-4 rounded-2xl lg:rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-1 min-w-max">
          <h2 className="text-lg lg:text-xl font-black text-slate-800 tracking-tighter uppercase">Payment <span className="text-blue-600">Records</span></h2>
          <p className="text-[10px] lg:text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Financial tracking & verification</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
           <div className="relative w-full sm:w-64">
             <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
             <input
               type="text"
               placeholder="Search..."
               className="w-full pl-11 pr-4 py-2 bg-gray-50 border-0 rounded-xl text-xs lg:text-sm outline-none focus:ring-2 focus:ring-blue-100"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 scrollbar-none">
            {["All", "Accepted", "Payment Pending", ].map(f => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`flex-shrink-0 px-3 py-2 rounded-lg lg:rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                  statusFilter === f ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200" : "bg-gray-50 text-gray-400 border-gray-100"
                }`}
              >
                {f}
              </button>
            ))}
           </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl lg:rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
        {loading ? (
          <div className="p-12 lg:p-20 text-center flex flex-col items-center">
             <div className="w-10 h-10 lg:w-12 lg:h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
             <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Processing...</p>
          </div>
        ) : filteredPapers.length === 0 ? (
          <div className="p-12 lg:p-20 text-center text-gray-400 font-bold italic text-xs lg:text-sm">No payment records found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[700px] lg:min-w-0">
              <thead>
                <tr className="bg-slate-900 border-b border-gray-100 text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <th className="px-5 lg:px-8 py-4 lg:py-5">Paper & Author</th>
                  <th className="px-4 lg:px-6 py-4 lg:py-5">Status</th>
                  <th className="px-8 py-4 lg:py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredPapers.map(paper => (
                  <tr key={paper._id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-5 lg:px-8 py-4 lg:py-6 min-w-[200px]">
                      <p className="font-bold text-slate-800 text-[13px] lg:text-sm leading-tight mb-1 uppercase tracking-tight line-clamp-2 break-words">{paper.paperDetails.title}</p>
                      <p className="text-[9px] lg:text-[10px] font-bold text-gray-400 uppercase tracking-widest truncate">{paper.paperDetails.correspondingName}</p>
                    </td>
                    <td className="px-4 lg:px-6 py-4 lg:py-6">
                       <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border text-center ${
                         paper.status === "Payment Verification" ? "bg-blue-50 text-blue-600 border-blue-200 animate-pulse" :
                         paper.status === "Accepted" ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                         paper.status === "Payment Pending" ? "bg-amber-50 text-amber-600 border-amber-200" :
                         "bg-gray-50 text-gray-400 border-gray-200"
                       }`}>
                         {paper.status}
                       </span>
                    </td>
                    <td className="px-5 lg:px-8 py-4 lg:py-6">
                      <div className="flex items-center justify-end gap-1.5 lg:gap-2">
                        {paper.status === "Accepted" && (
                          <button 
                            onClick={() => {
                              setSlipData({...slipData, paperId: paper._id});
                              setShowSlipModal(true);
                            }}
                            className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg"
                          >
                            <FaPlus className="hidden sm:block" /> Slip
                          </button>
                        )}

                        {paper.status === "Published" && (
                          <button 
                            onClick={() => handleTogglePublic(paper._id, paper.isPublic)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all shadow-lg ${
                              paper.isPublic 
                                ? "bg-rose-500 text-white hover:bg-rose-600" 
                                : "bg-blue-600 text-white hover:bg-blue-700"
                            }`}
                          >
                            <FaGlobe className="hidden sm:block" /> {paper.isPublic ? "Hide from Public" : "Public Paper"}
                          </button>
                        )}

                        {paper.status === "Payment Verification" && (
                          <button 
                            onClick={() => {
                              setVerifyData({...verifyData, paperId: paper._id, status: "Published"});
                              setSelectedPaper(paper);
                              setShowVerifyModal(true);
                            }}
                            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg"
                          >
                            <FaCheck className="hidden sm:block" /> Verify
                          </button>
                        )}

                        <button onClick={() => { setSelectedPaper(paper); setIsDetailsModalOpen(true); }} className="p-2 lg:p-2.5 bg-slate-100 text-slate-400 rounded-lg lg:rounded-xl hover:bg-slate-900 hover:text-white transition-all">
                          <FaEye className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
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

      {/* Slip Modal */}
      {showSlipModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
           <div className="bg-white rounded-2xl lg:rounded-3xl w-full max-w-md p-6 lg:p-8 shadow-2xl animate-in zoom-in duration-300">
              <div className="flex items-center justify-between mb-6 lg:mb-8">
                 <h3 className="text-lg lg:text-xl font-black text-slate-800 uppercase tracking-tighter italic">Generate Slip</h3>
                 <button onClick={() => setShowSlipModal(false)} className="text-gray-400 hover:text-rose-500 transition-all"><FaTimes /></button>
              </div>
              
              <div className="space-y-4 lg:space-y-6">
                 <div>
                    <label className="text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Amount (USD)</label>
                    <div className="relative">
                       <FaDollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                       <input 
                         type="number"
                         value={slipData.paymentAmount}
                         onChange={(e) => setSlipData({...slipData, paymentAmount: e.target.value})}
                         className="w-full pl-11 pr-4 py-2.5 lg:py-3 bg-gray-50 border-0 rounded-xl lg:rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 font-bold text-sm lg:text-base"
                         placeholder="100"
                       />
                    </div>
                 </div>

                 <div>
                    <label className="text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Instructions</label>
                    <textarea 
                      value={slipData.paymentDetails}
                      onChange={(e) => setSlipData({...slipData, paymentDetails: e.target.value})}
                      className="w-full px-5 py-3 lg:py-4 bg-gray-50 border-0 rounded-xl lg:rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 font-bold text-[11px] lg:text-sm"
                      placeholder="Bank info..."
                      rows="3"
                    />
                 </div>

                 <div>
                    <label className="text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5 lg:mb-2">Due Date</label>
                    <div className="relative">
                       <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                       <input 
                         type="date"
                         value={slipData.paymentDueDate}
                         onChange={(e) => setSlipData({...slipData, paymentDueDate: e.target.value})}
                         className="w-full pl-11 pr-4 py-2.5 lg:py-3 bg-gray-50 border-0 rounded-xl lg:rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 font-bold text-xs lg:text-sm"
                       />
                    </div>
                 </div>

                 <button 
                   onClick={handleCreateSlip}
                   className="w-full py-4 bg-slate-900 text-white rounded-xl lg:rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 text-xs lg:text-sm"
                 >
                    <FaPaperPlane /> Send Slip
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Verification Modal */}
      {showVerifyModal && selectedPaper && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
           <div className="bg-white rounded-2xl lg:rounded-3xl w-full max-w-2xl p-6 lg:p-8 shadow-2xl animate-in zoom-in duration-300 flex flex-col max-h-[95vh]">
              <div className="flex items-center justify-between mb-6 lg:mb-8 flex-shrink-0">
                 <h3 className="text-lg lg:text-xl font-black text-slate-800 uppercase italic tracking-tighter">Verification Panel</h3>
                 <button onClick={() => setShowVerifyModal(false)} className="text-gray-400 hover:text-rose-500 transition-all"><FaTimes /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-6 lg:space-y-8 pr-2">
                 <div className="grid grid-cols-2 gap-3 lg:gap-4">
                    <div className="bg-gray-50 p-4 lg:p-6 rounded-2xl lg:rounded-3xl border border-gray-100 text-center sm:text-left">
                       <p className="text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Expected</p>
                       <p className="text-xl lg:text-2xl font-black text-slate-900 tracking-tighter italic">${selectedPaper.paymentAmount}</p>
                    </div>
                    <div className="bg-blue-50 p-4 lg:p-6 rounded-2xl lg:rounded-3xl border border-blue-100 text-center sm:text-left">
                       <p className="text-[9px] lg:text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Status</p>
                       <p className="text-[9px] lg:text-xs font-black text-blue-600 uppercase tracking-widest">Verification</p>
                    </div>
                 </div>

                 {selectedPaper.paymentScreenshot ? (
                   <div className="space-y-3">
                      <p className="text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <FaImage /> Payment Receipt
                      </p>
                      <div className="rounded-2xl lg:rounded-3xl border-4 lg:border-8 border-gray-100 overflow-hidden shadow-sm group relative bg-slate-50">
                         <img 
                           src={getImageUrl(selectedPaper.paymentScreenshot.url)} 
                           alt="slip" 
                           className="w-full object-contain max-h-[300px] lg:max-h-[500px]" 
                           onError={(e) => {
                             e.target.onerror = null;
                             e.target.src = "https://placehold.co/400x600?text=Receipt+Not+Found";
                           }}
                         />
                         <a 
                           href={getImageUrl(selectedPaper.paymentScreenshot.url)} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-2"
                         >
                           <FaEye className="text-2xl" />
                           <span className="font-black text-[10px] uppercase tracking-widest">Open Original</span>
                         </a>
                      </div>
                   </div>
                 ) : (
                   <div className="p-8 lg:p-10 bg-rose-50 text-rose-500 rounded-2xl lg:rounded-3xl text-center border-2 border-dashed border-rose-200">
                      <FaTimes className="mx-auto text-2xl lg:text-3xl mb-3" />
                      <p className="font-bold text-xs lg:text-sm">No proof provided yet.</p>
                   </div>
                 )}

                 <div className="space-y-3">
                    <p className="text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                      <FaCommentDots /> Admin Memo
                    </p>
                    <textarea 
                      value={verifyData.comments}
                      onChange={(e) => setVerifyData({...verifyData, comments: e.target.value})}
                      className="w-full px-4 lg:px-5 py-3 lg:py-4 bg-gray-50 border-0 rounded-xl lg:rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 font-bold text-[11px] lg:text-sm italic"
                      placeholder="Feedback to author..."
                      rows="2"
                    />
                 </div>
              </div>

              <div className="pt-6 lg:pt-8 border-t border-gray-100 grid grid-cols-2 gap-3 lg:gap-4 flex-shrink-0">
                 <button 
                   onClick={() => { setVerifyData({...verifyData, status: "Published"}); handleVerification(); }}
                   className="py-3.5 lg:py-4 bg-emerald-600 text-white rounded-xl lg:rounded-2xl font-black uppercase tracking-widest shadow-lg text-[10px] lg:text-xs flex items-center justify-center gap-2"
                 >
                    <FaCheck className="hidden sm:block" /> Approve
                 </button>
                 <button 
                   onClick={() => { setVerifyData({...verifyData, status: "Payment Failed"}); handleVerification(); }}
                   className="py-3.5 lg:py-4 bg-rose-600 text-white rounded-xl lg:rounded-2xl font-black uppercase tracking-widest shadow-lg text-[10px] lg:text-xs flex items-center justify-center gap-2"
                 >
                    <FaTimes className="hidden sm:block" /> Reject
                 </button>
              </div>
           </div>
        </div>
      )}
      {/* Paper Details Modal */}
      {isDetailsModalOpen && selectedPaper && (
        <PaperDetailsModal
          paper={selectedPaper}
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminPaymentManagement;
