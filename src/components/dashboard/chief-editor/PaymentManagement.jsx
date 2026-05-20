import React, { useState, useEffect } from "react";
import {
  FaSearch,
  FaCheck,
  FaTimes,
  FaFileAlt,
  FaEye,
  FaDollarSign,
  FaCreditCard,
  FaImage,
  FaCheckCircle,
  FaExclamationCircle
} from "react-icons/fa";
import {
  getChiefEditorPapers,
  setPaymentFee,
  verifyPayment
} from "../../../services/api/chief-editor/api";
import { showSuccess, showError } from "../../../utils/swal";
import PaperDetailsModal from "./PaperDetailsModal";
import { getImageUrl } from "../../../utils/imageUrl";

const PaymentManagement = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchPapers();
  }, []);

  const fetchPapers = async () => {
    setLoading(true);
    try {
      const res = await getChiefEditorPapers();
      if (res.success) {
        // Filter only payment related statuses
        const paymentStatuses = ["Payment Pending", "Payment Verification", "Payment Failed", "Published"];
        setPapers(res.data.filter(p => paymentStatuses.includes(p.status)));
      }
    } catch (error) {
      showError(error.message || "Failed to fetch papers");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id, status) => {
    try {
      const res = await verifyPayment(id, status);
      if (res.success) {
        showSuccess(`Payment ${status === "Published" ? "Accepted" : "Rejected"} successfully`);
        fetchPapers();
      }
    } catch (error) {
      showError(error.message || "Action failed");
    }
  };

  const filteredPapers = papers.filter((paper) => {
    const matchesSearch =
      paper.paperDetails.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.paperDetails.correspondingName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || paper.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const base = "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border";
    switch (status) {
      case "Payment Pending": return `${base} bg-amber-50 text-amber-600 border-amber-200`;
      case "Payment Verification": return `${base} bg-blue-50 text-blue-600 border-blue-200 animate-pulse`;
      case "Published": return `${base} bg-emerald-50 text-emerald-600 border-emerald-200`;
      case "Payment Failed": return `${base} bg-red-50 text-red-600 border-red-200`;
      default: return `${base} bg-gray-50 text-gray-500 border-gray-200`;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title or author..."
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border-0 rounded-xl text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {["All", "Payment Pending", "Payment Verification", "Published"].map(f => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === f ? "bg-blue-600 text-white shadow-lg" : "bg-gray-50 text-gray-500 border border-gray-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-20 text-center">Loading...</div>
        ) : filteredPapers.length === 0 ? (
          <div className="p-20 text-center text-gray-400 font-bold italic">No payment records found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Paper & Author</th>
                  <th className="px-6 py-4 text-center">Amount</th>
                  <th className="px-6 py-4 text-center">Screenshot</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredPapers.map(paper => (
                  <tr key={paper._id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-5">
                      <p className="font-bold text-gray-800 text-sm">{paper.paperDetails.title}</p>
                      <p className="text-xs text-gray-400">{paper.paperDetails.correspondingName}</p>
                    </td>
                    <td className="px-6 py-5 text-center font-black text-blue-600">
                      {paper.paymentAmount ? `$${paper.paymentAmount}` : "Not Set"}
                    </td>
                    <td className="px-6 py-5 text-center">
                      {paper.paymentScreenshot ? (
                        <a href={getImageUrl(paper.paymentScreenshot.url)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase hover:bg-blue-600 hover:text-white transition-all">
                          <FaImage /> View
                        </a>
                      ) : (
                        <span className="text-gray-300 italic text-[10px]">No Proof</span>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <span className={getStatusBadge(paper.status)}>{paper.status}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-center gap-2">
                        {paper.status === "Payment Verification" && (
                          <>
                            <button onClick={() => handleVerify(paper._id, "Published")} className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all shadow-sm" title="Accept Payment">
                              <FaCheck />
                            </button>
                            <button onClick={() => handleVerify(paper._id, "Payment Failed")} className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all shadow-sm" title="Reject Payment">
                              <FaTimes />
                            </button>
                          </>
                        )}
                        <button onClick={() => { setSelectedPaper(paper); setIsModalOpen(true); }} className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                          <FaEye />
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

      {isModalOpen && selectedPaper && (
        <PaperDetailsModal
          paper={selectedPaper}
          onClose={() => { setIsModalOpen(false); setSelectedPaper(null); }}
        />
      )}
    </div>
  );
};

export default PaymentManagement;
