import React, { useState } from "react";
import { FaUser, FaEnvelope, FaTag, FaCommentAlt, FaPaperPlane, FaPhoneAlt, FaEnvelopeOpenText } from "react-icons/fa";
import { submitContact } from "../../services/api/contact/api";
import { useGetUser } from "../../hooks/auth/useGetUser";
import Swal from "sweetalert2";
import { io } from "socket.io-client";
const SOCKET_URL = "http://localhost:4000";

const ContactUs = () => {
  const { user } = useGetUser();
  const [formData, setFormData] = useState({
    name: user ? `${user.firstName} ${user.lastName}` : "",
    email: user ? user.email : "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...formData, userId: user?._id };
      const res = await submitContact(payload);
      
      // Real-time socket emission with robust connection configuration
      const socket = io(SOCKET_URL, { 
        transports: ["websocket", "polling"],
        reconnectionAttempts: 5
      });
      
      socket.on("connect", () => {
        socket.emit("newAdminNotification", {
          _id: Date.now().toString(),
          userId: user?._id || "Guest",
          title: "New Contact Message",
          message: `${formData.name} sent a message: ${formData.subject}`,
          type: "CONTACT_MESSAGE",
          createdAt: new Date().toISOString(),
          actionUrl: "/dashboard/messages",
          isRead: false
        });
        
        // Delay disconnect to allow message buffer to clear
        setTimeout(() => socket.disconnect(), 3000);
      });

      socket.on("connect_error", (err) => {
        console.error("Socket error on contact submission:", err);
        socket.disconnect();
      });

      Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "Your message has been successfully submitted to the admin.",
        timer: 3000,
        showConfirmButton: false,
      });
      setFormData({
        name: user ? `${user.firstName} ${user.lastName}` : "",
        email: user ? user.email : "",
        subject: "",
        message: "",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: error.message || "Failed to send message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 lg:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 px-2 sm:px-0">
      <div className="bg-white rounded-2xl lg:rounded-3xl shadow-sm border border-gray-100 p-5 lg:p-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-4xl font-black text-gray-900 mb-2 lg:mb-4 uppercase tracking-tighter">
              Get in <span className="text-blue-600">Touch</span>
            </h2>
            <p className="text-gray-500 font-bold text-xs lg:text-base italic">
              Have questions or need assistance? Our team is here to help you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            <div className="space-y-1.5">
              <label className="text-[10px] lg:text-sm font-black text-gray-700 ml-1 uppercase tracking-widest">Full Name</label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-3 h-3 lg:w-4 lg:h-4" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full pl-10 lg:pl-12 pr-4 py-3 lg:py-4 bg-gray-50 border border-gray-100 rounded-xl lg:rounded-2xl focus:ring-4 focus:ring-blue-100 focus:bg-white outline-none transition-all font-bold text-sm lg:text-base"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] lg:text-sm font-black text-gray-700 ml-1 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-3 h-3 lg:w-4 lg:h-4" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-10 lg:pl-12 pr-4 py-3 lg:py-4 bg-gray-50 border border-gray-100 rounded-xl lg:rounded-2xl focus:ring-4 focus:ring-blue-100 focus:bg-white outline-none transition-all font-bold text-sm lg:text-base"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="text-[10px] lg:text-sm font-black text-gray-700 ml-1 uppercase tracking-widest">Subject</label>
              <div className="relative">
                <FaTag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-3 h-3 lg:w-4 lg:h-4" />
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  className="w-full pl-10 lg:pl-12 pr-4 py-3 lg:py-4 bg-gray-50 border border-gray-100 rounded-xl lg:rounded-2xl focus:ring-4 focus:ring-blue-100 focus:bg-white outline-none transition-all font-bold text-sm lg:text-base"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="text-[10px] lg:text-sm font-black text-gray-700 ml-1 uppercase tracking-widest">Message</label>
              <div className="relative">
                <FaCommentAlt className="absolute left-4 top-4 text-gray-400 w-3 h-3 lg:w-4 lg:h-4" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Write your message here..."
                  required
                  className="w-full pl-10 lg:pl-12 pr-4 py-3 lg:py-4 bg-gray-50 border border-gray-100 rounded-xl lg:rounded-2xl focus:ring-4 focus:ring-blue-100 focus:bg-white outline-none transition-all font-bold text-sm lg:text-base resize-none"
                />
              </div>
            </div>

            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 lg:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl lg:rounded-2xl font-black text-xs lg:text-sm uppercase tracking-widest transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 disabled:opacity-70 transform active:scale-95"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <FaPaperPlane className="w-3 h-3 lg:w-4 lg:h-4" />
                    Submit message
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Support Information Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 lg:p-10 rounded-2xl lg:rounded-3xl shadow-xl text-white group overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
          <div className="flex items-center gap-4 lg:gap-6 relative z-10">
            <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white/20 backdrop-blur-md rounded-xl lg:rounded-2xl flex items-center justify-center text-white text-xl lg:text-2xl group-hover:rotate-12 transition-transform">
              <FaEnvelopeOpenText />
            </div>
            <div>
              <p className="text-blue-100 font-black text-[10px] uppercase tracking-widest mb-1 opacity-80">Support Email</p>
              <h4 className="text-sm sm:text-lg lg:text-2xl font-black truncate">Scholarpress@gmail.com</h4>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 lg:p-10 rounded-2xl lg:rounded-3xl shadow-xl text-white group overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
          <div className="flex items-center gap-4 lg:gap-6 relative z-10">
            <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-md rounded-xl lg:rounded-2xl flex items-center justify-center text-white text-xl lg:text-2xl group-hover:rotate-12 transition-transform">
              <FaPhoneAlt />
            </div>
            <div>
              <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-1 opacity-80">Contact Number</p>
              <h4 className="text-sm sm:text-lg lg:text-2xl font-black">+92 3258011522</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
