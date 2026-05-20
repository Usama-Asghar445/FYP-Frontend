import React from "react";
import { FaGraduationCap, FaNewspaper, FaUsers, FaArrowRight, FaCheckCircle, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HomeSection = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="relative min-h-[320px] md:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group transition-all duration-300 hover:shadow-blue-900/20">
      
      <div className="absolute inset-0 flex items-center px-4 sm:px-6 md:px-12 bg-gradient-to-r from-slate-950/100 via-slate-900/80 to-gray-600/80">

        <div className="max-w-2xl space-y-4 sm:space-y-6 animate-fadeInUp">

          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 
          bg-blue-500/10 backdrop-blur-lg border border-blue-500/20 
          rounded-full text-blue-300 text-[10px] sm:text-[11px] md:text-xs 
          font-semibold tracking-wide capitalize
          hover:scale-105 hover:bg-blue-500/20 cursor-default transition-all duration-300">
            
            <FaStar className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400 group-hover:rotate-180 transition-transform duration-700" />
            Leading Academic Publisher
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-5xl 
          font-extrabold text-white leading-[1.2] tracking-tight hover:scale-[1.01] transition-transform duration-500">
            Empowering Discovery Through{" "}
            <span className="text-blue-400 relative inline-block group-hover:text-blue-300 transition-colors duration-300">
              Rigorous Science
              <span className="absolute left-0 -bottom-1 w-full h-[2px] sm:h-[3px] 
              bg-blue-500 scale-x-0 group-hover:scale-x-100 
              transition-transform origin-left duration-500"></span>
            </span>
          </h1>

          {/* Paragraph */}
          <p className="text-slate-300 text-xs sm:text-sm md:text-lg 
          leading-relaxed sm:leading-relaxed max-w-xl">
            ScholarPress is a global, peer-reviewed journal dedicated to publishing 
            high-impact research across all disciplines. We bridge the gap between 
            innovation and dissemination.
          </p>

          {/* Button */}
          <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
            <button 
            onClick={() => navigate('/viewpublishedpapers')}
            className="group relative overflow-hidden px-5 sm:px-8 py-2.5 sm:py-3.5 
            bg-blue-600 hover:bg-blue-500 text-white 
            rounded-xl font-semibold text-xs sm:text-sm
            transition-all duration-300 
            shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 
            flex items-center gap-2 hover:-translate-y-1">
              <span className="relative z-10 flex items-center gap-2">
                View Published Papers
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          </div>

        </div>
      </div>
      </div>

      {/* Stats / Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 hover:border-blue-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-50 rounded-xl sm:rounded-2xl flex items-center justify-center text-blue-600 mb-4 sm:mb-6 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-6 transition-all duration-300 shadow-inner">
            <FaGraduationCap size={24} className="sm:w-7 sm:h-7" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3 group-hover:text-blue-700 transition-colors">4000+ Researchers</h3>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium">Join a global community of esteemed authors and peer reviewers contributing to the future of science.</p>
        </div>
        
        <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 hover:border-green-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-50 rounded-xl sm:rounded-2xl flex items-center justify-center text-green-600 mb-4 sm:mb-6 group-hover:bg-green-600 group-hover:text-white group-hover:-rotate-6 transition-all duration-300 shadow-inner">
            <FaNewspaper size={24} className="sm:w-7 sm:h-7" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3 group-hover:text-green-700 transition-colors">Open Access</h3>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium">We believe in public transparency. All research published in ScholarPress is freely available to the world.</p>
        </div>

        <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 hover:border-purple-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer sm:col-span-2 md:col-span-1">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-purple-50 rounded-xl sm:rounded-2xl flex items-center justify-center text-purple-600 mb-4 sm:mb-6 group-hover:bg-purple-600 group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-inner">
            <FaUsers size={24} className="sm:w-7 sm:h-7" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3 group-hover:text-purple-700 transition-colors">Rapid Review</h3>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium">Our streamlined editorial process ensures that your groundbreaking research is peer-reviewed and published faster.</p>
        </div>
      </div>

      {/* Section 2: How it works */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-6 sm:py-8 lg:py-12">
        <div className="space-y-4 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight">
            Our Peer-Review <span className="text-blue-600 relative inline-block group hover:text-blue-700 transition-colors">Standard
            <div className="absolute -bottom-1 left-0 w-full h-1 sm:h-[6px] bg-blue-100 -z-10 rounded-full group-hover:bg-blue-200 transition-colors"></div>
            </span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
            Every submission undergoes a multi-stage, double-blind peer review to ensure the highest scientific integrity and technical accuracy.
          </p>
          <ul className="space-y-3 sm:space-y-4">
            {[
              "Initial Editorial Screening",
              "Expert Peer Assessment",
              "Technical Accuracy Verification",
              "Continuous Global Dissemination"
            ].map((step, i) => (
              <li key={i} className="flex items-center gap-2 sm:gap-3 text-slate-700 text-xs sm:text-sm md:text-base font-bold group cursor-pointer hover:text-blue-700 transition-colors">
                <FaCheckCircle className="text-blue-500 group-hover:scale-125 transition-transform duration-300" /> {step}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 rounded-2xl sm:rounded-3xl p-[2px] shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:-translate-y-1">
          <div className="bg-slate-900 rounded-[calc(1rem-2px)] sm:rounded-[calc(1.5rem-2px)] p-5 sm:p-8 overflow-hidden relative h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <h4 className="text-white text-lg sm:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              Latest Announcements
            </h4>
            
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-4 hover:bg-white/10 hover:-translate-y-1 hover:border-blue-400/30 transition-all duration-300 cursor-pointer group">
                <span className="text-blue-400 text-[10px] sm:text-xs font-bold tracking-wider group-hover:text-blue-300 transition-colors">April 2025</span>
                <p className="text-white text-xs sm:text-sm font-medium mt-1 sm:mt-1.5 leading-relaxed group-hover:text-blue-50 transition-colors">Special Issue on AI in Healthcare: Call for Papers now open.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-4 hover:bg-white/10 hover:-translate-y-1 hover:border-blue-400/30 transition-all duration-300 cursor-pointer group">
                <span className="text-blue-400 text-[10px] sm:text-xs font-bold tracking-wider group-hover:text-blue-300 transition-colors">March 2025</span>
                <p className="text-white text-xs sm:text-sm font-medium mt-1 sm:mt-1.5 leading-relaxed group-hover:text-blue-50 transition-colors">ScholarPress reaches record impact factor of 4.2 in Physical Sciences.</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSection;
