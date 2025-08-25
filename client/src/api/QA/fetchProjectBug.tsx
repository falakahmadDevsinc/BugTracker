// import { BASE_URL } from "../../constants/config";

import { BASE_URL } from "../../constants/config";

// export async function fetchProjectBug(token: string, projectId: string) {
//   const res = await fetch(`${BASE_URL}/projects/${projectId}/bugs`, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });
//   if (!res.ok) {
//     throw new Error("Failed to fetch bugs");
//   }
//   return res.json();
// }

export async function fetchProjectBug(token: string, projectId: string) {
  const res = await fetch(`${BASE_URL}/projects/${projectId}/bugs`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch bugs");
  }

  const data = await res.json();
  return data.bugs || []; // Make sure this returns the bugs array
}
