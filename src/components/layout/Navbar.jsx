import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaUserAlt, FaSignInAlt, FaHeadset, FaFileAlt } from "react-icons/fa";
import { useGetUser } from "../../hooks/auth/useGetUser";

const Navbar = () => {
  const { user } = useGetUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Navbar visibility logic:
  // Hide Navbar only if the user is explicitly on a dashboard layout (which usually has its own sidebar/topbar)
  const isDashboardRoute = 
    location.pathname.startsWith('/author') || 
    location.pathname.startsWith('/editor') || 
    location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/reviewer') ||
    location.pathname.startsWith('/chief-editor') ||
    location.pathname.startsWith('/associate-editor') ||
    location.pathname.startsWith('/messages');

  if (isDashboardRoute) return null;

  const token = localStorage.getItem("authToken");

  const dashboardPathMap = {
    Author: "/author",
    Editor: "/editor",
    "Associate Editor": "/associate-editor",
    Reviewer: "/reviewer",
    "Editor in Chief": "/chief-editor",
    Admin: "/admin-system"
  };

  const dashboardPath = user ? (dashboardPathMap[user.role] || "/author") : "/author";

  return (
    <nav className="bg-black text-white sticky top-0 z-[100] border-b border-gray-900 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-xl font-black tracking-tighter uppercase group-hover:text-blue-500 transition-colors">Scholar<span className="text-blue-600">Press</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/viewpublishedpapers" className="text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-blue-500 transition-colors flex items-center gap-2">
              Published Papers
            </Link>
            {!token ? (
              <>
                <Link to="/auth/register" className="text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-blue-500 transition-colors flex items-center gap-2">
                  <FaUserAlt size={12}/> Signup
                </Link>
                <Link to="/auth/login" className="text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-blue-500 transition-colors flex items-center gap-2">
                  <FaSignInAlt size={12}/> Login
                </Link>
              </>
            ) : (
              <Link to={dashboardPath} className="text-[11px] font-black uppercase tracking-widest text-blue-500 hover:text-white transition-colors flex items-center gap-2">
                <FaUserAlt size={12}/> Get Started
              </Link>
            )}
            
            <Link to="/contact" className="px-6 py-2.5 bg-blue-600 text-white rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2">
              <FaHeadset /> Contact Admin
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button onClick={toggleMobileMenu} className="lg:hidden p-2 text-blue-500">
            {isMobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-[110] lg:hidden transition-all duration-300 ${isMobileMenuOpen ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${isMobileMenuOpen ? "opacity-100" : "opacity-0"}`} onClick={toggleMobileMenu}></div>
        <div className={`absolute right-0 top-0 h-full w-full max-w-xs bg-black p-8 shadow-2xl transform transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex justify-between items-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-600">Navigation</span>
            <button onClick={toggleMobileMenu} className="text-gray-400 hover:text-white transition-colors">
              <FaTimes size={24} />
            </button>
          </div>

          <div className="space-y-3">
            {[
              { name: "Published Papers", path: "/viewpublishedpapers", icon: FaFileAlt, color: "text-blue-500" },
              { name: "Signup", path: "/auth/register", icon: FaUserAlt, color: "text-blue-500" },
              { name: "Login", path: "/auth/login", icon: FaSignInAlt, color: "text-blue-500" },
              { name: "Contact Admin", path: "/contact", icon: FaHeadset, special: true },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => { navigate(item.path); toggleMobileMenu(); }}
                className={`w-full flex items-center gap-3 px-5 py-3 rounded-xl font-black uppercase tracking-[0.15em] text-[10px] transition-all ${
                  item.special 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10" 
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <item.icon className={item.special ? "" : item.color} size={12} />
                {item.name}
              </button>
            ))}
          </div>

          <div className="absolute bottom-8 left-8 right-8 text-center">
            <p className="text-[10px] font-black uppercase text-gray-800 tracking-widest">ScholarPress v2.1</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
