import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaShieldAlt,
  FaAward,
  FaDatabase,
  FaPaperPlane,
  FaMicroscope,
  FaGraduationCap
} from "react-icons/fa";
import { useGetUser } from "../../hooks/auth/useGetUser";
import Footer from "../../components/layout/Footer";

// Asset paths
const heroImage = "https://media.istockphoto.com/id/639271180/photo/research-concept-hand-with-alphabet-blocks.webp?a=1&b=1&s=612x612&w=0&k=20&c=mpskc49P6AlGDeBV1Wxvs6ddejABvF7UXXHskvCy83M=";
const archiveImage = "https://media.istockphoto.com/id/612378526/photo/somebody-left-the-message-on-your-working-desk-research.webp?a=1&b=1&s=612x612&w=0&k=20&c=J1iISnBG3OZVDUxoOFd_DtzqzSsH2yKLcvKIAlUZlT0=";

const Home = () => {
  const { user } = useGetUser();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* ==================== CLEAN HERO ==================== */}
      <section className="relative pt-8 lg:pt-32 pb-6 lg:pb-16 overflow-hidden max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-4 lg:space-y-10 text-center lg:text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold lg:font-black text-slate-900 leading-[1.15] tracking-tight lg:uppercase lg:tracking-tighter whitespace-normal">
              Publish Your <span className="text-blue-600">Research</span> with Confidence.
            </h1>
            
            <p className="text-sm lg:text-lg text-slate-500 font-bold leading-relaxed max-w-xl mx-auto lg:mx-0 opacity-80 lg:uppercase tracking-normal lg:tracking-widest italic">
              ScholarPress provides a robust ecosystem for academic publishing, peer review, and digital archiving.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 lg:gap-6 pt-4">
              <button 
                onClick={() => navigate(user ? '/author' : '/auth/register')}
                className="w-full sm:w-auto px-8 lg:px-10 py-3 lg:py-4 bg-blue-600 text-white rounded-xl lg:rounded-2xl font-black text-sm lg:uppercase lg:tracking-widest shadow-2xl shadow-blue-500/30 hover:bg-blue-700 active:scale-95 transition-all"
              >
                Start Submission
              </button>
              <button 
                onClick={() => navigate('/viewpublishedpapers')}
                className="w-full sm:w-auto px-8 lg:px-10 py-3 lg:py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-xl lg:rounded-2xl font-black text-sm lg:uppercase lg:tracking-widest hover:bg-blue-50 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                View Published Papers <FaArrowRight />
              </button>
            </div>
          </div>
          
          <div className="relative animate-float mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-blue-600/5 blur-[80px] lg:blur-[100px] rounded-full"></div>
            <img 
              src={heroImage} 
              alt="Hero Illustration" 
              className="relative z-10 w-full h-auto rounded-3xl lg:rounded-[3rem] drop-shadow-2xl grayscale-[0.2] hover:grayscale-0 transition-all duration-700 mx-auto"
            />
          </div>
        </div>
      </section>

      {/* ==================== CORE FEATURES ==================== */}
      <section className="py-12 lg:py-24 bg-slate-50 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 lg:mb-16">
            <h2 className="text-2xl lg:text-4xl font-black text-slate-900 mb-2 lg:uppercase lg:tracking-tighter">Platform Features</h2>
            <div className="w-12 lg:w-16 h-1 w bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: FaPaperPlane,
                title: "Manuscript Submission",
                desc: "An easy-to-use wizard for uploading papers and tracking their review status in real-time."
              },
              {
                icon: FaMicroscope,
                title: "Structured Review",
                desc: "Metric-based evaluation for methodology, clarity, and originality by expert reviewers."
              },
              {
                icon: FaAward,
                title: "Digital Certificates",
                desc: "Receive professional acceptance certificates immediately after your paper is published."
              }
            ].map((f, i) => (
              <div key={i} className="p-6 lg:p-8 bg-white border border-slate-100 rounded-2xl lg:rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all flex flex-col items-center text-center group">
                <div className="w-10 h-10 lg:w-16 lg:h-16 bg-blue-50 text-blue-600 rounded-xl lg:rounded-2xl flex items-center justify-center mb-4 lg:mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                  <f.icon className="text-lg lg:text-2xl" />
                </div>
                <h3 className="text-base lg:text-xl font-black text-slate-900 mb-2 lg:uppercase lg:tracking-tight">{f.title}</h3>
                <p className="text-xs lg:text-sm text-slate-500 leading-relaxed font-bold lg:uppercase tracking-normal lg:tracking-widest opacity-60">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ARCHIVES PREVIEW ==================== */}
      <section className="py-12 lg:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 relative px-4 lg:px-0">
            <div className="absolute -inset-10 bg-indigo-500/5 blur-[60px] lg:blur-[80px] rounded-full"></div>
            <img 
              src={archiveImage} 
              alt="Archives Visual" 
              className="relative z-10 w-full h-auto rounded-2xl lg:rounded-[2.5rem] shadow-2xl grayscale-[0.1]"
            />
          </div>
          
          <div className="order-1 lg:order-2 space-y-4 lg:space-y-8 text-center lg:text-left">
            <div className="w-10 lg:w-12 h-1 bg-blue-600 rounded-full mx-auto lg:mx-0"></div>
            <h2 className="text-2xl lg:text-4xl font-black text-slate-900 tracking-tight lg:uppercase lg:leading-tight">Global Research <span className="text-blue-600">Repository</span></h2>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed font-bold lg:uppercase tracking-normal lg:tracking-widest opacity-70 italic">
               Explore thousands of peer-reviewed articles. Our persistent archiving system ensures that your work is always accessible.
            </p>
            <ul className="space-y-3 lg:space-y-4 inline-block text-left">
              {["DOI Indexed Papers", "Volume & Issue Archiving", "Open Access Support"].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-800 font-black text-[10px] lg:text-xs lg:uppercase tracking-widest">
                  <FaCheckCircle className="text-blue-500 text-sm" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ==================== ROLES SECTION ==================== */}
      <section className="py-12 lg:py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-10 lg:space-y-16">
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="text-xl lg:text-3xl font-black lg:uppercase lg:tracking-tighter">Join the Network</h2>
            <p className="text-[10px] lg:text-sm text-gray-400 font-bold lg:uppercase tracking-normal lg:tracking-widest opacity-60 italic">Elite stakeholders in the academic cycle</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 px-2 lg:px-0">
            {[
              { role: "Authors", icon: FaGraduationCap, color: "blue" },
              { role: "Reviewers", icon: FaMicroscope, color: "indigo" },
              { role: "Editors", icon: FaShieldAlt, color: "emerald" },
              { role: "Admins", icon: FaDatabase, color: "slate" }
            ].map((r, i) => (
              <div key={i} className="p-4 lg:p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-1 group">
                <div className={`w-9 h-9 lg:w-12 lg:h-12 bg-white/10 text-white rounded-xl flex items-center justify-center mx-auto mb-3 lg:mb-4 group-hover:bg-blue-600 transition-all`}>
                  <r.icon className="text-base lg:text-xl" />
                </div>
                <h4 className="text-xs lg:text-lg font-black lg:uppercase tracking-normal lg:tracking-widest">{r.role}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAST CTA ==================== */}
      <section className="py-12 lg:py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 lg:space-y-8 text-center flex flex-col items-center">
          <h2 className="text-2xl lg:text-4xl font-black text-slate-900 lg:uppercase tracking-tight lg:tracking-tighter leading-tight">Ready to Share <br className="sm:hidden" /> Your Research?</h2>
          <p className="text-sm lg:text-lg text-slate-500 font-bold leading-relaxed lg:uppercase tracking-normal lg:tracking-widest opacity-60 italic max-w-xl">
            Create an account today and experience the most efficient way to get published.
          </p>
          <button 
             onClick={() => navigate('/auth/register')}
             className="w-full sm:w-auto px-10 lg:px-12 py-3.5 lg:py-5 bg-blue-600 text-white rounded-xl lg:rounded-2xl font-black text-sm lg:uppercase lg:tracking-[0.2em] shadow-2xl shadow-blue-600/30 hover:bg-blue-700 active:scale-95 transition-all"
          >
            Create Your Account
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;