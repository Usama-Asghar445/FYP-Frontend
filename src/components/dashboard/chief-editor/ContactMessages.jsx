import React, { useEffect, useState } from "react";
import { getContactMessages } from "../../../services/api/contact/api";
import { FaEnvelope, FaUser, FaClock, FaCheckCircle, FaExclamationCircle, FaTag, FaQuoteLeft } from "react-icons/fa";

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await getContactMessages();
        setMessages(res.data);
      } catch (error) {
        console.error("Failed to fetch contact messages", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4 lg:space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between gap-4 px-1">
        <div className="min-w-max">
          <h2 className="text-xl lg:text-3xl font-black text-gray-900 tracking-tighter uppercase whitespace-normal">Inquiry <span className="text-blue-600">Messages</span></h2>
          <p className="text-gray-400 font-bold text-[10px] lg:text-sm uppercase tracking-widest mt-1 italic">Manage user inquiries and visitors</p>
        </div>
        <div className="px-3 lg:px-4 py-1.5 lg:py-2 bg-blue-50 text-blue-600 rounded-xl lg:rounded-2xl font-black text-[10px] lg:text-sm border border-blue-100 shrink-0">
          {messages.length}
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="bg-white rounded-2xl lg:rounded-3xl p-12 lg:p-20 text-center border-2 border-dashed border-gray-100">
          <FaEnvelope className="mx-auto w-10 h-10 lg:w-12 lg:h-12 text-gray-200 mb-4" />
          <h3 className="text-slate-800 font-black uppercase tracking-tighter text-sm lg:text-base italic">Empty Inbox</h3>
          <p className="text-gray-400 text-[10px] lg:text-xs mt-2 font-bold uppercase tracking-widest opacity-60">No user messages yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {messages.map((msg) => (
            <div key={msg._id} className="bg-white border border-gray-100 rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-sm hover:shadow-md transition-all group overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3 lg:gap-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-50 rounded-xl lg:rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0">
                    <FaUser className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-black text-gray-900 text-sm lg:text-lg leading-tight uppercase tracking-tight truncate">{msg.name}</h3>
                    <p className="text-blue-500 font-bold text-xs lg:text-sm truncate">{msg.email}</p>
                    <div className="flex items-center gap-2 text-[10px] lg:text-xs text-gray-400 font-bold mt-1 uppercase tracking-widest">
                      <FaTag className="w-3 h-3 lg:w-3.5 lg:h-3.5 shrink-0" /> <span className="truncate">{msg.subject}</span>
                    </div>
                  </div>
                </div>
                <div className="sm:text-right flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2">
                  <div className="flex items-center gap-1.5 text-[9px] lg:text-[10px] text-gray-400 font-black uppercase tracking-widest shrink-0">
                    <FaClock className="hidden sm:block" />
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-[9px] lg:text-[10px] font-black uppercase tracking-widest border ${
                    msg.status === 'unread' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                  }`}>
                    {msg.status}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 lg:mt-6 p-4 lg:p-6 bg-gray-50 rounded-xl lg:rounded-2xl border border-gray-100 relative overflow-hidden">
                <FaQuoteLeft className="absolute -top-1 -left-1 w-10 h-10 text-blue-200/20 -rotate-12" />
                <p className="text-gray-600 font-bold text-[11px] lg:text-sm leading-relaxed relative z-10 whitespace-pre-wrap italic">
                  {msg.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactMessages;
