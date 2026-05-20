import axios from "axios";
import { BASE_URL, API_ENDPOINTS } from "../../config";

const getAuthConfig = () => {
  const token = localStorage.getItem("authToken");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getPapers = async (params = {}) => {
  try {
    const response = await axios.get(
      `${BASE_URL}${API_ENDPOINTS.paper.getPapers}`,
      {
        ...getAuthConfig(),
        params,
      },
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const checkPlagiarism = async (paperId) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/check-plagiarism/${paperId}`,
      {},
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getPlagiarismReport = async (paperId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/paper/plagiarism-report/${paperId}`,
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const assignReviewer = async (paperId, reviewerId) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/assign-reviewer/${paperId}`,
      { reviewerId },
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getReviewerPapers = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}/paper/reviewer-papers`,
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const submitReview = async (paperId, reviewData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/submit-review/${paperId}`,
      reviewData,
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const requestPublication = async (paperId) => {
  try {
    const response = await axios.post(
      `${BASE_URL}${API_ENDPOINTS.paper.requestPublication(paperId)}`,
      {},
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const submitPayment = async (paperId, paymentData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}${API_ENDPOINTS.paper.submitPayment(paperId)}`,
      paymentData,
      {
        ...getAuthConfig(),
        headers: {
          ...getAuthConfig().headers,
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const requestRevision = async (paperId, revisionData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/request-revision/${paperId}`,
      revisionData,
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const editorRecommendation = async (paperId, recommendationData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/editor-recommendation/${paperId}`,
      recommendationData,
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const aeRecommendation = async (paperId, recommendationData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/ae-recommendation/${paperId}`,
      recommendationData,
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
export const adminCreatePaymentSlip = async (paperId, paymentData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/admin-create-slip/${paperId}`,
      paymentData,
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const adminVerifyPayment = async (paperId, verificationData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/admin-verify-payment/${paperId}`,
      verificationData,
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const assignToAssociateEditor = async (paperId, associateEditorId) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/assign-ae/${paperId}`,
      { associateEditorId },
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const assignPaperToEditor = async (paperId, editorId) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/paper/assign-editor/${paperId}`,
      { editorId },
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getPublicPublishedPapers = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}${API_ENDPOINTS.paper.getPublicPapers}`,
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const togglePublicVisibility = async (paperId, isPublic) => {
  try {
    const response = await axios.patch(
      `${BASE_URL}${API_ENDPOINTS.paper.togglePublic(paperId)}`,
      { isPublic },
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
