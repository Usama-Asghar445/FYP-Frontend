import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaLock, FaCheckCircle, FaEye, FaEyeSlash } from "react-icons/fa";
import { resetPassword } from "../../services/api/auth/password";
import Swal from "sweetalert2";

const ResetPassword = () => {
  const [passwords, setPasswords] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      navigate("/auth/forgot-password");
    }
  }, [email, navigate]);

  const handleChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      return Swal.fire({
        icon: "error",
        title: "Match Error",
        text: "Passwords do not match!",
      });
    }

    if (passwords.newPassword.length < 6) {
        return Swal.fire({
          icon: "error",
          text: "Password must be at least 6 characters long.",
        });
      }

    setLoading(true);
    try {
      const res = await resetPassword(email, passwords.newPassword);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: res.message,
        confirmButtonText: "Go to Login",
        confirmButtonColor: "#2563eb",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/auth/login");
        }
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Reset Failed",
        text: error.message || "Failed to reset password. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-8 lg:p-10 relative overflow-hidden group">
          <div className="absolute -top-24 -right-24 w-32 h-32 sm:w-48 sm:h-48 bg-blue-500/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-6 sm:mb-10">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 bg-blue-50 text-blue-600 rounded-2xl sm:rounded-3xl mb-4 sm:mb-6 shadow-sm">
                <FaLock className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 mb-1.5 sm:mb-2">New <span className="text-blue-600">Password</span></h2>
              <p className="text-gray-500 font-bold text-[11px] sm:text-[13px] lg:text-base leading-snug">Create a strong password to secure your account.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-xs sm:text-sm font-black text-gray-400 ml-1 uppercase tracking-wider">New Password</label>
                <div className="relative group/input">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-blue-500 transition-colors text-xs sm:text-sm" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="newPassword"
                    value={passwords.newPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-xl sm:rounded-2xl outline-none focus:bg-white focus:border-blue-200 transition-all font-bold text-xs sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors text-xs sm:text-sm"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-xs sm:text-sm font-black text-gray-400 ml-1 uppercase tracking-wider">Confirm Password</label>
                <div className="relative">
                  <FaCheckCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs sm:text-sm" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={passwords.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-xl sm:rounded-2xl outline-none focus:bg-white focus:border-blue-200 transition-all font-bold text-xs sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "Reset Password"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;