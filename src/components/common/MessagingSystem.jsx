import React, { useState, useEffect, useRef } from "react";
import { FaPaperPlane, FaUserCircle, FaClock, FaCheckDouble, FaSpinner, FaPaperclip } from "react-icons/fa";
import { sendMessage, getPaperMessages } from "../../services/api/messaging/messagingApi";
import { io } from "socket.io-client";

const MessagingSystem = ({ paperId, currentUser, receiverId, contextRole }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    // Initialize socket connection
    socketRef.current = io("http://localhost:4000");
    
    // Join a specific room for this paper
    socketRef.current.emit("join-room", paperId);

    socketRef.current.on("new-message", (msg) => {
      if (msg.paperId === paperId) {
        setMessages((prev) => {
           // Prevent duplicates by comparing ID strings
           const isDuplicate = prev.some(m => String(m._id) === String(msg._id));
           if (isDuplicate) return prev;
           return [...prev, msg];
        });
      }
    });

    fetchMessages();

    return () => {
      socketRef.current.disconnect();
    };
  }, [paperId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchMessages = async () => {
    setFetching(true);
    try {
      const res = await getPaperMessages(paperId);
      if (res.success) {
        setMessages(res.data);
      }
    } catch (error) {
      console.error("Fetch messages error:", error);
    } finally {
      setFetching(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !receiverId) return;

    setLoading(true);
    try {
      const msgData = {
        paperId,
        receiverId,
        content: newMessage,
        type: determineMessageType(),
        instructions: {
            requiredChanges: newMessage // Simplified for now
        }
      };
      
      const res = await sendMessage(msgData);
      if (res.success) {
        setNewMessage("");
        setMessages((prev) => [...prev, res.data]);
        // Emit via socket for instant update if not already handled by server-side emit
      }
    } catch (error) {
      console.error("Send message error:", error);
    } finally {
      setLoading(false);
    }
  };

  const determineMessageType = () => {
    if (currentUser.role === "Reviewer") return "ReviewerToAE";
    if (currentUser.role === "Associate Editor") {
        if (receiverId === paperId) return "AEToChief"; // Edge case
        // If we know the target role, use it
        if (contextRole === "AE_TO_REVIEWER") return "AEToReviewer";
        if (contextRole === "AE_TO_AUTHOR") return "AEToAuthor";
        // Default fallback logic
        return "AEToAuthor"; 
    }
    if (currentUser.role === "Editor") return "EditorToAE";
    if (currentUser.role === "Editor in Chief") return "ChiefToEditor";
    if (currentUser.role === "Author") return "AuthorToAE";
    return "Unknown";
  };

  return (
    <div className="flex flex-col h-[450px] sm:h-[450px] bg-white rounded-[1.5rem] sm:rounded-[2rem] border border-gray-100 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500">
      {/* Compact Premium Header */}
      <div className="p-3 sm:p-5 bg-gradient-to-r from-slate-900 to-blue-900 text-white flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
            <FaUserCircle className="text-xl sm:text-2xl" />
          </div>
          <div>
            <h3 className="font-black text-sm sm:text-base tracking-tight leading-none">Paper Discussion</h3>
            <p className="text-[9px] sm:text-[9px] font-bold text-blue-300 uppercase tracking-widest mt-1 opacity-80">Real-time correspondence</p>
          </div>
        </div>
        {!fetching && (
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-[9px] font-black uppercase tracking-tighter text-emerald-400">Live</span>
          </div>
        )}
      </div>

      {/* Optimized Messages Feed */}
      <div className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-3 bg-gray-50/30 custom-scrollbar">
        {messages.length === 0 && !fetching ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-300 space-y-3">
            <FaClock size={24} className="opacity-20" />
            <p className="text-[9px] font-black  tracking-widest opacity-40">No discussion history</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.senderId._id === currentUser._id;
            return (
              <div 
                key={msg._id} 
                className={`flex flex-col ${isMe ? "items-end" : "items-start"} animate-in slide-in-from-bottom-2 duration-300`}
              >
                <div className={`group relative max-w-[90%] sm:max-w-[80%] p-2 sm:p-2 rounded-2xl text-[12px] sm:text-sm transition-all hover:shadow-md ${
                  isMe 
                    ? "bg-blue-600 text-white rounded-tr-none shadow-sm shadow-blue-100" 
                    : "bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-sm"
                }`}>
                  <div className={`flex items-center gap-1.5 mb-1.5 opacity-70 text-[9px] font-black uppercase tracking-widest ${isMe ? "text-blue-100" : "text-gray-400"}`}>
                    <span className="truncate max-w-[80px]">{msg.senderId.firstName}</span>
                    <span className="w-1 h-1 bg-current rounded-full opacity-30"></span>
                    <span className="opacity-60">{msg.senderId.role}</span>
                  </div>
                  
                  <div className="leading-relaxed whitespace-pre-wrap font-medium">
                    {msg.content}
                  </div>

                  <div className={`flex items-center justify-end gap-1 mt-2 opacity-50 text-[9px] font-bold ${isMe ? "text-blue-50" : "text-gray-400"}`}>
                    <span>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {isMe && <FaCheckDouble className="text-[7px]" />}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Compact Input Area */}
      <form onSubmit={handleSend} className="p-2 sm:p-3 bg-white border-t border-gray-50">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Message..."
              rows={1}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 rounded-xl text-sm transition-all resize-none outline-none font-medium placeholder:text-gray-400"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />
          </div>
          <button
            type="submit"
            disabled={loading || !newMessage.trim()}
            className="h-11 w-11 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 hover:scale-105 transition-all flex items-center justify-center shrink-0 disabled:opacity-30 disabled:scale-100"
          >
            {loading ? <FaSpinner className="animate-spin text-sm" /> : <FaPaperPlane className="text-base" />}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MessagingSystem;
