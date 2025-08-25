import { BASE_URL } from "../../constants/config";

export const updateBugStatus = async (
  token: string,
  bugId: string,
  status: string
) => {
  const res = await fetch(`${BASE_URL}/${bugId}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.message || "Failed to update status");

  return data;
};
