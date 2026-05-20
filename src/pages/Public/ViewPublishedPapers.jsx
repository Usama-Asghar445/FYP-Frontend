import React, { useState, useEffect } from "react";
import { FaFilePdf, FaCalendarAlt, FaUser, FaBookOpen, FaSearch } from "react-icons/fa";
import { getPublicPublishedPapers } from "../../services/api/paper/api";
import { openInNewTab } from "../../utils/openInNewTab";
import Footer from "../../components/layout/Footer";

const ViewPublishedPapers = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const res = await getPublicPublishedPapers();
        if (res.success) {
          setPapers(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch public papers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPapers();
  }, []);

  const filteredPapers = papers.filter((paper) =>
    paper.paperDetails.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paper.paperDetails.correspondingName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 uppercase tracking-tighter">
            Published <span className="text-blue-600">Research</span> Papers
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm max-w-2xl mx-auto">
            Explore the latest high-impact research published in ScholarPress Academia.
          </p>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12 relative group">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
          <input
            type="text"
            placeholder="Search by title or author..."
            className="w-full pl-14 pr-6 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-600 transition-all outline-none font-medium text-slate-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Papers Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-slate-400 font-black uppercase tracking-widest text-xs animate-pulse">Loading Repository...</p>
          </div>
        ) : filteredPapers.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <FaBookOpen className="text-slate-200 text-6xl mx-auto mb-4" />
            <h3 className="text-slate-900 font-black text-xl uppercase tracking-tight">No papers available</h3>
            <p className="text-slate-500 font-medium italic mt-2">Try adjusting your search query or check back later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPapers.map((paper) => (
              <div
                key={paper._id}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col group"
              >
                <div className="p-8 flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-blue-100">
                      {paper.areaOfResearch}
                    </span>
                    <span className="text-slate-300">•</span>
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                      <FaCalendarAlt />
                      {new Date(paper.updatedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors uppercase tracking-tight line-clamp-3">
                    {paper.paperDetails.title}
                  </h3>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 border border-slate-200">
                      <FaUser size={12} />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-1">Corresponding Author</p>
                      <p className="text-sm font-black text-slate-700 italic">{paper.paperDetails.correspondingName}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-400 font-black uppercase tracking-widest">Abstract Preview</p>
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 font-medium">
                      {paper.paperDetails.abstract || "No abstract available for this research paper."}
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                      Journal: <span className="text-slate-900">ScholarPress Vol. {new Date(paper.updatedAt).getFullYear()}</span>
                   </div>
                   <button
                    onClick={() => openInNewTab(paper.paperFiles.paper.url)}
                    className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 hover:shadow-blue-200 group/btn"
                  >
                    View Paper
                    <FaFilePdf className="group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
};

export default ViewPublishedPapers;
