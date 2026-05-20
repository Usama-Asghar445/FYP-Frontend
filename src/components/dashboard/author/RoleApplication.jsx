import React, { useState } from "react";
import { FaGraduationCap, FaCloudUploadAlt, FaCheckCircle, FaExclamationTriangle, FaSpinner } from "react-icons/fa";
import { applyForRole } from "../../../services/api/profile/api";

const ApplyForRole = ({ user, onRoleApplied }) => {
  const [formData, setFormData] = useState({
    appliedRole: "Reviewer",
    degree: "",
    institution: "",
    passingYear: "",
    major: "",
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const roles = ["Reviewer", "Editor", "Associate Editor"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const data = new FormData();
      data.append("appliedRole", formData.appliedRole);
      data.append("degree", formData.degree);
      data.append("institution", formData.institution);
      data.append("passingYear", formData.passingYear);
      data.append("major", formData.major);
      if (file) {
        data.append("document", file);
      }

      const response = await applyForRole(data);
      if (response.success) {
        setMessage(response.message);
        if (onRoleApplied) onRoleApplied();
        // Reset form
        setFormData({
            appliedRole: "Reviewer",
            degree: "",
            institution: "",
            passingYear: "",
            major: "",
        });
        setFile(null);
      }
    } catch (err) {
      console.error("Application Error:", err);
      setError(err.response?.data?.message || "Something went wrong while submitting your application.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-4 lg:py-8 px-2 lg:px-0">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 lg:px-8 py-6 lg:py-10 text-white relative">
          <div className="flex items-center gap-3 lg:gap-4 mb-2">
            <div className="p-2 lg:p-3 bg-white/20 rounded-lg backdrop-blur-sm">
              <FaGraduationCap className="text-xl lg:text-3xl" />
            </div>
            <h2 className="text-xl lg:text-3xl font-black tracking-tighter uppercase">Apply for Role</h2>
          </div>
          <p className="text-blue-100 text-xs lg:text-lg opacity-90 max-w-2xl font-medium leading-relaxed italic">
            Advance your academic career by applying for Reviewer or Editor roles. Please provide your academic credentials for verification.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-5 lg:p-8 space-y-5 lg:space-y-8">
          {/* Messages */}
          {message && (
            <div className="flex items-center gap-3 p-3 lg:p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl animate-in fade-in slide-in-from-top-2">
              <FaCheckCircle className="text-lg lg:text-xl shrink-0" />
              <p className="font-bold text-xs lg:text-sm">{message}</p>
            </div>
          )}
          {error && (
            <div className="flex items-center gap-3 p-3 lg:p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl animate-in fade-in slide-in-from-top-2">
              <FaExclamationTriangle className="text-lg lg:text-xl shrink-0" />
              <p className="font-bold text-xs lg:text-sm">{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
            {/* Role Selection */}
            <div className="space-y-1.5">
              <label className="block text-xs lg:text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Desired Role</label>
              <select
                name="appliedRole"
                value={formData.appliedRole}
                onChange={handleChange}
                className="w-full px-3 lg:px-4 py-2.5 lg:py-3.5 bg-gray-50 border border-gray-200 rounded-xl lg:rounded-2xl text-sm lg:text-base focus:ring-4 focus:ring-blue-100 transition-all outline-none font-medium"
                required
              >
                {roles.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            {/* Degree */}
            <div className="space-y-1.5">
              <label className="block text-xs lg:text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Highest Degree</label>
              <input
                type="text"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                placeholder="e.g. PhD in CS"
                className="w-full px-3 lg:px-4 py-2.5 lg:py-3.5 bg-gray-50 border border-gray-200 rounded-xl lg:rounded-2xl text-sm lg:text-base focus:ring-4 focus:ring-blue-100 transition-all outline-none font-medium"
                required
              />
            </div>

            {/* Institution */}
            <div className="space-y-1.5">
              <label className="block text-xs lg:text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Institution</label>
              <input
                type="text"
                name="institution"
                value={formData.institution}
                onChange={handleChange}
                placeholder="University Name"
                className="w-full px-3 lg:px-4 py-2.5 lg:py-3.5 bg-gray-50 border border-gray-200 rounded-xl lg:rounded-2xl text-sm lg:text-base focus:ring-4 focus:ring-blue-100 transition-all outline-none font-medium"
                required
              />
            </div>

            {/* Major */}
            <div className="space-y-1.5">
              <label className="block text-xs lg:text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Major / Subject</label>
              <input
                type="text"
                name="major"
                value={formData.major}
                onChange={handleChange}
                placeholder="Field of specialization"
                className="w-full px-3 lg:px-4 py-2.5 lg:py-3.5 bg-gray-50 border border-gray-200 rounded-xl lg:rounded-2xl text-sm lg:text-base focus:ring-4 focus:ring-blue-100 transition-all outline-none font-medium"
                required
              />
            </div>

            {/* Passing Year */}
            <div className="space-y-1.5">
              <label className="block text-xs lg:text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Passing Year</label>
              <input
                type="text"
                name="passingYear"
                value={formData.passingYear}
                onChange={handleChange}
                placeholder="YYYY"
                className="w-full px-3 lg:px-4 py-2.5 lg:py-3.5 bg-gray-50 border border-gray-200 rounded-xl lg:rounded-2xl text-sm lg:text-base focus:ring-4 focus:ring-blue-100 transition-all outline-none font-medium"
                required
              />
            </div>

            {/* File Upload */}
            <div className="space-y-1.5">
              <label className="block text-xs lg:text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Document (PDF/Image)</label>
              <div className="relative group">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  id="education-doc"
                  accept=".pdf,image/*"
                />
                <label
                  htmlFor="education-doc"
                  className="flex flex-col items-center justify-center w-full h-24 lg:h-32 px-4 border-2 border-dashed border-gray-200 rounded-xl lg:rounded-2xl cursor-pointer bg-gray-50 group-hover:bg-blue-50/50 group-hover:border-blue-300 transition-all"
                >
                  <FaCloudUploadAlt className="text-xl lg:text-3xl text-gray-400 group-hover:text-blue-500 mb-1 lg:mb-2" />
                  <span className="text-[10px] lg:text-sm text-gray-500 group-hover:text-blue-600 font-bold uppercase tracking-widest text-center truncate w-full px-2">
                    {file ? file.name : "Click to upload"}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 lg:py-4 rounded-xl lg:rounded-2xl text-white font-black text-xs lg:text-sm uppercase tracking-[0.2em] shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98] ${
                loading ? "bg-blue-400 cursor-not-allowed uppercase" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" /> Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </button>
          </div>
        </form>

        {/* Footer Note */}
        <div className="px-5 lg:px-8 py-4 lg:py-6 bg-gray-50/50 border-t border-gray-100">
          <div className="flex items-start gap-3">
            <FaExclamationTriangle className="text-amber-500 mt-0.5 shrink-0 text-xs lg:text-sm" />
            <div className="text-[10px] lg:text-sm text-gray-500 leading-relaxed font-medium">
              <span className="font-black text-gray-700 uppercase tracking-tighter">Important:</span> Your application will be reviewed within 3-5 days. Rejected applications have a <span className="text-blue-600 font-black italic">6-month cooldown</span> before re-applying.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyForRole;
