import { BASE_URL, getAuthHeaders } from "../../../../constants/config";
import type { Member } from "../../../../interfaces";

export const fetchAvailableMembers = async (
  token: string
): Promise<Member[]> => {
  const res = await fetch(`${BASE_URL}/projects/available-members`, {
    headers: getAuthHeaders(token),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch members");
  return data.members || [];
};
