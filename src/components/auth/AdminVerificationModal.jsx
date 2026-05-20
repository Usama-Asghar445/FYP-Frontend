import React, { useState } from "react";
import { FaUserShield, FaUnlockAlt, FaTimes, FaEnvelope, FaSpinner } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { showError, showSuccess } from "../../utils/swal";
import { login } from "../../services/api/auth/api";

const AdminVerificationModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleUnlock = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      
      const res = await login(email, secretKey, "Admin");
      
      if (res.role === "Admin") {
        localStorage.setItem("authToken", res.token);
        localStorage.setItem("userRole", res.role);
        showSuccess("Identity Verified! Welcome to the Master Control.");
        navigate("/admin-system");
        onClose();
      } else {
        showError("This portal is only for System Administrators.");
      }
    } catch (err) {
      showError(err.response?.data?.message || "Invalid Admin Credentials or Secret Key");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-3xl sm:rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        
        {/* Blue Header */}
        <div className="bg-blue-600 px-6 sm:px-8 py-8 sm:py-10 text-white flex flex-col items-center text-center">
          <button 
            onClick={onClose}
            className="absolute top-4 sm:top-6 right-4 sm:right-6 text-white/50 hover:text-white transition-colors"
          >
            <FaTimes className="text-lg sm:text-xl" />
          </button>
          
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center backdrop-blur-sm mb-3 sm:mb-4 shadow-xl border border-white/30">
            <FaUserShield className="text-2xl sm:text-3xl" />
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-black italic leading-tight">
            Admin Verification
          </h2>
          <p className="text-blue-100 text-[10px] sm:text-xs font-bold mt-1 sm:mt-2 tracking-tight opacity-80">
            Secure Gateway to ScholarPress Management
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleUnlock} className="p-6 sm:p-10 space-y-6 sm:space-y-8">
          
          <div className="space-y-4 sm:space-y-6">
            {/* Admin Email */}
            <div className="space-y-1.5 sm:space-y-2">
              <label className="text-[10px] font-black tracking-tight text-slate-400 ml-1">
                Admin Email
              </label>
              <div className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border-0 rounded-xl sm:rounded-2xl px-5 sm:px-6 py-3 sm:py-4 text-slate-800 font-bold focus:ring-4 focus:ring-blue-100 transition-all outline-none text-sm sm:text-base"
                  placeholder="Enter admin email..."
                  required
                />
              </div>
            </div>

            {/* Secret Key */}
            <div className="space-y-1.5 sm:space-y-2">
              <label className="text-[10px] font-black tracking-tight text-slate-400 ml-1">
                Secret Key
              </label>
              <div className="relative flex items-center">
                <input
                  type="password"
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  className="w-full bg-slate-50 border-0 rounded-xl sm:rounded-2xl px-5 sm:px-6 py-3 sm:py-4 text-slate-800 font-bold focus:ring-4 focus:ring-blue-100 transition-all outline-none text-sm sm:text-base"
                  placeholder="••••••••"
                  required
                />
                <FaUnlockAlt className="absolute right-5 sm:right-6 text-slate-200" />
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0f172a] text-white py-3.5 sm:py-5 rounded-xl sm:rounded-2xl font-black tracking-tight text-[11px] sm:text-xs shadow-2xl shadow-slate-900/30 hover:bg-slate-800 transform hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? <FaSpinner className="animate-spin" /> : "Unlock Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminVerificationModal;
