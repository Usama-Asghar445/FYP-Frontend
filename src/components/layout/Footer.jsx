import React from "react";
import { Link } from "react-router-dom";
import { 
  FaTwitter, 
  FaLinkedin, 
  FaYoutube, 
  FaFacebook, 
  FaInstagram 
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-8 lg:mt-20 bg-[#050505] pt-10 sm:pt-16 lg:pt-32 pb-6 sm:pb-8 lg:pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Abstract background light */}
      <div className="absolute top-0 right-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-blue-600/5 blur-[80px] lg:blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-12 lg:mb-24">
          
          {/* Brand Section */}
          <div className="lg:col-span-4 space-y-6 lg:space-y-8">
            <Link to="/" className="flex items-center space-x-3 group w-fit">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-600 rounded-xl lg:rounded-2xl flex items-center justify-center text-white font-black text-xl lg:text-2xl shadow-[0_0_30px_rgba(37,99,235,0.3)] group-hover:scale-110 transition-all duration-500">S</div>
              <span className="text-xl lg:text-2xl font-black tracking-tighter text-white uppercase group-hover:text-blue-500 transition-colors">SCHOLAR<span className="text-blue-600">PRESS</span></span>
            </Link>
            <p className="text-[10px] sm:text-xs lg:text-sm font-bold text-gray-500 leading-relaxed tracking-tight max-w-sm">
              Redefining the boundaries of <span className="text-blue-500">scholarly communication</span> through advanced digital architecture and elite peer-review systems.
            </p>
            <div className="flex gap-3 lg:gap-4 pt-2 lg:pt-4">
              {[FaTwitter, FaLinkedin, FaYoutube, FaFacebook, FaInstagram].map((Icon, i) => (
                <div key={i} className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-white/5 border border-white/5 rounded-lg lg:rounded-xl flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all duration-300">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                </div>
              ))}
            </div>
          </div>

          {/* Links Sections (Disabled) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 lg:gap-12">
            {[
              { 
                title: "Platform", 
                links: ["Journal Index", "Archives", "Special Issues", "Conference Papers"]
              },
              { 
                title: "Resources", 
                links: ["Author Guidelines", "Editorial Board", "Peer Review Process", "Publication Ethics"]
              },
              { 
                title: "Legal", 
                links: ["Privacy Policy", "Terms of Service", "Copyright Notice", "GDPR Compliance"]
              }
            ].map((section, idx) => (
              <div key={idx} className="space-y-6 lg:space-y-8">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-1 h-4 sm:h-5 lg:w-1.5 lg:h-6 bg-blue-600 rounded-full"></div>
                  <h4 className="text-[9px] sm:text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] lg:tracking-[0.3em] text-white">{section.title}</h4>
                </div>
                <ul className="space-y-4 lg:space-y-5">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <span className="text-[8px] sm:text-[9px] lg:text-[10px] font-black text-gray-700 lg:text-gray-600 uppercase tracking-wider block cursor-default hover:text-gray-400 transition-colors">
                        {link}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 lg:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6 lg:gap-8">
          <div className="flex flex-col md:flex-row items-center gap-3 sm:gap-4 md:gap-8 lg:gap-12 text-center md:text-left">
             <p className="text-[8px] sm:text-[9px] lg:text-[10px] font-black uppercase text-gray-800 tracking-[0.1em] sm:tracking-[0.2em] lg:tracking-[0.3em]">
              © 2026 Scholars <span className="text-blue-900">Press Global</span>. All Rights Reserved.
            </p>
            <div className="flex gap-4 lg:gap-6">
              <span className="text-[7px] sm:text-[8px] lg:text-[9px] font-black text-gray-800 uppercase tracking-wider cursor-default">Status: Online</span>
              <span className="text-[7px] sm:text-[8px] lg:text-[9px] font-black text-gray-800 uppercase tracking-wider cursor-default">v2.4.0-Stable</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3 bg-white/5 px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-full border border-white/5">
            <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 lg:w-2 lg:h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[8px] sm:text-[9px] lg:text-[10px] font-black text-gray-500 lg:text-gray-400 uppercase tracking-wider">Global Network Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
