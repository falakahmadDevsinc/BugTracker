import { BASE_URL } from "../../../../constants/config";

export const updateProject = async (
  projectId: string,
  token: string,
  payload: {
    name: string;
    description: string;
    status?: "active" | "on-hold" | "completed";
    startDate?: string;
    expectedEndDate?: string;
  }
) => {
  const res = await fetch(`${BASE_URL}/projects/${projectId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update project");
  return data.project;
};
