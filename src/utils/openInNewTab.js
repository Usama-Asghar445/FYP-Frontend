import { SERVER_URL } from "../services/config";
const BACKEND_URL = SERVER_URL;

export const openInNewTab = (url, fileName) => {
  if (!url) {
    console.error("URL is undefined");
    return;
  }

  // Construct full local URL if it's a relative path
  let finalUrl = url;
  if (!url.startsWith('http')) {
    const formattedPath = url.startsWith('/') ? url : `/${url}`;
    finalUrl = `${BACKEND_URL}${formattedPath}`;
  }

  const win = window.open(finalUrl, '_blank', 'noopener,noreferrer');
  if (win) {
    win.focus();
  } else {
    alert("Please allow popups to view the document.");
  }
};

export const downloadFile = async (url, fileName) => {
  if (!url) {
    console.error("URL is undefined");
    return;
  }

  try {
    let finalUrl = url;
    if (!url.startsWith('http')) {
      const formattedPath = url.startsWith('/') ? url : `/${url}`;
      finalUrl = `${BACKEND_URL}${formattedPath}`;
    }

    const link = document.createElement('a');
    link.href = finalUrl;
    link.setAttribute('download', fileName || 'document.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

  } catch (error) {
    console.error("Download failed:", error);
    let finalUrl = url;
    if (!url.startsWith('http')) {
      const formattedPath = url.startsWith('/') ? url : `/${url}`;
      finalUrl = `${BACKEND_URL}${formattedPath}`;
    }
    window.open(finalUrl, '_blank');
  }
};
