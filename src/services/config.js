export const API_ENDPOINTS = {
  auth: {
    login: "/user/login",
    register: "/user/register",
    forgotPassword: "/user/forgot-password",
    verifyEmail: "/user/email-verify",
    resendCode: "/user/resend-code",
    resetPassword: "/user/reset-password",
    getUser: "/user/get",
  },
  profile: {
    completeProfile: "/user/complete-profile",
    updateProfile: "/user/update-profile",
    applyForRole: "/role/applied-for-role",
  },
  role: {
    applyForRole: "/role/applied-for-role",
  },
  paper: {
    submit: "/paper/submit",
    submitRevision: (id) => `/paper/submit-revision/${id}`,
    getMyPapers: "/paper/my-papers",
    getPaperStatusCounts: "/paper/status-counts",
    getPaperDetails: (id) => `/paper/details/${id}`,
    getPapers: "/paper/get-papers",
    requestPublication: (id) => `/paper/request-publication/${id}`,
    submitPayment: (id) => `/paper/submit-payment/${id}`,
    getPublicPapers: "/paper/published-papers",
    togglePublic: (id) => `/paper/toggle-public/${id}`,
  },
  chiefEditor: {
    // Role Management
    getPendingApplications:
      "/editor-in-chief/role-management/get-pending-applications",
    acceptRoleStatus: "/editor-in-chief/role-management/accept-role-status",
    getUsers: "/editor-in-chief/role-management/users",
    getUserProfile: (id) => `/editor-in-chief/role-management/users/${id}`,
    getPapers: "/editor-in-chief/paper-management/get-papers",
    updateStatus: (id) =>
      `/editor-in-chief/paper-management/update-status/${id}`,
    getPublishedPapers: "/editor-in-chief/paper-management/published-papers",
    setPaymentFee: (id) => `/editor-in-chief/paper-management/set-payment-fee/${id}`,
    verifyPayment: (id) => `/editor-in-chief/paper-management/verify-payment/${id}`,
  },
  user: {
    getRelatedUsers: "/user/related-users",
  },
  notification: {
    get: "/notification",
    markRead: (id) => `/notification/mark-read/${id}`,
    markAllRead: "/notification/mark-all-read",
  },
};

export const SERVER_URL = "http://localhost:4000";
export const BASE_URL = `${SERVER_URL}/api/v1`;
