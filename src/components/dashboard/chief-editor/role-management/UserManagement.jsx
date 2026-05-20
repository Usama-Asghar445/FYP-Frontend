import React, { useState, useEffect } from 'react';
import { FaUserCircle, FaEye, FaUsers, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import DataTable from '../../../common/DataTable';
import UserProfileModal from '../../../common/UserProfileModal';
import { getAllUsers, getUserFullProfile, deleteUser, updateUserRole } from '../../../../services/api/chief-editor/roleApi';
import { showSuccess, showError } from '../../../../utils/swal';
import { getImageUrl } from '../../../../utils/imageUrl';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Profile Modal State
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getAllUsers("All");
      if (res.success) {
        setUsers(res.data || []);
      }
    } catch (err) {
      showError(err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleViewProfile = async (userId) => {
    setProfileModalOpen(true);
    setProfileLoading(true);
    try {
      const res = await getUserFullProfile(userId);
      if (res.success) {
        setSelectedProfile(res.data);
      }
    } catch (err) {
      showError(err.message || "Failed to load user profile");
      setProfileModalOpen(false);
    } finally {
      setProfileLoading(false);
    }
  };


  const handleDelete = async (userId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await deleteUser(userId);
          if (res.success) {
            showSuccess(res.message);
            fetchUsers();
          }
        } catch (err) {
          showError(err.message || "Failed to delete user");
        }
      }
    });
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await updateUserRole(userId, newRole);
      if (res.success) {
        showSuccess(res.message);
        fetchUsers();
      }
    } catch (err) {
      showError(err.message || "Failed to update role");
    }
  };

  const columns = [
    {
      header: "User",
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center overflow-hidden shrink-0 shadow-sm border border-indigo-200">
            {row.profileImage ? (
              <img 
                src={getImageUrl(row.profileImage)} 
                alt={row.firstName} 
                className="w-full h-full object-cover" 
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${row.firstName}+${row.lastName}&background=random`;
                }}
              />
            ) : (
              <FaUserCircle className="w-6 h-6 opacity-70" />
            )}
          </div>
          <div>
            <p className="font-bold text-gray-900">{row.firstName} {row.lastName}</p>
            <p className="text-xs text-gray-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Role",
      accessor: (row) => {
        const roles = [
          "Admin",
          "Editor in Chief",
          "Editor",
          "Associate Editor",
          "Reviewer",
          "Author",
          
        ];

        const isAdminOrChief = row.role === "Admin" || row.role === "Editor in Chief";

        if (isAdminOrChief) {
          return (
            <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
              row.role === "Admin" 
                ? "bg-purple-50 text-purple-600 border-purple-100" 
                : "bg-blue-50 text-blue-600 border-blue-100"
            }`}>
              {row.role}
            </div>
          );
        }

        return (
          <select 
            value={row.role || 'Author'} 
            onChange={(e) => handleRoleChange(row._id, e.target.value)}
            className="px-2 py-1 bg-white text-gray-700 rounded-lg text-[11px] font-bold border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm cursor-pointer hover:border-gray-300 transition-all"
          >
            {roles.filter(r => r !== "Admin" && r !== "Editor in Chief").map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        );
      },
    },
    {
      header: "Actions",
      accessor: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleViewProfile(row._id)}
            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-transparent hover:border-indigo-100"
            title="View Profile"
          >
            <FaEye />
          </button>
          <button
            onClick={() => handleDelete(row._id)}
            className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100"
            title="Delete User"
          >
            <FaTrash />
          </button>
        </div>
      ),
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <FaUsers className="text-indigo-600" /> Platform Users
          </h1>
          <p className="text-gray-500 text-sm mt-1">Manage and view all registered users across the journal.</p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 shadow-sm">
          <span className="text-sm font-bold text-indigo-700">Total Users: {users.length}</span>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-16 flex flex-col items-center justify-center border border-gray-100 shadow-sm">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-500 font-medium">Loading platform users...</p>
        </div>
      ) : (
        <DataTable 
          columns={columns} 
          data={users} 
          searchPlaceholder="Search users by name, email, or institution..."
        />
      )}

      {/* Profile Modal */}
      <UserProfileModal 
        isOpen={profileModalOpen}
        onClose={() => { setProfileModalOpen(false); setSelectedProfile(null); }}
        user={selectedProfile}
        loading={profileLoading}
      />
    </div>
  );
};

export default UserManagement;
