import React, { useState, useEffect } from 'react';
import { FaUserCircle, FaEye, FaUsers, FaTrash, FaUserShield, FaCrown } from 'react-icons/fa';
import Swal from 'sweetalert2';
import DataTable from '../../../common/DataTable';
import UserProfileModal from '../../../common/UserProfileModal';
import { getAllUsersForAdmin, makeChiefEditor, toggleUserStatus } from '../../../../services/api/admin/adminApi';
import { deleteUser, getUserFullProfile } from '../../../../services/api/chief-editor/roleApi';
import { showSuccess, showError } from '../../../../utils/swal';
import { getImageUrl } from '../../../../utils/imageUrl';

const AdminUserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Profile Modal State
    const [profileModalOpen, setProfileModalOpen] = useState(false);
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [profileLoading, setProfileLoading] = useState(false);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await getAllUsersForAdmin();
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

    const handleMakeChiefEditor = async (userId) => {
        Swal.fire({
            title: 'Promote to Editor-in-Chief?',
            text: "This user will have full administrative control over the journal. This action is critical.",
            icon: 'warning',
            input: 'textarea',
            inputPlaceholder: 'Enter a note for the user (optional)...',
            showCancelButton: true,
            confirmButtonColor: '#2563eb',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, Promote Now!',
            showLoaderOnConfirm: true,
            preConfirm: (note) => {
                return makeChiefEditor(userId, note)
                    .then(response => {
                        if (!response.success) throw new Error(response.message);
                        return response;
                    })
                    .catch(error => {
                        Swal.showValidationMessage(`Request failed: ${error.message}`);
                    });
            },
            allowOutsideClick: () => !Swal.isLoading()
        }).then((result) => {
            if (result.isConfirmed) {
                showSuccess("Successfully promoted to Editor-in-Chief!");
                fetchUsers();
            }
        });
    };

    const handleToggleStatus = async (userId, status) => {
        try {
            const res = await toggleUserStatus(userId, status);
            if (res.success) {
                showSuccess(res.message || "Status updated successfully");
                fetchUsers();
            } else {
                showError(res.message || "Failed to update status");
            }
        } catch (err) {
            showError(err.message || "An error occurred");
        }
    };

    const columns = [
        {
            header: "User",
            accessor: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center overflow-hidden shrink-0 shadow-sm border border-slate-200">
                        {row.profileImage ? (
                            <img 
                                src={getImageUrl(row.profileImage)} 
                                alt={row.firstName} 
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://ui-avatars.com/api/?name=" + row.firstName + "+" + row.lastName + "&background=random";
                                }}
                            />
                        ) : (
                            <FaUserCircle className="w-6 h-6 opacity-70" />
                        )}
                    </div>
                    <div>
                        <p className="font-bold text-slate-900">{row.firstName} {row.lastName}</p>
                        <p className="text-xs text-slate-500">{row.email}</p>
                    </div>
                </div>
            ),
        },
        {
            header: "Role",
            accessor: (row) => (
                <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        row.role?.toLowerCase().trim() === 'editor in chief' 
                        ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                        {row.role}
                    </span>
                    {row.role?.toLowerCase().trim() === 'editor in chief' && <FaCrown className="text-amber-500 animate-pulse" />}
                </div>
            ),
        },
        {
            header: "Status",
            accessor: (row) => {
                const isAdmin = row.role?.toLowerCase() === 'admin';
                return (
                    <button 
                        disabled={isAdmin}
                        onClick={() => handleToggleStatus(row._id, !row.isActive)}
                        className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all ${
                            isAdmin 
                                ? "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
                                : row.isActive 
                                    ? "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-600 hover:text-white" 
                                    : "bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-600 hover:text-white"
                        }`}
                    >
                        {isAdmin ? "Protected" : row.isActive ? "Active" : "Blocked"}
                    </button>
                );
            },
        },
        {
            header: "Platform Actions",
            accessor: (row) => (
                <div className="flex items-center gap-2">
                    {row.role?.toLowerCase().trim() !== 'editor in chief' && row.role?.toLowerCase().trim() !== 'admin' && (
                        <button
                            onClick={() => handleMakeChiefEditor(row._id)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-black uppercase tracking-widest hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
                            title="Promote to Chief Editor"
                        >
                            <FaCrown /> Make Chief
                        </button>
                    )}
                </div>
            ),
        },
        {
            header: "Operations",
            accessor: (row) => (
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => handleViewProfile(row._id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Profile"
                    >
                        <FaEye />
                    </button>
                    <button
                        onClick={() => {
                            Swal.fire({
                                title: 'Delete User?',
                                text: `Are you sure you want to delete ${row.firstName}?`,
                                icon: 'warning',
                                showCancelButton: true,
                                confirmButtonColor: '#ef4444',
                                confirmButtonText: 'Yes, delete!'
                            }).then(async (result) => {
                                if (result.isConfirmed) {
                                    const res = await deleteUser(row._id);
                                    if (res.success) {
                                        showSuccess("User deleted.");
                                        fetchUsers();
                                    }
                                }
                            });
                        }}
                        className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors font-bold uppercase tracking-widest text-xs"
                    >
                        <FaTrash />
                    </button>
                </div>
            ),
        }
    ];

    return (
        <div className="space-y-4 lg:space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="px-1 lg:px-0 min-w-max">
                    <h1 className="text-xl lg:text-2xl font-black text-slate-900 flex items-center gap-3 tracking-tighter uppercase whitespace-normal">
                        <FaUserShield className="text-blue-600 text-lg lg:text-2xl" /> Admin <span className="text-blue-600">Control</span>
                    </h1>
                    <p className="text-slate-400 text-[10px] lg:text-sm font-bold uppercase tracking-widest mt-1 italic">Role management & system privileges</p>
                </div>
                <div className="w-full sm:w-auto bg-slate-900 p-3 lg:p-4 rounded-xl lg:rounded-2xl text-white shadow-xl flex items-center gap-3 lg:gap-4 overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/10 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
                    <FaUsers className="text-blue-400 text-xl lg:text-2xl relative z-10" />
                    <div className="relative z-10">
                        <p className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-500">Global Users</p>
                        <p className="text-lg lg:text-xl font-black">{users.length}</p>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center p-12 lg:p-20 bg-white rounded-2xl lg:rounded-3xl border border-slate-100 shadow-xl">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="mt-4 text-slate-400 font-black uppercase tracking-widest text-[9px] lg:text-[10px]">Synchronizing database...</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl lg:rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    <DataTable 
                        columns={columns} 
                        data={users} 
                        searchPlaceholder="Search users..."
                    />
                </div>
            )}

            <UserProfileModal 
                isOpen={profileModalOpen}
                onClose={() => { setProfileModalOpen(false); setSelectedProfile(null); }}
                user={selectedProfile}
                loading={profileLoading}
            />
        </div>
    );
};

export default AdminUserManagement;
