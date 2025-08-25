import { BASE_URL, getAuthHeaders } from "../../../../constants/config";
import type {
  CreateProjectPayload,
  ManagerProject,
} from "../../../../interfaces";

export const createProject = async (
  token: string,
  payload: CreateProjectPayload
): Promise<ManagerProject> => {
  const res = await fetch(`${BASE_URL}/projects`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create project");
  return data.project || data;
};
