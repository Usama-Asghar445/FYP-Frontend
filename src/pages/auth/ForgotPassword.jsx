import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaArrowLeft, FaShieldAlt } from "react-icons/fa";
import { requestOTP } from "../../services/api/auth/password";
import Swal from "sweetalert2";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await requestOTP(email);
      Swal.fire({
        icon: "success",
        title: "OTP Sent!",
        text: res.message,
        timer: 3000,
        showConfirmButton: false,
      });
      navigate("/auth/verify-otp", { state: { email } });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Request Failed",
        text: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-8 lg:p-10 relative overflow-hidden group">
          {/* Background Decoration */}
          <div className="absolute -top-24 -right-24 w-32 h-32 sm:w-48 sm:h-48 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors duration-700"></div>
          <div className="absolute -bottom-24 -left-24 w-32 h-32 sm:w-48 sm:h-48 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-colors duration-700"></div>

          <div className="relative z-10">
            <div className="text-center mb-6 sm:mb-10">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 bg-blue-50 text-blue-600 rounded-2xl sm:rounded-3xl mb-4 sm:mb-6 shadow-sm transform group-hover:rotate-6 transition-transform duration-500">
                <FaShieldAlt className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 mb-1.5 sm:mb-2">Forgot <span className="text-blue-600">Password?</span></h2>
              <p className="text-gray-500 font-bold text-[11px] sm:text-[13px] lg:text-base leading-snug">Enter your email and we'll send you an OTP to reset your password.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-xs sm:text-sm font-black text-gray-400 ml-1 uppercase tracking-wider">Email Address</label>
                <div className="relative group/input">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-blue-500 transition-colors text-xs sm:text-sm" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-xl sm:rounded-2xl outline-none focus:bg-white focus:border-blue-200 transition-all font-bold text-xs sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl sm:rounded-2xl font-black text-xs sm:text-sm transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70 uppercase tracking-widest"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "Send OTP Code"
                )}
              </button>
            </form>

            <div className="mt-10 text-center">
              <Link
                to="/auth/login"
                className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold text-sm transition-colors"
              >
                <FaArrowLeft className="w-3 h-3" />
                Back to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
