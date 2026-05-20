import React from 'react';
import { FaUserLock, FaEnvelope, FaHeadset } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const BlockedOverlay = () => {
    return (
        <div className="fixed inset-0 z-[9999] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden relative group">
                {/* Decorative Background Elements */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-rose-500/10 blur-3xl rounded-full group-hover:bg-rose-500/20 transition-all duration-700"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full group-hover:bg-blue-500/20 transition-all duration-700"></div>

                <div className="relative p-8 lg:p-12 text-center">
                    <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-rose-100 animate-pulse">
                        <FaUserLock className="text-4xl text-rose-600" />
                    </div>

                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase mb-4">
                        Account <span className="text-rose-600">Blocked</span>
                    </h2>

                    <p className="text-slate-500 font-bold leading-relaxed mb-10 text-sm uppercase tracking-widest">
                        Your account has been blocked by the system administrator. You no longer have access to the platform's features.
                    </p>

                    <div className="space-y-4">
                        <Link 
                            to="/contact"
                            className="flex items-center justify-center gap-3 w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-95 group"
                        >
                            <FaHeadset className="text-rose-500 group-hover:rotate-12 transition-transform" />
                            Contact Support
                        </Link>

                        <div className="flex items-center gap-4 py-4 px-6 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                                <FaEnvelope className="text-slate-400" />
                            </div>
                            <div className="text-left">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Admin Email</p>
                                <p className="text-xs font-black text-slate-800">scholarpress@gmail.com</p>
                            </div>
                        </div>
                    </div>

                    <p className="mt-8 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                        Please provide your registered email while contacting support.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BlockedOverlay;
