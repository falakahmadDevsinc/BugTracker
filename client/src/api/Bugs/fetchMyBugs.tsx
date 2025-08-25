import { BASE_URL } from "../../constants/config";
import type { Bug } from "../../interfaces";

export const fetchMyBugs = async (token: string): Promise<Bug[]> => {
  try {
    const response = await fetch(`${BASE_URL}/my-bugs`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch bugs");
    }
    return data.bugs;
  } catch (error: any) {
    console.error("Error fetching my bugs:", error.message);
    throw error;
  }
};
