import { BASE_URL } from "../../../../constants/config";

export const unassignMember = async (
  projectId: string,
  memberId: string,
  token: string
) => {
  const res = await fetch(`${BASE_URL}/projects/${projectId}/remove-member`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ memberId }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to unassign member");
  return data;
};
