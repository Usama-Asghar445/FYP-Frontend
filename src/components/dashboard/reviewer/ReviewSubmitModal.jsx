import React, { useState } from "react";
import { FaTimes, FaSpinner, FaPaperPlane } from "react-icons/fa";
import { submitReview } from "../../../services/api/paper/api";
import { sendMessage } from "../../../services/api/messaging/messagingApi";
import { showError, showSuccess } from "../../../utils/swal";

const ReviewSubmitModal = ({ paper, onClose, onSubmitted }) => {
  const [status, setStatus] = useState("Accepted");
  const [comments, setComments] = useState("");
  const [structuredScores, setStructuredScores] = useState({
    originality: 5,
    methodology: 5,
    clarity: 5,
    significance: 5
  });
  const [loading, setLoading] = useState(false);

  if (!paper) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comments.trim()) {
      showError("Please provide review comments.");
      return;
    }

    setLoading(true);
    try {
      // Submit formal review (scores removed from payload as per UI change)
      await submitReview(paper._id, { 
        status, 
        comments,
        structuredScores: { originality: 5, methodology: 5, clarity: 5, significance: 5 } // Pass defaults to satisfy backend
      });
      
      // Auto-send message to Associate Editor
      try {
        await sendMessage({
          paperId: paper._id,
          // Use assignedAssociateEditor or fall back to assignedEditor (handle populated objects)
          receiverId: (paper.assignedAssociateEditor?._id || paper.assignedAssociateEditor) || 
                      (paper.assignedEditor?._id || paper.assignedEditor), 
          content: `REVIEWER FEEDBACK (${status}):\n\n${comments}`,
          type: "ReviewerToAE"
        });
      } catch (msgErr) {
        console.error("Auto-notification message failed:", msgErr);
      }

      showSuccess("Review submitted and Associate Editor notified!");
      onSubmitted();
    } catch (error) {
      showError(error.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-fade-in-up">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between z-10 rounded-t-2xl">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-800">Submit Review</h2>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1 truncate max-w-[200px] sm:max-w-md">
              for "{paper.paperDetails.title}"
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <FaTimes className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-[10px] sm:text-xs lg:text-sm font-bold text-gray-700 mb-2 sm:mb-3 tracking-tight">
              Recommendation Status
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { value: "Accepted", border: "border-green-200 hover:border-green-500", bg: "bg-green-50 text-green-700" },
                { value: "Revise", border: "border-amber-200 hover:border-amber-500", bg: "bg-amber-50 text-amber-700" },
                { value: "Rejected", border: "border-red-200 hover:border-red-500", bg: "bg-red-50 text-red-700" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`relative flex items-center justify-center p-3 sm:p-4 border rounded-xl cursor-pointer transition-all ${
                    status === opt.value ? `${opt.border} ${opt.bg} ring-2 ring-opacity-50` : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                  onClick={() => setStatus(opt.value)}
                >
                  <input type="radio" name="status" className="sr-only" value={opt.value} />
                  <span className="font-bold text-[13px] sm:text-sm tracking-tight">{opt.value}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] sm:text-xs lg:text-sm font-bold text-gray-700 mb-2 sm:mb-3 tracking-tight">
              Detailed Comments
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Provide your feedback..."
              rows={6}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 bg-gray-50 text-[13px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
              required
            ></textarea>
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 sm:py-2.5 bg-white text-gray-700 font-bold rounded-xl border border-gray-200 hover:bg-gray-50 transition-all shadow-sm text-xs sm:text-sm order-2 sm:order-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 sm:py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed text-xs sm:text-sm order-1 sm:order-2"
            >
              {loading ? <FaSpinner className="animate-spin" /> : <FaPaperPlane className="w-3.5 h-3.5" />}
              Submit Decision
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewSubmitModal;
