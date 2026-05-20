import React, { useState } from "react";
import { FaLock, FaUserShield, FaTimes } from "react-icons/fa";
import { showError, showSuccess } from "../../utils/swal";
import { useNavigate } from "react-router-dom";

const AdminGatekeeperModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    if (email === "scholarpress@gmail.com" && password === "admin@12345") {
      showSuccess("Access Granted! Redirecting to Admin Panel...");
      onClose();
      // Using a small delay for the modal to close and success message to show
      setTimeout(() => {
        navigate("/admin-system");
      }, 1000);
    } else {
      showError("Access Denied: Invalid Credentials");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-blue-600 p-8 text-center relative">
          <button 
            onClick={onClose}
            className="absolute right-4 top-4 text-white/50 hover:text-white transition-colors"
          >
            <FaTimes />
          </button>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20">
            <FaUserShield className="text-3xl text-white" />
          </div>
          <h2 className="text-xl font-black text-white uppercase tracking-widest">Admin Verification</h2>
          <p className="text-blue-100 text-xs mt-1 font-medium italic">Secure Gateway to ScholarPress Management</p>
        </div>

        <form onSubmit={handleVerify} className="p-8 space-y-5">
           <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Admin Email</label>
              <input 
                type="email" 
                required
                className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl text-sm font-bold outline-none transition-all"
                placeholder="Enter admin email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
           </div>

           <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Secret Key</label>
              <div className="relative">
                <input 
                  type="password" 
                  required
                  className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl text-sm font-bold outline-none transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <FaLock className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300" />
              </div>
           </div>

           <button 
            type="submit"
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-colors shadow-lg shadow-gray-200 active:scale-95 transform mt-4"
           >
             Unlock Dashboard
           </button>
        </form>
      </div>
    </div>
  );
};

export default AdminGatekeeperModal;
