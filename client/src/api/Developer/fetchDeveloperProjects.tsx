import { BASE_URL } from "../../constants/config";

export const fetchDeveloperProjects = async (token: string) => {
  try {
    const res = await fetch(`${BASE_URL}/developer-projects`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch projects");
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};
