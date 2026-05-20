import {
  FaTimes,
  FaFilePdf,
  FaImage,
  FaFileArchive,
  FaDownload,
  FaHistory,
  FaEnvelopeOpenText,
  FaCloudUploadAlt,
  FaWallet,
  FaCheckCircle,
  FaExclamationTriangle,
  FaFileAlt,
  FaEye
} from "react-icons/fa";
import { useState } from "react";
import MessagingSystem from "../../../../components/common/MessagingSystem";
import { useGetUser } from "../../../../hooks/auth/useGetUser";
import { requestPublication, submitPayment } from "../../../../services/api/paper/api";
import { showSuccess, showError } from "../../../../utils/swal";
import { openInNewTab, downloadFile } from "../../../../utils/openInNewTab";
import { getImageUrl } from "../../../../utils/imageUrl";
import AcceptanceCertificate from "./AcceptanceCertificate";

const AuthorPaperDetailsModal = ({ paper, onClose }) => {
  const [activeTab, setActiveTab] = useState("Details");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [screenshot, setScreenshot] = useState(null);
  const { user } = useGetUser();

  if (!paper) return null;

  const {
    _id,
    paperDetails,
    authors,
    paperFiles,
    status,
    createdAt,
    updatedAt,
    areaOfResearch,
    conflictOfInterest,
    conflictDescription,
    dataAvailability,
    assignedAssociateEditor,
    revisions,
    paymentAmount,
    paymentDetails,
    paymentScreenshot
  } = paper;

  const handleRequestPublication = async () => {
    try {
      setIsSubmitting(true);
      const res = await requestPublication(_id);
      if (res.success) {
        showSuccess("Publication requested! admin notified.");
        onClose(); // Close and let parent refresh
      }
    } catch (error) {
      showError(error.message || "Failed to request publication");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    if (!screenshot) {
      showError("Please upload payment screenshot");
      return;
    }

    try {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("screenshot", screenshot);

      const res = await submitPayment(_id, formData);
      if (res.success) {
        showSuccess("Payment submitted successfully! Under verification.");
        onClose();
      }
    } catch (error) {
      showError(error.message || "Failed to submit payment");
    } finally {
      setIsSubmitting(false);
    }
  };

  const paymentTabs = ["Accepted", "Payment Pending", "Payment Verification", "Published", "Payment Failed"];
  const showPaymentTab = paymentTabs.includes(status);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl ring-1 ring-slate-200 animate-fade-in-up">
        {/* Sticky Header with Tabs */}
        <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-200 px-8 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 z-20">
          <div className="space-y-4 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Submission Overview
                  </h2>
                  <p className="text-sm text-slate-500 mt-1 italic break-words">
                    {paperDetails.title}
                  </p>
                </div>
                <span className={`inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[1px] ${
                  status === "Published" || status === "Accepted" ? "bg-green-50 text-green-700" : 
                  status === "Payment Failed" || status === "Rejected" ? "bg-red-50 text-red-700" :
                  "bg-blue-50 text-blue-700"
                }`}>
                  {status}
                </span>
              </div>
               <button
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition hover:bg-slate-700"
              >
                <FaTimes /> Close
              </button>
            </div>
            
            <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
               {["Details", "Correspondence", "Revisions", ...(showPaymentTab ? ["Payment"] : [])].map(tab => (
                 <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    activeTab === tab 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-100" 
                      : "text-gray-400 hover:bg-gray-50 font-bold"
                  }`}
                 >
                   {tab}
                 </button>
               ))}
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Details Tab */}
          {activeTab === "Details" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">General Information</h3>
                  <div className="space-y-4 text-sm text-slate-700">
                    <div className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm">
                      <p className="font-semibold text-slate-900">Abstract</p>
                      <p className="mt-3 text-slate-600 leading-relaxed whitespace-pre-line">{paperDetails.abstract}</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-3xl bg-white p-4 border border-slate-200 shadow-sm">
                        <p className="font-semibold text-slate-900">Research Area</p>
                        <p className="mt-2 text-slate-600">{areaOfResearch || "N/A"}</p>
                      </div>
                      <div className="rounded-3xl bg-white p-4 border border-slate-200 shadow-sm">
                        <p className="font-semibold text-slate-900">Paper Type</p>
                        <p className="mt-2 text-slate-600">{paperDetails.type}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[2px] text-slate-400 font-black">Submission ID</span>
                    <p className="mt-1 font-mono font-bold text-slate-700">{_id}</p>
                  </div>
                  <div className="space-y-4">
                    <p className="text-sm font-bold text-gray-800 border-b border-gray-50 pb-2 flex items-center gap-2">
                       <FaHistory className="text-blue-500" /> Key Milestones
                    </p>
                    <div className="space-y-3">
                       <div className="flex justify-between items-center text-xs">
                          <span className="text-gray-400 font-medium">Original Submission</span>
                          <span className="font-bold text-gray-700">{new Date(createdAt).toLocaleDateString()}</span>
                       </div>
                       <div className="flex justify-between items-center text-xs">
                          <span className="text-gray-400 font-medium">Last Update</span>
                          <span className="font-bold text-gray-700">{updatedAt ? new Date(updatedAt).toLocaleDateString() : "N/A"}</span>
                       </div>
                    </div>
                  </div>
                </div>
              </section>

               {/* Authors Section */}
              <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-5">Authors ({authors?.length || 0})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {authors?.map((author, index) => (
                    <div key={index} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center font-black text-blue-600">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{author.fullName}</p>
                        <p className="text-xs text-slate-500">{author.affiliation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Latest Files */}
              <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-5">Initial Files</h3>
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FaFilePdf size={24} className="text-blue-600" />
                      <p 
                        onClick={() => openInNewTab(paperFiles.paper.url)}
                        className="text-sm font-bold text-gray-700 hover:text-blue-600 cursor-pointer transition-colors"
                      >
                        {paperFiles?.paper?.name || "Main Manuscript"}
                      </p>
                    </div>
                    {paperFiles?.paper?.url && (
                        <div className="flex gap-2">
                            <button 
                              onClick={() => openInNewTab(paperFiles.paper.url)}
                              className="p-2 bg-white rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50 transition-colors"
                              title="View PDF"
                            >
                                <FaEye />
                            </button>
                            <button 
                              onClick={() => downloadFile(paperFiles.paper.url, paperFiles.paper.name)}
                              className="p-2 bg-white rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50 transition-colors"
                              title="Download PDF"
                            >
                                <FaDownload />
                            </button>
                        </div>
                    )}
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* Correspondence Tab */}
          {activeTab === "Correspondence" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                   <MessagingSystem 
                    paperId={_id}
                    currentUser={user}
                    receiverId={assignedAssociateEditor}
                    contextRole="Author"
                   />
                </div>
                <div className="space-y-6">
                   <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                      <h4 className="font-bold text-blue-900 flex items-center gap-2 mb-2">
                        <FaEnvelopeOpenText /> Editorial Notes
                      </h4>
                      <p className="text-xs text-blue-700 leading-relaxed font-medium">
                        All communication during the review process is centralized here. You can clarify instructions with the Associate Editor.
                      </p>
                   </div>
                </div>
              </div>
            </div>
          )}

          {/* Revisions Tab */}
          {activeTab === "Revisions" && (
            <div className="space-y-8 animate-in fade-in duration-300">
               {/* Upload Section (Only visible if revision is requested) */}
               {["Revision Requested", "Minor Revision", "Major Revision"].includes(status) && (
                 <div className="p-8 bg-amber-50 rounded-[2.5rem] border border-dashed border-amber-200 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-amber-600">
                        <FaCloudUploadAlt size={32} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Revision Requested</h3>
                      <p className="text-sm text-gray-500 max-w-sm mt-1">The editors have requested updates to your manuscript. Please upload your revised version using the button on your dashboard.</p>
                    </div>
                 </div>
               )}

               {revisions?.length > 0 ? (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <FaHistory /> Revision History ({revisions.length})
                    </h4>
                    <div className="space-y-3">
                      {revisions.map((rev, idx) => (
                        <div key={idx} className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-blue-100 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-black">
                                P{idx+1}
                              </div>
                              <div>
                                <p className="text-sm font-black text-gray-800">Revision Phase {idx+1}</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                                  {new Date(rev.submittedAt).toLocaleDateString()} at {new Date(rev.submittedAt).toLocaleTimeString()}
                                </p>
                              </div>
                           </div>
                           
                           <div className="flex items-center gap-3">
                              <div className="hidden sm:block text-right pr-4 border-r border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Title at Phase {idx+1}</p>
                                <p className="text-xs font-bold text-gray-600 line-clamp-1 max-w-[200px]">{rev.paperDetails?.title}</p>
                              </div>
                              <div className="flex gap-2">
                                <button 
                                  onClick={() => openInNewTab(rev.paperFiles?.paper?.url)}
                                  className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                                  title="View Revision"
                                >
                                  <FaEye />
                                </button>
                                <button 
                                  onClick={() => downloadFile(rev.paperFiles?.paper?.url, rev.paperFiles?.paper?.name)}
                                  className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                                  title="Download Revision"
                                >
                                  <FaDownload />
                                </button>
                              </div>
                           </div>
                        </div>
                      ))}
                    </div>
                  </div>
               ) : !["Revision Requested", "Minor Revision", "Major Revision"].includes(status) && (
                  <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
                    <FaFileAlt className="mx-auto text-gray-200 mb-4" size={48} />
                    <h3 className="text-gray-500 font-bold">No revisions found</h3>
                    <p className="text-gray-400 text-xs mt-1">Your submission history will appear here once revisions are uploaded.</p>
                  </div>
               )}
            </div>
          )}

          {/* Payment Tab */}
          {activeTab === "Payment" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {status === "Accepted" && (
                <div className="p-12 bg-emerald-50 rounded-[3rem] border border-emerald-100 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-white rounded-3xl shadow-lg shadow-emerald-100 flex items-center justify-center text-emerald-600">
                    <FaCheckCircle size={40} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-emerald-900 uppercase">Decision: ACCEPTED</h3>
                    <p className="text-slate-600 max-w-lg mt-3 font-medium leading-relaxed">
                      Congratulations! Your paper has been accepted for publication. 
                      <br /><br />
                      <span className="text-emerald-700 font-bold italic">Wait for System Admin to generate your official payment slip.</span>
                    </p>
                  </div>
                </div>
              )}

              {(status === "Payment Pending" || status === "Payment Failed") && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150 rotate-12">
                       <FaWallet size={120} />
                    </div>
                    
                    <div className="relative z-10 space-y-8">
                      <div className="flex items-center justify-between">
                         <h3 className="text-xl font-black tracking-widest uppercase italic">Official Payment Slip</h3>
                         <span className="px-3 py-1 bg-white/20 rounded-full text-[9px] font-black uppercase tracking-widest">ScholarPress</span>
                      </div>

                      <div className="bg-rose-600 text-white p-3 rounded-xl text-center font-black text-[10px] uppercase tracking-2">
                        ⚠️ NOTE: Paper will NOT be published without payment verification.
                      </div>
                      
                      {status === "Payment Failed" && paper.adminPaymentComments && (
                        <div className="p-4 bg-rose-500/20 border border-rose-500/30 rounded-2xl text-rose-200 text-xs font-bold leading-relaxed">
                           <FaExclamationTriangle className="inline mr-2 mb-1" /> NOTE: {paper.adminPaymentComments}
                        </div>
                      )}

                      <div className="space-y-6">
                        <div className="pb-6 border-b border-white/10">
                          <span className="text-[9px] uppercase tracking-widest text-slate-400 font-black">Amount Payable</span>
                          <p className="text-5xl font-black text-blue-400 mt-2">${paymentAmount} <span className="text-sm font-normal text-slate-500">USD</span></p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                              <span className="text-[9px] uppercase tracking-widest text-slate-400 font-black">Due Date</span>
                              <p className="text-sm font-black mt-1 text-rose-400">{paper.paymentDueDate ? new Date(paper.paymentDueDate).toLocaleDateString() : 'N/A'}</p>
                           </div>
                           <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                              <span className="text-[9px] uppercase tracking-widest text-slate-400 font-black">Invoice ID</span>
                              <p className="text-sm font-bold mt-1 text-slate-200">INV-{_id.slice(-6).toUpperCase()}</p>
                           </div>
                        </div>

                        <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                          <span className="text-[9px] uppercase tracking-widest text-slate-400 font-black">Bank Information</span>
                          <p className="mt-3 text-slate-300 leading-relaxed whitespace-pre-line text-xs font-medium">{paymentDetails}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-100/50 space-y-8">
                    <div className="space-y-2">
                       <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Upload Proof</h3>
                       <p className="text-xs text-slate-400 font-medium">Please upload a clear screenshot of your transaction receipt.</p>
                    </div>

                    <form onSubmit={handleSubmitPayment} className="space-y-8">
                      <div className="border-4 border-dashed border-slate-50 rounded-3xl p-10 flex flex-col items-center justify-center text-center space-y-4 hover:border-blue-100 hover:bg-blue-50/10 transition-all cursor-pointer group relative">
                        <input 
                          type="file" 
                          id="screenshot"
                          accept="image/*"
                          onChange={(e) => setScreenshot(e.target.files[0])}
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-3xl flex items-center justify-center mb-2 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-6 shadow-sm">
                          {screenshot ? <FaCheckCircle size={36} className="text-emerald-500" /> : <FaCloudUploadAlt size={36} />}
                        </div>
                        <div className="space-y-1">
                           <span className="font-black text-slate-800 text-sm uppercase tracking-wider">{screenshot ? screenshot.name : "Add Screenshot"}</span>
                           <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">JPEG, PNG Max 5MB</p>
                        </div>
                      </div>

                      <button 
                        disabled={isSubmitting}
                        type="submit"
                        className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-slate-900/20 hover:bg-slate-800 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50"
                      >
                        {isSubmitting ? "Processing Submission..." : "Complete Payment Submission"}
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {status === "Payment Verification" && (
                <div className="p-16 bg-blue-50 rounded-[4rem] border border-blue-100 flex flex-col items-center justify-center text-center space-y-8 animate-pulse">
                  <div className="w-24 h-24 bg-white rounded-full shadow-2xl shadow-blue-200 flex items-center justify-center text-blue-600">
                    <FaCloudUploadAlt size={48} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-3xl font-black text-blue-900 uppercase italic tracking-tighter">WAIT FOR ADMIN VERIFICATION!</h3>
                    <p className="text-blue-700/70 max-w-sm mt-3 font-bold text-sm leading-relaxed mx-auto italic">
                       "Your proof has been received. Our administrators are currently matching it with our records."
                    </p>
                  </div>
                  {paymentScreenshot && (
                    <div className="bg-white px-4 sm:px-8 py-3 sm:py-4 rounded-3xl sm:rounded-full border border-blue-100 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 shadow-sm group">
                      <div className="flex items-center gap-3">
                        <FaImage className="text-blue-500 transition-transform group-hover:rotate-12" />
                        <span className="text-[10px] sm:text-xs font-black text-slate-800 uppercase tracking-widest truncate max-w-[200px]">Attachment: Slip_{_id.slice(-4)}.jpg</span>
                      </div>
                      <a href={getImageUrl(paymentScreenshot.url)} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-blue-700 shadow-lg shadow-blue-100 text-center">View Full Size</a>
                    </div>
                  )}
                </div>
              )}

              {status === "Published" && (
                <div className="p-16 bg-slate-900 rounded-[4rem] text-white flex flex-col items-center justify-center text-center space-y-10 shadow-2xl animate-fade-in relative overflow-hidden">
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
                   
                  <div className="w-24 h-24 bg-blue-600 rounded-3xl shadow-2xl shadow-blue-600/30 flex items-center justify-center text-white transform rotate-45">
                    <FaCheckCircle size={48} className="-rotate-45" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-4xl font-black tracking-tight uppercase italic">Paper Published!</h3>
                    <p className="text-slate-400 max-w-lg mt-2 font-medium leading-relaxed mx-auto">
                      Official transaction verification completed. Your intellectual property is now archived and public on the ScholarPress platform.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-4">
                    <button 
                      onClick={() => window.print()}
                      className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all shadow-xl flex items-center gap-3"
                    >
                      <FaDownload className="text-blue-600" /> Archival Certificate
                    </button>
                    <button 
                      onClick={() => openInNewTab(paper.paperFiles.paper.url)}
                      className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center gap-3"
                    >
                       <FaEye /> View Scientific Copy
                    </button>
                  </div>

                  <div className="hidden print:block fixed inset-0 z-[9999] bg-white text-black">
                    <AcceptanceCertificate paper={paper} />
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AuthorPaperDetailsModal;
