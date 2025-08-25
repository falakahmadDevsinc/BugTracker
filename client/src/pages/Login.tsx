import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bug } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { Input } from "../components/UI/Input";
import { LoadingButton } from "../components/UI/LoadingButton";
import { useLoginForm } from "../hooks/useLoginForm";
import { loginUser } from "../api/login/loginAuthService";
import { notifySuccess, notifyError } from "../utils/toast";
import {
  forgotPassword,
  resetPassword,
  verifyResetOtp,
} from "../api/login/ResetPassword";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const {
    formData,
    errors,
    handleInputChange,
    validateForm,
    setErrors,
    setFormData,
  } = useLoginForm();

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Forgot password flow state
  const [forgotStep, setForgotStep] = useState<
    "email" | "otp" | "reset" | null
  >(null);
  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Loading states for forgot flow
  const [forgotLoading, setForgotLoading] = useState(false);

  const handleSubmit = async () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const data = await loginUser(formData.email, formData.password);
      login(data.token);
      setFormData({ email: "", password: "" });
      notifySuccess(`Login successful for ${formData.email}!`);
      navigate("/dashboard");
    } catch (error: any) {
      notifyError(error?.message || "Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Forgot password handlers
  const handleForgotPassword = async () => {
    setForgotLoading(true);
    try {
      const result = await forgotPassword(forgotEmail);
      if (result.success) {
        notifySuccess(result.message);
        setForgotStep("otp"); // only move forward if success
      } else {
        notifyError(result.message); // show error, don't move forward
      }
    } catch (error: any) {
      notifyError(error?.message || "Something went wrong");
    } finally {
      setForgotLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setForgotLoading(true);
    try {
      await verifyResetOtp(forgotEmail, otp);
      notifySuccess("OTP verified, please reset your password");
      setForgotStep("reset");
    } catch (error: any) {
      notifyError(error?.message || "Invalid OTP");
    } finally {
      setForgotLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setForgotLoading(true);
    try {
      await resetPassword(forgotEmail, newPassword);
      notifySuccess("Password reset successfully! Please login again.");
      // reset state
      setForgotStep(null);
      setForgotEmail("");
      setOtp("");
      setNewPassword("");
    } catch (error: any) {
      notifyError(error?.message || "Password reset failed");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="lg:min-h-screen bg-base-100 flex justify-center items-center p-4">
      <div className="flex flex-col lg:flex-row max-w-4xl w-full">
        {/* Right Side / Logo */}
        <div className="order-1 lg:order-2 w-full lg:w-1/2 flex flex-col items-center justify-center h-64 lg:h-full lg:py-24 lg:ms-20">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <Bug className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-base-content mb-2">
            BugTracker
          </h1>
          <p className="text-base-content">Sign in to your account</p>
        </div>

        {/* Form */}
        <div className="order-2 lg:order-1 w-full lg:w-1/2 bg-base-200 rounded-lg shadow-lg p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-6"
          >
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              error={errors.email}
              placeholder="Enter your email"
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
              placeholder="Enter your password"
              showPasswordToggle
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center text-base-content">
                <input type="checkbox" className="checkbox checkbox-primary" />
                <span className="ml-2 text-sm">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setForgotStep("email")}
                className="text-sm text-primary hover:text-primary-focus font-medium hover:cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <LoadingButton loading={isSubmitting} onClick={handleSubmit}>
              Sign In
            </LoadingButton>
          </form>

          {/* Forgot password flow */}
          {forgotStep && (
            <div className="mt-6 p-4 bg-base-100 border rounded-lg space-y-4">
              {forgotStep === "email" && (
                <>
                  <Input
                    name=""
                    label="Enter your email"
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                  <LoadingButton
                    loading={forgotLoading}
                    onClick={handleForgotPassword}
                  >
                    Send OTP
                  </LoadingButton>
                </>
              )}

              {forgotStep === "otp" && (
                <>
                  <Input
                    name=""
                    label="Enter OTP"
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter the OTP sent to your email"
                  />
                  <LoadingButton
                    loading={forgotLoading}
                    onClick={handleVerifyOtp}
                  >
                    Verify OTP
                  </LoadingButton>
                </>
              )}

              {forgotStep === "reset" && (
                <>
                  <Input
                    name=""
                    label="New Password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                  />
                  <LoadingButton
                    loading={forgotLoading}
                    onClick={handleResetPassword}
                  >
                    Reset Password
                  </LoadingButton>
                </>
              )}
            </div>
          )}

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-base-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-base-200 text-base-content">
                New to BugTracker?
              </span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/register"
              className="text-primary hover:text-primary-focus font-medium transition-colors hover:cursor-pointer"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
