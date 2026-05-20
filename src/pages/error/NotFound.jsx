import React from "react";
import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaHome, FaArrowLeft } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 blur-[100px] rounded-full animate-pulse delay-700"></div>

      <div className="relative z-10 text-center space-y-8 max-w-2xl">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl shadow-2xl mb-4 group rotate-12 hover:rotate-0 transition-transform duration-500">
          <FaExclamationTriangle className="text-4xl text-blue-500 group-hover:scale-110 transition-transform" />
        </div>

        <div className="space-y-4">
          <h1 className="text-8xl md:text-9xl font-black text-white tracking-tighter mix-blend-difference">404</h1>
          <h2 className="text-2xl md:text-3xl font-black text-gray-400 uppercase tracking-[0.2em]">Route Not Found</h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs max-w-md mx-auto leading-relaxed">
            The paper or portal you are looking for has been moved, archived, or is currently unavailable in our digital infrastructure.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link
            to="/"
            className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-blue-600/20 hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
          >
            <FaHome /> Return to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="px-10 py-4 bg-white/5 border border-white/10 text-gray-400 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 hover:text-white transition-all flex items-center gap-3"
          >
            <FaArrowLeft /> Go Back
          </button>
        </div>

        <div className="pt-20">
          <p className="text-[10px] font-black uppercase text-gray-800 tracking-[0.5em]">ScholarPress Security Protocol v2.4</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
