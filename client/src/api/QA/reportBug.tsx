import { BASE_URL } from "../../constants/config";

export const reportBug = async (
  token: string,
  projectId: string,
  bugData: {
    title: string;
    description?: string;
    type: "feature" | "bug";
    priority: "low" | "medium" | "high";
    deadline?: string;
    screenshot?: File | null;
  }
) => {
  const formData = new FormData();
  formData.append("title", bugData.title);
  formData.append("type", bugData.type);
  formData.append("priority", bugData.priority);
  if (bugData.description) formData.append("description", bugData.description);
  if (bugData.deadline) formData.append("deadline", bugData.deadline);
  if (bugData.screenshot) formData.append("screenshot", bugData.screenshot);

  const res = await fetch(`${BASE_URL}/projects/${projectId}/bugs`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Failed to report bug: ${res.statusText}`);
  }

  return await res.json();
};
