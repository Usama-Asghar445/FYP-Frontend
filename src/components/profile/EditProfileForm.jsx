
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUniversity,
  FaBuilding,
  FaBriefcase,
  FaGlobe,
  FaCity,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaTags,
  FaCamera,
  FaTimes,
  FaSpinner,
  FaSave,
  FaPlus,
} from "react-icons/fa";
import {
  useUpdateProfile,
  FIELD_OF_STUDY_OPTIONS,
} from "../../hooks/auth/useUpdateProfile";
import { getImageUrl } from "../../utils/imageUrl";

const EditProfileForm = ({ user, onSuccess, onCancel }) => {
  const {
    formData,
    imagePreview,
    existingImage,
    loading,
    errors,
    specializationInput,
    setSpecializationInput,
    handleChange,
    handleImageChange,
    removeImage,
    handleSubmit,
    addSpecialization,
    removeSpecialization,
    handleSpecializationKeyPress,
  } = useUpdateProfile(user, onSuccess);

  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`.toUpperCase();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
          <h1 className="text-2xl font-bold text-white">Edit Profile</h1>
          <p className="text-blue-100 mt-2">Update your profile information</p>
        </div>

        <form onSubmit={handleSubmit} className="p-4 lg:p-8">
          {/* Profile Image Section */}
          <div className="flex justify-center mb-6 lg:mb-10">
            <div className="relative group">
              <div className="w-28 h-28 lg:w-40 lg:h-40 rounded-full overflow-hidden bg-gray-50 border-4 border-white shadow-2xl flex-shrink-0 relative">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile Preview"
                    className="w-full h-full object-cover"
                  />
                ) : existingImage ? (
                  <img
                    src={getImageUrl(existingImage)}
                    alt="Current Profile"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${formData.firstName}+${formData.lastName}&background=random`;
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 text-3xl lg:text-5xl font-black">
                    {getInitials(formData.firstName, formData.lastName)}
                  </div>
                )}
              </div>

              {/* Image Upload Button */}
              <label className="absolute bottom-1 right-1 lg:bottom-2 lg:right-2 bg-blue-600 text-white p-2.5 lg:p-3 rounded-2xl cursor-pointer hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/30 active:scale-90 border-2 border-white">
                <FaCamera className="text-xs lg:text-base" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {/* Remove Image Button */}
              {imagePreview && (
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-1 right-1 bg-rose-500 text-white p-1.5 rounded-full hover:bg-rose-600 transition-all shadow-lg border-2 border-white"
                >
                  <FaTimes className="text-[10px]" />
                </button>
              )}
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-6 lg:mb-10">
            <h2 className="text-base lg:text-lg font-black text-gray-800 mb-4 pb-2 border-b-2 border-gray-100 uppercase tracking-tighter">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
              {/* First Name */}
              <div className="space-y-1.5">
                <label className="block text-xs lg:text-sm font-bold text-gray-700 uppercase tracking-wider">
                  First Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs" />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-2.5 lg:py-3.5 bg-gray-50 border rounded-xl lg:rounded-2xl text-sm lg:text-base focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-gray-300 ${
                      errors.firstName ? "border-rose-400" : "border-gray-200"
                    }`}
                  />
                </div>
                {errors.firstName && (
                  <p className="text-rose-500 text-[10px] lg:text-xs font-bold px-1 italic">
                    {errors.firstName}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div className="space-y-1.5">
                <label className="block text-xs lg:text-sm font-bold text-gray-700 uppercase tracking-wider">
                  Last Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs" />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-2.5 lg:py-3.5 bg-gray-50 border rounded-xl lg:rounded-2xl text-sm lg:text-base focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-gray-300 ${
                      errors.lastName ? "border-rose-400" : "border-gray-200"
                    }`}
                  />
                </div>
                {errors.lastName && (
                  <p className="text-rose-500 text-[10px] lg:text-xs font-bold px-1 italic">{errors.lastName}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="block text-xs lg:text-sm font-bold text-gray-700 uppercase tracking-wider">
                  Phone Number
                </label>
                <div className="relative">
                  <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs" />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 lg:py-3.5 bg-gray-50 border border-gray-200 rounded-xl lg:rounded-2xl text-sm lg:text-base focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-gray-300"
                  />
                </div>
              </div>

              {/* Email - Read Only */}
              <div className="space-y-1.5">
                <label className="block text-xs lg:text-sm font-bold text-gray-700 uppercase tracking-wider">
                  Email Address
                  <span className="ml-2 text-[10px] text-gray-400 normal-case italic">
                    (Locked)
                  </span>
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300 text-xs" />
                  <input
                    type="email"
                    value={formData.email}
                    disabled
                    className="w-full pl-10 pr-4 py-2.5 lg:py-3.5 border border-gray-100 rounded-xl lg:rounded-2xl bg-gray-100/50 text-gray-400 cursor-not-allowed text-sm lg:text-base italic"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2.5 sm:py-3.5 border-2 border-gray-100 text-gray-500 rounded-xl lg:rounded-2xl hover:bg-gray-50 hover:text-gray-800 transition-all font-black text-xs uppercase tracking-widest active:scale-95 text-center"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-2.5 sm:py-3.5 bg-blue-600 text-white rounded-xl lg:rounded-2xl hover:bg-blue-700 transition-all font-black text-xs uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 active:scale-95"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin text-sm" />
                  Saving...
                </>
              ) : (
                <>
                  <FaSave className="text-sm" />
                  Save 
                </>
              )}
            </button>
          </div>

          {/* Professional Information */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
              Professional Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Institution */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Institution <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaUniversity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.institution ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.institution && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.institution}
                  </p>
                )}
              </div>

              {/* Department */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaBuilding className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.department ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.department && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.department}
                  </p>
                )}
              </div>

              {/* Designation */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Designation <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaBriefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.designation ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.designation && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.designation}
                  </p>
                )}
              </div>

              {/* Field of Study - READ ONLY */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field of Study
                  <span className="ml-2 text-xs text-gray-500">
                    (Cannot be changed)
                  </span>
                </label>
                <div className="relative">
                  <FaGraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={formData.fieldOfStudy}
                    disabled
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Location Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
              Location Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Country */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaGlobe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.country ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.country && (
                  <p className="text-red-500 text-sm mt-1">{errors.country}</p>
                )}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaCity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.city ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.city && (
                  <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.address ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
              Additional Details
            </h2>

            {/* Specializations */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Specializations <span className="text-red-500">*</span>
                <span className="text-gray-500 text-xs ml-2">
                  (Press Enter or click Add)
                </span>
              </label>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <FaTags className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={specializationInput}
                    onChange={(e) => setSpecializationInput(e.target.value)}
                    onKeyPress={handleSpecializationKeyPress}
                    placeholder="e.g., Machine Learning"
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.specializations
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                <button
                  type="button"
                  onClick={addSpecialization}
                  className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  <FaPlus className="text-sm" />
                  Add
                </button>
              </div>

              {formData.specializations.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.specializations.map((spec, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {spec}
                      <button
                        type="button"
                        onClick={() => removeSpecialization(index)}
                        className="text-blue-500 hover:text-red-500 transition"
                      >
                        <FaTimes className="text-xs" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {errors.specializations && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.specializations}
                </p>
              )}
            </div>

            {/* Biography */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Biography <span className="text-red-500">*</span>
                <span className="text-gray-500 text-xs ml-2">
                  (Minimum 50 characters)
                </span>
              </label>
              <textarea
                name="biography"
                value={formData.biography}
                onChange={handleChange}
                rows={5}
                placeholder="Write a brief biography about yourself..."
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                  errors.biography ? "border-red-500" : "border-gray-300"
                }`}
              />
              <div className="flex justify-between mt-1">
                {errors.biography && (
                  <p className="text-red-500 text-sm">{errors.biography}</p>
                )}
                <p className="text-gray-400 text-sm ml-auto">
                  {formData.biography.length} characters
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-6 border-t">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <FaSave />
                  Save 
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileForm;
