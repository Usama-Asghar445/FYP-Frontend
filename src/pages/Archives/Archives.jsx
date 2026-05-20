import React, { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL, API_ENDPOINTS } from "../../services/config";
import { FaFilePdf, FaSearch, FaCalendarAlt, FaUser } from "react-icons/fa";


const Archives = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchPublished = async () => {
      try {
        const res = await axios.get(`${BASE_URL}${API_ENDPOINTS.paper.getPublicPapers}`);
        if (res.data.success) {
          setPapers(res.data.data);
        }
      } catch (err) {
        console.error("Fetch archives failed", err);
      } finally {
        setPapers([]); // Ensure it's an array even on error
        setLoading(false);
      }
    };
    fetchPublished();
  }, []);

  const filtered = Array.isArray(papers) ? papers.filter(p => 
    p.paperDetails.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.paperDetails.correspondingName.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  return (
    <div className="bg-slate-50 flex flex-col">
      <div className="min-h-screen pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <header className="text-center space-y-4">
            <h1 className="text-5xl font-black text-slate-900 tracking-tight text-center">Journal Archives</h1>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium text-center">Explore peer-reviewed research and innovative studies published in ScholarPress.</p>
          </header>

          <div className="relative max-w-2xl mx-auto">
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by title, author, or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white border-0 shadow-xl shadow-slate-200 focus:ring-2 focus:ring-blue-600 transition-all text-slate-700"
            />
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center p-20 gap-4">
              <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="text-slate-400 font-bold animate-pulse text-sm text-center">LOADING ARCHIVES...</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {filtered.length > 0 ? filtered.map(paper => (
                <article key={paper._id} className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all">
                  <div className="flex flex-col md:flex-row gap-8 items-start text-left">
                    <div className="flex-1 space-y-4 text-left">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest">{paper.paperDetails.type}</span>
                        <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          <FaCalendarAlt /> {new Date(paper.updatedAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                      </div>
                      <h2 className="text-2xl font-black text-slate-800 group-hover:text-blue-600 transition-colors leading-tight cursor-pointer text-left">
                        {paper.paperDetails.title}
                      </h2>
                      <div className="flex flex-wrap gap-4 items-center text-left">
                         <span className="flex items-center gap-2 text-sm font-bold text-slate-500">
                           <FaUser className="text-blue-500" /> {paper.paperDetails.correspondingName}
                         </span>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 text-left">
                        {paper.paperDetails.abstract}
                      </p>
                    </div>
                    <div className="w-full md:w-auto">
                      <button className="w-full md:w-auto px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-slate-200 hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
                        <FaFilePdf /> View Paper
                      </button>
                    </div>
                  </div>
                </article>
              )) : (
                <p className="text-center text-slate-400 py-20 font-bold uppercase tracking-widest">No papers found matching your search.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Archives;
