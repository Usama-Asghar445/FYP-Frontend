import React from "react";
import { FaAward, FaStamp } from "react-icons/fa";

const AcceptanceCertificate = ({ paper, user }) => {
  if (!paper) return null;

  return (
    <div id="certificate-print" className="bg-white p-12 max-w-[800px] mx-auto border-[16px] border-double border-blue-900 shadow-2xl relative overflow-hidden font-serif print:border-[10px] print:shadow-none">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-[10px] border-l-[10px] border-blue-600/20"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-[10px] border-r-[10px] border-blue-600/20"></div>

      <div className="text-center space-y-8 relative z-10">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 bg-blue-900 text-white flex items-center justify-center rounded-full shadow-xl">
             <FaAward size={40} />
          </div>
        </div>

        <h1 className="text-4xl font-black text-blue-900 uppercase tracking-[0.2em]">Certificate of Publication</h1>
        
        <div className="space-y-2">
          <p className="text-lg text-slate-500 italic">This is to certify that the research paper titled</p>
          <h2 className="text-2xl font-black text-slate-900 max-w-2xl mx-auto leading-tight italic">
            "{paper.paperDetails.title}"
          </h2>
        </div>

        <div className="space-y-1">
          <p className="text-slate-500">authored by</p>
          <p className="text-2xl font-black text-blue-800">{paper.paperDetails.correspondingName}</p>
        </div>

        <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
          has been reviewed by the elite editorial board and officially published in 
          <span className="font-black text-slate-900 uppercase ml-1">ScholarPress Global Research Journal</span>.
        </p>

        <div className="grid grid-cols-2 gap-12 pt-12">
          <div className="text-center space-y-4">
            <div className="h-px bg-slate-300 w-full mb-2"></div>
            <p className="text-xs font-black uppercase tracking-widest text-slate-400">Date of Publication</p>
            <p className="text-sm font-bold text-slate-800">{new Date(paper.updatedAt).toLocaleDateString()}</p>
          </div>
          <div className="text-center space-y-4 flex flex-col items-center">
             <div className="text-blue-900/10 mb-[-30px]">
                <FaStamp size={80} />
             </div>
            <div className="h-px bg-slate-300 w-full mb-2 z-20"></div>
            <p className="text-xs font-black uppercase tracking-widest text-slate-400">Chief Editor Signature</p>
            <p className="text-sm font-bold text-slate-800 uppercase italic font-serif">Dr. Scholar Press</p>
          </div>
        </div>

        <div className="pt-8 opacity-20">
          <p className="text-[10px] font-black uppercase tracking-[0.5em]">Authentic Digital Copy • SP-{paper._id.substring(18)}</p>
        </div>
      </div>
    </div>
  );
};

export default AcceptanceCertificate;
