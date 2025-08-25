import { BASE_URL } from "../../constants/config";
import type { AssignBugPayload, AssignBugResponse } from "../../interfaces";

export const assignBug = async (
  token: string,
  payload: AssignBugPayload
): Promise<AssignBugResponse> => {
  const response = await fetch(`${BASE_URL}/bugs/assign`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to assign bug");
  }

  return response.json();
};
