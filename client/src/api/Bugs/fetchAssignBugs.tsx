import { BASE_URL, getAuthHeaders } from "../../constants/config";
import type { Bug } from "../../interfaces";

// Fetch all bugs assigned to the logged-in user
export const fetchAssignedBugs = async (token: string): Promise<Bug[]> => {
  const res = await fetch(`${BASE_URL}/my-assigned-bugs`, {
    headers: getAuthHeaders(token),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch assigned bugs");
  return data.bugs || [];
};
