import { useState, useEffect } from "react";
import {
  FaTimes,
  FaShieldAlt,
  FaExclamationTriangle,
  FaCheckCircle,
  FaTimesCircle,
  FaFileAlt,
  FaCalendarAlt,
  FaPercentage,
  FaExternalLinkAlt,
  FaSpinner,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { getPlagiarismReport } from "../../../services/api/paper/api";
import { showError } from "../../../utils/swal";

function PlagiarismReportModal({ paper, onClose }) {
  const [fullReport, setFullReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSources, setShowSources] = useState(false);

  useEffect(() => {
    // Always try to fetch the report if the paper has plagiarism data
    if (paper?.plagiarism && paper.plagiarism.score !== undefined) {
      console.log("📌 Paper ID:", paper._id);
      console.log("📌 Paper plagiarism:", paper.plagiarism);
      if (paper.plagiarism.reportId) {
        console.log("📌 Report ID found:", paper.plagiarism.reportId);
      } else {
        console.log("📋 No reportId in paper, will search by paperId");
      }
      fetchFullReport();
    } else {
      console.log("❌ No plagiarism data found in paper:", paper);
    }
  }, [paper]);

  const fetchFullReport = async () => {
    setLoading(true);
    try {
      console.log("🔄 Fetching plagiarism report for paper:", paper._id);

      // First try to get reportId from paper
      let reportId = paper?.plagiarism?.reportId;

      // If reportId is not available, try to find the report by paperId
      if (!reportId) {
        console.log("📋 reportId not found in paper, fetching by paperId...");
        // We'll modify the API to handle this case
      }

      const response = await getPlagiarismReport(paper._id);
      console.log("✅ Response received:", response);
      console.log("✅ Response data:", response.data);
      console.log("✅ Full report:", response.data?.fullReport);
      console.log("✅ Sources:", response.data?.fullReport?.sources);
      setFullReport(response.data);
    } catch (error) {
      console.log("❌ Error fetching plagiarism report:", error);
      showError("Failed to load full plagiarism report");
    } finally {
      setLoading(false);
    }
  };

  if (!paper || !paper.plagiarism) return null;

  const { score, status, checkedAt } = paper.plagiarism;

  const getStatusConfig = () => {
    if (status === "High") {
      return {
        color: "text-red-600",
        bg: "bg-red-50",
        border: "border-red-100",
        icon: <FaTimesCircle className="w-8 h-8" />,
        desc: "Critical similarity detected. This manuscript requires immediate attention or rejection.",
      };
    } else if (status === "Medium") {
      return {
        color: "text-amber-600",
        bg: "bg-amber-50",
        border: "border-amber-100",
        icon: <FaExclamationTriangle className="w-8 h-8" />,
        desc: "Significant similarity found. Please review the highlighted matches manually.",
      };
    }
    return {
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      icon: <FaCheckCircle className="w-8 h-8" />,
      desc: "Low similarity detected. The manuscript meets the originality requirements.",
    };
  };

  const config = getStatusConfig();

  const sources = fullReport?.fullReport?.sources
    ? Object.values(fullReport.fullReport.sources)
    : [];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[2rem] w-full max-w-4xl max-h-[90vh] shadow-2xl relative overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
        {/* Header Decoration */}
        <div className={`h-2 w-full ${config.bg.replace("50", "500")}`} />

        <div className="p-8 max-h-[85vh] overflow-y-auto">
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl ${config.bg} ${config.color}`}>
                <FaShieldAlt className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                  Plagiarism Report
                </h3>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                  Quality Assurance Analysis
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-colors"
            >
              <FaTimes className="w-6 h-6" />
            </button>
          </div>

          {/* Result Card */}
          <div
            className={`rounded-3xl border ${config.border} ${config.bg} p-6 mb-8`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                {config.icon}
                <span className={`text-2xl font-black ${config.color}`}>
                  {status} Plagiarism
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-gray-400 uppercase">
                  Similarity
                </span>
                <span className={`text-3xl font-black ${config.color}`}>
                  {score}%
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {config.desc}
            </p>
          </div>

          {/* Full Report Details */}
          {fullReport && (
            <div className="mb-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">
                    API Status
                  </p>
                  <p className="text-lg font-black text-gray-800">
                    {fullReport.fullReport.status}
                  </p>
                </div>
                <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">
                    Results Count
                  </p>
                  <p className="text-lg font-black text-gray-800">
                    {fullReport.fullReport.resultsCount}
                  </p>
                </div>
                <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">
                    Credits Used
                  </p>
                  <p className="text-lg font-black text-gray-800">
                    {fullReport.fullReport.creditsUsed}
                  </p>
                </div>
                <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">
                    Credits Remaining
                  </p>
                  <p className="text-lg font-black text-gray-800">
                    {fullReport.fullReport.creditsRemaining}
                  </p>
                </div>
              </div>

              {/* Sources Section */}
              <div className="border border-green-200 rounded-2xl p-6 bg-green-50/30">
                <button
                  onClick={() => setShowSources(!showSources)}
                  className="w-full flex items-center justify-between text-left hover:bg-green-100/50 p-2 -m-2 rounded-lg transition-colors"
                >
                  <div>
                    <h4 className="text-lg font-black text-green-700">
                      Detected Sources
                    </h4>
                    <p className="text-sm text-green-600">
                      {sources.length} sources found
                    </p>
                  </div>
                  {showSources ? (
                    <FaChevronUp className="w-5 h-5 text-green-600" />
                  ) : (
                    <FaChevronDown className="w-5 h-5 text-green-600" />
                  )}
                </button>

                {showSources && (
                  <div className="mt-6">
                    {/* Data Source Disclaimer */}
                    <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                      <div className="flex items-start gap-3">
                        <FaShieldAlt className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h5 className="text-sm font-bold text-blue-900 mb-1">
                            About These Sources
                          </h5>
                          <p className="text-xs text-blue-800 leading-relaxed">
                            This data is automatically generated by our
                            AI-powered plagiarism detection service (Winston
                            AI). The system scans billions of web pages,
                            academic papers, and online content to identify
                            potential matches. Each source includes the detected
                            title, URL, and relevant text excerpts that show
                            similarity to your manuscript.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Sources List */}
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {sources.map((source, index) => (
                        <div
                          key={index}
                          className="border border-green-100 rounded-xl p-4 bg-green-50/40 hover:bg-green-50/70 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <h5 className="text-sm font-bold text-gray-800 flex-1 pr-4">
                              {source.title}
                            </h5>
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-green-600 hover:text-green-700 hover:bg-green-100 px-3 py-1 rounded-lg text-sm font-bold transition-colors"
                            >
                              <FaExternalLinkAlt className="w-3 h-3" />
                              View Source
                            </a>
                          </div>
                          <div className="space-y-2">
                            {source.excerpts.map((excerpt, exIndex) => (
                              <div
                                key={exIndex}
                                className="text-xs text-gray-600 bg-white p-3 rounded-lg border-l-4 border-blue-200"
                              >
                                "{excerpt}"
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Details List */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 bg-gray-50/50">
              <FaFileAlt className="text-blue-500 w-5 h-5" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-gray-400 uppercase">
                  Manuscript Title
                </p>
                <p className="text-sm font-bold text-gray-800 truncate">
                  {paper.paperDetails?.title || paper.title}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 bg-gray-50/50">
                <FaCalendarAlt className="text-purple-500 w-5 h-5" />
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">
                    Analyzed On
                  </p>
                  <p className="text-xs font-bold text-gray-800">
                    {new Date(checkedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 bg-gray-50/50">
                <FaPercentage className="text-emerald-500 w-5 h-5" />
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">
                    Max Threshold
                  </p>
                  <p className="text-xs font-bold text-gray-800">15.00%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <button
              onClick={onClose}
              className={`w-full py-4 rounded-2xl font-black text-white shadow-lg transition-all active:scale-[0.98] ${
                status === "High"
                  ? "bg-red-600 hover:bg-red-700 shadow-red-200"
                  : status === "Medium"
                  ? "bg-amber-600 hover:bg-amber-700 shadow-amber-200"
                  : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200"
              }`}
            >
              Close Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlagiarismReportModal;
