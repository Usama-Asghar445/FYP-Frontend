import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { FaKey, FaArrowLeft } from "react-icons/fa";
import { verifyOTP, requestOTP } from "../../services/api/auth/password";
import Swal from "sweetalert2";

const VerifyOTP = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      navigate("/auth/forgot-password");
    }
  }, [email, navigate]);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");
    if (otpCode.length !== 6) return;

    setLoading(true);
    try {
      const res = await verifyOTP(email, otpCode);
      Swal.fire({
        icon: "success",
        title: "Verified!",
        text: res.message,
        timer: 2000,
        showConfirmButton: false,
      });
      navigate("/auth/reset-password", { state: { email, otp: otpCode } });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Verification Failed",
        text: error.message || "Invalid OTP. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await requestOTP(email);
      Swal.fire({
        icon: "success",
        title: "OTP Resent",
        text: "A new code has been sent to your email.",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: error.message || "Failed to resend OTP.",
      });
    } finally {
      setResending(false);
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
                <FaKey className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 mb-1.5 sm:mb-2">Verify <span className="text-blue-600">OTP</span></h2>
              <p className="text-gray-500 font-bold text-[11px] sm:text-[13px] lg:text-base leading-snug">We've sent a 6-digit code to <br /><span className="text-gray-900 font-black">{email}</span></p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              <div className="flex justify-between gap-1.5 sm:gap-2">
                {otp.map((data, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    className="w-full h-10 sm:h-14 bg-gray-50 border-2 border-gray-100 rounded-lg sm:rounded-xl text-center text-base sm:text-xl font-black text-gray-900 focus:border-blue-500 focus:bg-white focus:ring-2 sm:focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                    value={data}
                    onChange={(e) => handleChange(e.target, index)}
                    onFocus={(e) => e.target.select()}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={loading || otp.join("").length !== 6}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "Verify & Continue"
                )}
              </button>
            </form>

            <div className="mt-8 text-center space-y-4">
              <p className="text-gray-500 text-sm font-medium">
                Didn't receive code?{" "}
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resending}
                  className="text-blue-600 hover:text-blue-700 font-black transition-colors disabled:opacity-50"
                >
                  {resending ? "Resending..." : "Resend"}
                </button>
              </p>
              
              <Link
                to="/auth/forgot-password"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-600 font-bold text-xs transition-colors"
              >
                <FaArrowLeft className="w-3 h-3" />
                Change Email
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
