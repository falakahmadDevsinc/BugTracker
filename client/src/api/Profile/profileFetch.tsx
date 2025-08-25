import type { ProfileData } from "../../interfaces";

export const fetchProfileApi = async (): Promise<ProfileData> => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("You are not logged in");
  const res = await fetch("http://localhost:5000/user/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || "Failed to fetch profile");
  }

  const data: { success: boolean; data: ProfileData } = await res.json();
  return data.data;
};
