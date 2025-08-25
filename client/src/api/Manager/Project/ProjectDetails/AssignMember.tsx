import { BASE_URL } from "../../../../constants/config";

export const assignMember = async (
  projectId: string,
  memberId: string,
  token: string
) => {
  const res = await fetch(`${BASE_URL}/projects/${projectId}/add-member`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ memberId }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to assign member");
  return data.project;
};
