import { BASE_URL, getAuthHeaders } from "../../../../constants/config";
import type { Project } from "../../../../interfaces";

export const fetchProjects = async (token: string): Promise<Project[]> => {
  const res = await fetch(`${BASE_URL}/projects`, {
    headers: getAuthHeaders(token),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch projects");
  return data.projects || [];
};
