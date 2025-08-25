import { BASE_URL } from "../../../../constants/config.ts";

export const deleteProject = async (projectId: string, token: string) => {
  const res = await fetch(`${BASE_URL}/projects/${projectId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to delete project");
  return data;
};
