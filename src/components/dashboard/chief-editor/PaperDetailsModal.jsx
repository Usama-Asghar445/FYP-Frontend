import React, { useState } from "react";
import {
  FaTimes,
  FaFilePdf,
  FaImage,
  FaFileArchive,
  FaDownload,
  FaUser,
  FaGlobe,
  FaBuilding,
  FaEnvelope,
  FaCheck,
  FaCheckCircle,
  FaEye,
} from "react-icons/fa";
import {
  setPaymentFee,
  verifyPayment,
} from "../../../services/api/chief-editor/api";
import { showSuccess, showError } from "../../../utils/swal";
import { openInNewTab, downloadFile } from "../../../utils/openInNewTab";
import { getImageUrl } from "../../../utils/imageUrl";
import PlagiarismReportModal from "../editor/PlagiarismReportModal";

const PaperDetailsModal = ({ paper, onClose }) => {
  const [viewingPlagiarism, setViewingPlagiarism] = useState(null);

  if (!paper) return null;

  const { paperDetails, authors, paperFiles, status, createdAt, paymentScreenshot, paymentAmount } = paper;
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "Admin";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-800">
              Paper Details
            </h2>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">
              Submitted on {new Date(createdAt).toLocaleDateString()}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 sm:p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <FaTimes className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 md:p-8 space-y-6 sm:y-8">
          {/* Section 1: Paper Information */}
          <section>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-1 h-5 sm:h-6 bg-blue-600 rounded-full"></div>
              <h3 className="text-base sm:text-lg font-bold text-gray-800">
                General Information
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 bg-gray-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-100">
              <div className="md:col-span-2 overflow-hidden">
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 tracking-tight block mb-0.5 sm:mb-1">
                  Title
                </span>
                <p className="text-base sm:text-lg font-bold text-gray-800 leading-tight break-words">
                  {paperDetails.title}
                </p>
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 tracking-tight block mb-0.5 sm:mb-1">
                  Running Title
                </span>
                <p className="text-xs sm:text-sm font-medium text-gray-700 italic">
                  {paperDetails.runningTitle}
                </p>
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 tracking-tight block mb-0.5 sm:mb-1">
                  Type
                </span>
                <span className="px-2 py-0.5 sm:px-3 sm:py-1 bg-indigo-100 text-indigo-700 rounded-full text-[10px] sm:text-xs font-bold tracking-tight">
                  {paperDetails.type}
                </span>
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 tracking-tight block mb-0.5 sm:mb-1">
                  Area of Research
                </span>
                <p className="text-xs sm:text-sm font-medium text-gray-700">
                  {paper.areaOfResearch || "N/A"}
                </p>
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 tracking-tight block mb-0.5 sm:mb-1">
                  Subject / Field
                </span>
                <p className="text-xs sm:text-sm font-medium text-gray-700">
                  {paperDetails.subject}
                </p>
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 tracking-tight block mb-0.5 sm:mb-1">
                  Keywords
                </span>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-1">
                  {paperDetails.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-1.5 py-0.5 sm:px-2 sm:py-0.5 bg-white border border-gray-200 text-gray-600 rounded text-[10px] sm:text-[11px] font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 tracking-tight block mb-0.5 sm:mb-1">
                  Abstract
                </span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-justify bg-white p-3 sm:p-4 rounded-xl border border-gray-100">
                  {paperDetails.abstract}
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Corresponding Author */}
          <section>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-1 h-5 sm:h-6 bg-emerald-600 rounded-full"></div>
              <h3 className="text-base sm:text-lg font-bold text-gray-800">
                Corresponding Author
              </h3>
            </div>
            <div className="bg-emerald-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-emerald-100 flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200 flex-shrink-0">
                <FaUser className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-base sm:text-lg font-bold text-emerald-900 truncate">
                  {paperDetails.correspondingName}
                </p>
                <p className="text-[11px] sm:text-sm text-emerald-600 flex items-center gap-1.5 sm:gap-2 truncate">
                  <FaEnvelope className="w-3 h-3" />{" "}
                  {paperDetails.correspondingEmail}
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: All Authors */}
          <section>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-1 h-5 sm:h-6 bg-purple-600 rounded-full"></div>
              <h3 className="text-base sm:text-lg font-bold text-gray-800">
                Authors List ({authors.length})
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {authors.map((author, index) => (
                <div
                  key={index}
                  className="p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-xs">
                      {index + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-gray-800 text-sm truncate">
                        {author.fullName}
                      </p>
                      <p className="text-xs text-gray-500 mb-2 truncate">
                        {author.email}
                      </p>
                      <div className="space-y-1">
                        <p className="text-[11px] text-gray-400 flex items-center gap-1.5">
                          <FaGlobe className="w-2.5 h-2.5" /> {author.country}
                        </p>
                        <p className="text-[11px] text-gray-400 flex items-center gap-1.5 truncate">
                          <FaBuilding className="w-2.5 h-2.5" />{" "}
                          {author.affiliation}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Files */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-orange-600 rounded-full"></div>
              <h3 className="text-lg font-bold text-gray-800">
                Files & Documents
              </h3>
            </div>
            <div className="space-y-4">
              {/* Main Paper */}
              <div className="p-3 sm:p-4 bg-orange-50 rounded-xl sm:rounded-2xl border border-orange-100 flex items-center justify-between group gap-2">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="p-2 sm:p-3 bg-white rounded-lg sm:rounded-xl text-orange-600 shadow-sm border border-orange-100 flex-shrink-0">
                    <FaFilePdf className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] sm:text-[10px] font-black text-orange-400 tracking-tight">
                      Main Manuscript
                    </span>
                    <p
                      onClick={() => openInNewTab(paperFiles.paper.url)}
                      className="text-[12px] sm:text-sm font-bold text-orange-900 group-hover:underline cursor-pointer truncate"
                    >
                      {paperFiles.paper.name}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1.5 sm:gap-2 flex-shrink-0">
                  <button
                    onClick={() => openInNewTab(paperFiles.paper.url)}
                    className="p-2.5 bg-white text-orange-600 rounded-xl hover:bg-orange-600 hover:text-white transition-all shadow-sm border border-orange-200"
                    title="View PDF"
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() =>
                      downloadFile(paperFiles.paper.url, paperFiles.paper.name)
                    }
                    className="p-2.5 bg-white text-orange-600 rounded-xl hover:bg-orange-600 hover:text-white transition-all shadow-sm border border-orange-200"
                    title="Download PDF"
                  >
                    <FaDownload />
                  </button>
                </div>
              </div>

              {/* Figures */}
              {paperFiles.figuresDetails.length > 0 && (
                <div>
                  <h4 className="text-[10px] sm:text-xs font-black text-gray-400 mb-2 sm:mb-3 ml-1">
                    Figures ({paperFiles.figuresDetails.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {paperFiles.figuresDetails.map((file, i) => (
                      <div
                        key={i}
                        className="p-3 bg-white border border-gray-100 rounded-xl flex items-center justify-between hover:border-blue-200 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <FaImage className="text-blue-400 flex-shrink-0" />
                          <p className="text-[13px] font-medium text-gray-700 truncate">
                            {file.name}
                          </p>
                        </div>
                        <button
                          onClick={() => openInNewTab(file.url)}
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <FaEye className="w-3.5 h-3.5 mr-2" />
                        </button>
                        <button
                          onClick={() => downloadFile(file.url, file.name)}
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <FaDownload className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Supplementary */}
              {paperFiles.supplementaryDetails.length > 0 && (
                <div>
                  <h4 className="text-[10px] sm:text-xs font-black text-gray-400 mt-3 sm:mt-4 mb-2 sm:mb-3 ml-1">
                    Supplementary Materials (
                    {paperFiles.supplementaryDetails.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {paperFiles.supplementaryDetails.map((file, i) => (
                      <div
                        key={i}
                        className="p-3 bg-white border border-gray-100 rounded-xl flex items-center justify-between hover:border-purple-200 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <FaFileArchive className="text-purple-400 flex-shrink-0" />
                          <p className="text-[13px] font-medium text-gray-700 truncate">
                            {file.name}
                          </p>
                        </div>
                        <button
                          onClick={() => openInNewTab(file.url)}
                          className="text-gray-400 hover:text-purple-600 transition-colors"
                        >
                          <FaEye className="w-3.5 h-3.5 mr-2" />
                        </button>
                        <button
                          onClick={() => downloadFile(file.url, file.name)}
                          className="text-gray-400 hover:text-purple-600 transition-colors"
                        >
                          <FaDownload className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Section 5: Plagiarism Report */}
          {paper.plagiarism && paper.plagiarism.status !== "Not Checked" && (
            <section className="animate-fade-in">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-1 h-5 sm:h-6 bg-rose-600 rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800">
                  Plagiarism Analysis
                </h3>
              </div>
              <div
                className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border cursor-pointer hover:shadow-lg transition-all ${
                  paper.plagiarism.status === "High"
                    ? "bg-rose-50 border-rose-100"
                    : paper.plagiarism.status === "Medium"
                    ? "bg-amber-50 border-amber-100"
                    : "bg-emerald-50 border-emerald-100"
                }`}
                onClick={() => setViewingPlagiarism(paper)}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center text-white shadow-lg flex-shrink-0 ${
                        paper.plagiarism.score >= 40
                          ? "bg-rose-600 shadow-rose-200"
                          : paper.plagiarism.score >= 20
                          ? "bg-amber-500 shadow-amber-200"
                          : "bg-emerald-600 shadow-emerald-200"
                      }`}
                    >
                      <span className="text-lg sm:text-xl font-black">
                        {paper.plagiarism.score}%
                      </span>
                      <span className="text-[7px] sm:text-[8px] font-black uppercase">
                        Similarity
                      </span>
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-black text-gray-900 tracking-tight">
                        Status:{" "}
                        <span
                          className={
                            paper.plagiarism.status === "High"
                              ? "text-rose-600"
                              : paper.plagiarism.status === "Medium"
                              ? "text-amber-600"
                              : "text-emerald-600"
                          }
                        >
                          {paper.plagiarism.status} Risk
                        </span>
                      </p>
                      <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 tracking-tight mt-0.5 sm:mt-1">
                        Verified on{" "}
                        {new Date(
                          paper.plagiarism.checkedAt,
                        ).toLocaleDateString()}{" "}
                        - Click to view full report
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Section 6: Revision History */}
          {paper.revisions && paper.revisions.length > 0 && (
            <section className="animate-fade-in">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-1 h-5 sm:h-6 bg-amber-500 rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800">
                  Revision History
                </h3>
              </div>
              <div className="space-y-4">
                {paper.revisions.map((rev, i) => (
                  <div
                    key={i}
                    className="p-4 sm:p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-amber-200 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center font-black text-xs">
                          P{i + 1}
                        </div>
                        <span className="text-sm font-black text-gray-800">
                          Phase {i + 1}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-gray-400">
                        Submitted:{" "}
                        {new Date(rev.submittedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100">
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-1">
                          Title at this phase
                        </span>
                        <p className="text-xs font-bold text-gray-700 line-clamp-1">
                          {rev.paperDetails?.title || "N/A"}
                        </p>
                      </div>
                      <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-1">
                            Manuscript File
                          </span>
                          <p className="text-xs font-bold text-blue-600 truncate max-w-[150px]">
                            {rev.paperFiles?.paper?.name || "File link"}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              openInNewTab(rev.paperFiles?.paper?.url)
                            }
                            className="p-1.5 bg-white text-blue-600 rounded-lg border border-blue-100 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                            title="View Revision"
                          >
                            <FaEye className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() =>
                              downloadFile(
                                rev.paperFiles?.paper?.url,
                                rev.paperFiles?.paper?.name,
                              )
                            }
                            className="p-1.5 bg-white text-blue-600 rounded-lg border border-blue-100 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                            title="Download Revision"
                          >
                            <FaDownload className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section 7: Reviewer Feedback */}
          {paper.reviewers && paper.reviewers.length > 0 && (
            <section className="animate-fade-in">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-1 h-5 sm:h-6 bg-indigo-600 rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800">
                  Reviewer Feedback
                </h3>
              </div>
              <div className="space-y-4">
                {paper.reviewers.map((rev, i) => (
                  <div
                    key={i}
                    className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-[10px] sm:text-xs">
                          R{i + 1}
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-gray-700">
                          Reviewer {i + 1}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-black tracking-tight ${
                          rev.status === "Reviewed"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        {rev.status}
                      </span>
                    </div>
                    {rev.comments ? (
                      <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-xl italic border border-gray-50">
                        "{rev.comments}"
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 italic">
                        No comments submitted yet.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section 6: Payment Info */}
          {((isAdmin && (status === "Payment Pending" || status === "Payment Verification")) ||
            status === "Published" ||
            status === "Payment Failed") && (
            <section className="animate-fade-in">
              {isAdmin && (
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <div className="w-1 h-5 sm:h-6 bg-blue-600 rounded-full"></div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-800">
                    Payment Management
                  </h3>
                </div>
              )}

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-6">
                {isAdmin && paper.status === "Payment Pending" && (
                  <div className="space-y-3 sm:space-y-4">
                    <p className="text-[10px] font-bold text-slate-700 tracking-tight">
                      Set Publication Fee
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1">
                        <label className="text-[9px] sm:text-[10px] font-black text-slate-400">
                          Amount (USD)
                        </label>
                        <input
                          type="number"
                          id="paymentAmount"
                          defaultValue={paper.paymentAmount}
                          placeholder="e.g. 50"
                          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl border-slate-200 focus:ring-blue-500 text-xs sm:text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] sm:text-[10px] font-black text-slate-400">
                          Bank/Account Details
                        </label>
                        <textarea
                          id="paymentDetails"
                          defaultValue={paper.paymentDetails}
                          placeholder="Bank details..."
                          rows="2"
                          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl border-slate-200 focus:ring-blue-500 text-xs sm:text-sm"
                        />
                      </div>
                    </div>
                    <button
                      onClick={async () => {
                        const amount =
                          document.getElementById("paymentAmount").value;
                        const details =
                          document.getElementById("paymentDetails").value;
                        if (!amount || !details)
                          return showError("Please fill both fields");
                        try {
                          await setPaymentFee(paper._id, amount, details);
                          showSuccess("Payment fee set and author notified");
                          onClose();
                        } catch (err) {
                          showError(err.message);
                        }
                      }}
                      className="px-4 py-1.5 sm:px-6 sm:py-2 bg-blue-600 text-white rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black tracking-tight hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                    >
                      Update Payment Info
                    </button>
                  </div>
                )}

                {isAdmin && (paper.status === "Payment Verification" || paper.status === "Published" || paper.status === "Payment Failed") && (
                  <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-start">
                    <div className="flex-1 space-y-4 w-full">
                      <h4 className="font-bold text-slate-800 text-sm sm:text-base flex items-center gap-2">
                        <FaImage className="text-blue-500" /> Payment Information
                      </h4>
                      <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200">
                        <p className="text-[9px] sm:text-[10px] text-slate-500 font-black uppercase tracking-widest">
                          Amount
                        </p>
                        <p className="text-xl sm:text-2xl font-black text-blue-600">
                          ${paymentAmount || 0}
                        </p>
                      </div>
                      
                      {paper.status === "Payment Verification" && (
                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                          <button
                            onClick={async () => {
                              try {
                                await verifyPayment(paper._id, "Published");
                                showSuccess("Payment accepted and paper published!");
                                onClose();
                              } catch (err) {
                                showError(err.message);
                              }
                            }}
                            className="flex-1 py-2 sm:py-3 bg-emerald-600 text-white rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black tracking-tight hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                          >
                            <FaCheck /> Accept Payment
                          </button>
                          <button
                            onClick={async () => {
                              try {
                                await verifyPayment(paper._id, "Payment Failed");
                                showSuccess("Payment rejected");
                                onClose();
                              } catch (err) {
                                showError(err.message);
                              }
                            }}
                            className="flex-1 py-2 sm:py-3 bg-rose-600 text-white rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black tracking-tight hover:bg-rose-700 transition-all shadow-lg shadow-rose-100 flex items-center justify-center gap-2"
                          >
                            <FaTimes /> Reject Payment
                          </button>
                        </div>
                      )}
                    </div>

                    {paymentScreenshot && (
                      <div className="w-full md:w-64 space-y-2">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          Receipt Screenshot
                        </p>
                        <div className="aspect-[3/4] rounded-2xl border-4 border-white shadow-xl overflow-hidden group relative bg-slate-50">
                          <img
                            src={getImageUrl(paymentScreenshot.url)}
                            alt="Proof"
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = "https://placehold.co/400x600?text=Image+Not+Found";
                            }}
                          />
                          <a
                            href={getImageUrl(paymentScreenshot.url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs"
                          >
                            View Full Size
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {(paper.status === "Published" ||
                  paper.status === "Payment Failed") && (
                  <div
                    className={`p-4 rounded-xl border ${
                      paper.status === "Published"
                        ? "bg-emerald-50 border-emerald-100 text-emerald-700"
                        : "bg-rose-50 border-rose-100 text-rose-700"
                    } flex items-center gap-3 font-bold text-sm`}
                  >
                    {paper.status === "Published" ? (
                      <FaCheckCircle />
                    ) : (
                      <FaTimes />
                    )}
                    Status: {paper.status}{" "}
                    {isAdmin && paper.paymentAmount ? `($${paper.paymentAmount})` : ""}
                  </div>
                )}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-gray-100 rounded-b-2xl flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2 sm:py-2.5 bg-white text-gray-700 font-bold rounded-lg sm:rounded-xl border border-gray-200 hover:bg-gray-50 transition-all shadow-sm text-sm"
          >
            Close View
          </button>
        </div>
      </div>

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

export default PaperDetailsModal;
