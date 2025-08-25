import { BASE_URL } from "../../constants/config";
import type { User } from "../../interfaces";

export const fetchProjectUsers = async (
  token: string,
  projectId: string,
  userRole: "Developer" | "QualityAssurance" | "Manager"
): Promise<User[]> => {
  try {
    const res = await fetch(`${BASE_URL}/projects/${projectId}/users`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Failed to fetch project users");
    }

    const data = await res.json();
    let users: User[] = data.users;

    // Filter users based on current user role
    switch (userRole) {
      case "Developer":
        users = users.filter((u) => u.role === "Developer");
        break;
      case "QualityAssurance":
        users = users.filter(
          (u) => u.role === "Developer" || u.role === "QualityAssurance"
        );
        break;
      case "Manager":
        // Managers see all members, no filter needed
        break;
      default:
        users = [];
    }

    return users;
  } catch (err: any) {
    console.error("Error fetching project users:", err.message);
    throw err;
  }
};
