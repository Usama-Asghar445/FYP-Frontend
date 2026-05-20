import React, { useState } from "react";
import { FaGlobe, FaImage, FaLock, FaBell, FaSave } from "react-icons/fa";
import { showSuccess } from "../../../utils/swal";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    platformName: "ScholarPress",
    tagline: "Global Academic Publishing Platform",
    allowRegistration: true,
    maintenanceMode: false,
    emailNotifications: true,
    autoApproveAuthors: false,
  });

  const handleSave = () => {
    // Mock save
    showSuccess("Platform settings updated successfully!");
  };

  return (
    <div className="space-y-6 lg:space-y-10 animate-in fade-in duration-500">
      <div className="px-1 min-w-max">
        <h2 className="text-xl lg:text-3xl font-black text-gray-900 tracking-tighter uppercase whitespace-normal">Platform <span className="text-blue-600">Settings</span></h2>
        <p className="text-gray-400 font-bold text-[10px] lg:text-sm uppercase tracking-widest mt-1 italic">Configure global rules & branding</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* General Settings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-5 lg:p-8 rounded-2xl lg:rounded-3xl border border-gray-100 shadow-sm space-y-6">
             <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                <FaGlobe className="text-blue-600" />
                <h3 className="font-black text-gray-800 tracking-tight uppercase text-xs lg:text-sm">Platform Info</h3>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                <div className="space-y-2">
                   <label className="text-[10px] lg:text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Name</label>
                   <input 
                    type="text" 
                    value={settings.platformName}
                    onChange={(e) => setSettings({...settings, platformName: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl lg:rounded-2xl text-[13px] lg:text-sm font-bold focus:ring-2 focus:ring-blue-600/10 transition-all outline-none"
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] lg:text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Tagline</label>
                   <input 
                    type="text" 
                    value={settings.tagline}
                    onChange={(e) => setSettings({...settings, tagline: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl lg:rounded-2xl text-[13px] lg:text-sm font-bold focus:ring-2 focus:ring-blue-600/10 transition-all outline-none"
                   />
                </div>
             </div>
          </div>

          <div className="bg-white p-5 lg:p-8 rounded-2xl lg:rounded-3xl border border-gray-100 shadow-sm space-y-6">
             <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                <FaLock className="text-rose-600" />
                <h3 className="font-black text-gray-800 tracking-tight uppercase text-xs lg:text-sm">Access Control</h3>
             </div>
             
             <div className="space-y-3 lg:space-y-4">
                {[
                  { label: "Registration", sub: "Allow new accounts", key: "allowRegistration", color: "blue" },
                  { label: "Maintenance", sub: "Offline for non-admins", key: "maintenanceMode", color: "rose" }
                ].map((toggle) => (
                  <div key={toggle.key} className="flex items-center justify-between p-3.5 lg:p-4 bg-gray-50 rounded-xl lg:rounded-2xl">
                    <div>
                        <p className="text-xs lg:text-sm font-bold text-gray-800">{toggle.label}</p>
                        <p className="text-[9px] lg:text-[11px] text-gray-400 font-medium">{toggle.sub}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings[toggle.key]}
                        onChange={(e) => setSettings({...settings, [toggle.key]: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className={`w-10 lg:w-11 h-5 lg:h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 lg:after:h-5 after:w-4 lg:after:w-5 after:transition-all ${toggle.color === "blue" ? "peer-checked:bg-blue-600" : "peer-checked:bg-rose-600"}`}></div>
                    </label>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Sidebar Settings Area */}
        <div className="space-y-6">
          <div className="bg-white p-5 lg:p-8 rounded-2xl lg:rounded-3xl border border-gray-100 shadow-sm space-y-6">
             <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                <FaImage className="text-indigo-600" />
                <h3 className="font-black text-gray-800 tracking-tight uppercase text-xs lg:text-sm">Branding</h3>
             </div>
             <div className="w-full h-24 lg:h-32 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl lg:rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-100 transition-colors">
                <FaImage className="text-gray-300 text-xl lg:text-2xl" />
                <span className="text-[9px] lg:text-[10px] font-black text-gray-400 uppercase tracking-widest">Update Logo</span>
             </div>
          </div>

          <button 
            onClick={handleSave}
            className="w-full py-4 lg:py-5 bg-blue-600 text-white rounded-2xl lg:rounded-3xl font-black uppercase tracking-widest flex items-center justify-center gap-2.5 shadow-xl shadow-blue-200 hover:scale-[1.02] transition-transform active:scale-95 text-xs lg:text-sm"
          >
            <FaSave className="text-sm lg:text-base" /> Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
