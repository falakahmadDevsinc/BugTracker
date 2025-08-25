import { BASE_URL } from "../../constants/config";

export const fetchQAProjects = async (token: string) => {
  const res = await fetch(`${BASE_URL}/qa-projects`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch QA projects");
  }
  const data = await res.json();
  return data.projects || [];
};
