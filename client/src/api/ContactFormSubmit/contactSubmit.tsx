import { BASE_URL } from "../../constants/config";

export const submitContact = async (formData: Record<string, any>) => {
  const res = await fetch(`${BASE_URL}/auth/contactSubmit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  return res.json();
};
