import { BASE_URL } from "../../constants/config";
// 1. Request OTP for forgot password
export const forgotPassword = async (email: string) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });
    const data = await response.json();
    if (!response.ok) {
      return { success: false, message: data.message };
    }
    return { success: true, message: data.message };
  } catch (err) {
    return {
      success: false,
      message: "Something went wrong, please try again",
    };
  }
};

// 2. Verify OTP
export const verifyResetOtp = async (email: string, otp: string) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/verify-reset-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, otp }),
    });

    if (!response.ok) {
      throw new Error((await response.json()).message || "Request failed");
    }

    return await response.json();
  } catch (error: any) {
    throw error.message || "Something went wrong";
  }
};

// 3. Reset password
export const resetPassword = async (email: string, newPassword: string) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, newPassword }),
    });

    if (!response.ok) {
      throw new Error((await response.json()).message || "Request failed");
    }

    return await response.json();
  } catch (error: any) {
    throw error.message || "Something went wrong";
  }
};
