import { BASE_URL } from "../../constants/config";

// 1. Send OTP
export const sendOTP = async (
  fullName: string,
  email: string,
  password: string,
  role: string
) => {
  const response = await fetch(`${BASE_URL}/auth/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName, email, password, role }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to send OTP");
  }
  return data; // { success: true, message: "...", ... }
};

// 2. Verify OTP
export const verifyOTP = async (email: string, otp: string) => {
  const response = await fetch(`${BASE_URL}/auth/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to verify OTP");
  }
  return data; // { success: true, message: "Registration successful", user: {...} }
};
