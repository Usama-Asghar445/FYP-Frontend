import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUserTie, FaFileAlt, FaClock, FaCheckCircle, FaUserPlus } from "react-icons/fa";
import { getAuthConfig } from "../../../services/api/auth/api";

const ReviewMonitoring = () => {
  const [reviews, setReviews] = useState([]);

  const isOverdue = (date) => new Date(date) < new Date();

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <div className="px-1 min-w-max">
        <h2 className="text-xl lg:text-3xl font-black text-gray-900 tracking-tighter uppercase whitespace-normal">Review <span className="text-blue-600">Monitoring</span></h2>
        <p className="text-gray-400 font-bold text-[10px] lg:text-sm uppercase tracking-widest mt-1 italic">Track progress of peer reviews & deadlines</p>
      </div>

      <div className="bg-white rounded-2xl lg:rounded-3xl border border-gray-100 shadow-xl overflow-hidden min-h-[300px] flex flex-col">
        {reviews.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[900px] lg:min-w-0">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-5 lg:px-6 py-4 text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest">Paper Title</th>
                  <th className="px-5 lg:px-6 py-4 text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest">Reviewer</th>
                  <th className="px-5 lg:px-6 py-4 text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {reviews.map((review) => (
                  <tr key={review.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-5 lg:px-6 py-4 lg:py-5">
                      <div className="flex items-center gap-2 lg:gap-3">
                          <FaFileAlt className="text-gray-300 group-hover:text-blue-500 transition-all text-xs lg:text-base" />
                          <span className="text-xs lg:text-sm font-bold text-gray-800 line-clamp-1">{review.paperTitle}</span>
                      </div>
                    </td>
                    <td className="px-5 lg:px-6 py-4 lg:py-5">
                      <div className="flex items-center gap-2 text-[11px] lg:text-sm text-gray-600 font-bold">
                          <FaUserTie className="text-indigo-400" />
                          {review.reviewer}
                      </div>
                    </td>
                    <td className="px-5 lg:px-6 py-4 lg:py-5 text-center">
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] lg:text-[10px] font-black uppercase tracking-tight border ${
                        review.status === "Completed" ? "bg-green-50 text-green-600 border-green-100" : "bg-amber-50 text-amber-600 border-amber-100"
                      }`}>
                        {review.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-12 text-center">
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 lg:mb-6">
              <FaClock className="text-2xl lg:text-4xl text-slate-200" />
            </div>
            <h3 className="text-lg lg:text-xl font-black text-slate-800 uppercase tracking-tighter">No Activities</h3>
            <p className="text-slate-400 text-[10px] lg:text-sm font-bold italic mt-2 max-w-[200px] lg:max-w-xs">
              When papers are assigned to reviewers, tracking data will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewMonitoring;
