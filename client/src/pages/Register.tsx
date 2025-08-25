import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bug } from "lucide-react";
import { Input } from "../components/UI/Input.tsx";
import { LoadingButton } from "../components/UI/LoadingButton.tsx";
import { useRegisterForm } from "../hooks/useRegisterForm.tsx";
import { sendOTP, verifyOTP } from "../api/Register/RegisterAuthService.tsx";
import { notifySuccess, notifyError } from "../utils/toast.tsx";

export default function Register() {
  const {
    formData,
    setFormData,
    handleInputChange,
    errors,
    validateForm,
    setErrors,
  } = useRegisterForm();

  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleInputChange(e);

    if (otpSent) {
      // reset OTP flow if email is edited
      setOtpSent(false);
      setOtp("");
    }
  };

  const initialFormState = {
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Developer",
  };

  const handleSubmit = async () => {
    // ✅ If we’re in the OTP step, validate OTP first
    if (otpSent) {
      if (!otp.trim()) {
        notifyError("OTP is required");
        return;
      }
      if (!/^\d{5,6}$/.test(otp)) {
        notifyError("OTP must be a 5-6 digit number");
        return;
      }
    } else {
      // validate form only for first step (signup)
      const newErrors = validateForm();
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }

    setIsLoading(true);
    try {
      if (!otpSent) {
        // 1️⃣ First Step: Send OTP
        await sendOTP(
          formData.fullName,
          formData.email,
          formData.password,
          formData.role
        );
        notifySuccess("OTP sent to your email!");
        setOtpSent(true);
      } else {
        // 2️⃣ Second Step: Verify OTP
        const response = await verifyOTP(formData.email, otp);
        notifySuccess(response.message || "Registration successful!");
        navigate("/login");

        // Reset form after successful registration
        setFormData(initialFormState);
        setErrors({});
        setOtp("");
        setOtpSent(false);
      }
    } catch (err: any) {
      notifyError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-100 flex justify-center items-center p-4">
      <div className="flex flex-col lg:flex-row max-w-4xl w-full">
        {/* Left Side */}
        <div className="order-1 w-full lg:w-1/2 flex flex-col items-center justify-center h-64 lg:h-full lg:py-36 lg:me-22">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <Bug className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-base-content mb-2">
            BugTracker
          </h1>
          <p className="text-base-content">Create your account</p>
        </div>

        {/* Right Side */}
        <div className="order-2 w-full lg:w-1/2 bg-base-200 rounded-lg shadow-lg p-8 space-y-6">
          <Input
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            error={errors.fullName}
            placeholder="Full name"
          />

          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleEmailChange} // 👈 use new handler
            error={errors.email}
            placeholder="Enter your email"
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            error={errors.password}
            placeholder="Enter your password"
            showPasswordToggle
          />

          <Input
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            error={errors.confirmPassword}
            placeholder="Confirm your password"
            showPasswordToggle
          />

          {/* Role Selection */}
          <div>
            <label
              htmlFor="role"
              className="block text-sm font-medium text-base-content mb-2"
            >
              Role
            </label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors border-base-300"
            >
              <option value="Manager">Manager</option>
              <option value="Developer">Developer</option>
              <option value="QualityAssurance">Quality Assurance</option>
            </select>
          </div>

          {/* Terms */}
          <div className="flex items-start">
            <input
              type="checkbox"
              id="terms"
              required
              className="checkbox checkbox-primary mt-1"
            />
            <label htmlFor="terms" className="ml-2 text-sm text-base-content">
              I agree to the{" "}
              <button
                type="button"
                className="text-primary hover:text-primary-focus font-medium hover:cursor-pointer"
              >
                Terms of Service
              </button>{" "}
              and{" "}
              <button
                type="button"
                className="text-primary hover:text-primary-focus font-medium hover:cursor-pointer"
              >
                Privacy Policy
              </button>
            </label>
          </div>
          {otpSent && (
            <Input
              label="Enter OTP"
              name="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter the code sent to your email"
            />
          )}

          {/* Submit Button */}
          <LoadingButton loading={isLoading} onClick={handleSubmit}>
            {otpSent ? "Verify OTP" : "Create Account"}
          </LoadingButton>

          {/* Divider & Sign-in */}
          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-base-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-base-200 text-base-content">
                Already have an account?
              </span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-primary hover:text-primary-focus font-medium transition-colors hover:cursor-pointer"
            >
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
