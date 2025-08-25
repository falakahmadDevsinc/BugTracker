export const BASE_URL = import.meta.env.VITE_BASE_URL;
export const IMAGE_UPLOAD_URL = import.meta.env.VITE_IMAGE_UPLOAD_URL;
export const getAuthHeaders = (token?: string) => ({
  Authorization: token ? `Bearer ${token}` : "",
  "Content-Type": "application/json",
});
