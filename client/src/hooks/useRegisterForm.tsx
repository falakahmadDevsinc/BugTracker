import { useState } from "react";
import type { ChangeEvent } from "react";
import type { RegisterErrors, RegisterFormData } from "../interfaces";

export const useRegisterForm = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Developer",
  });

  const [errors, setErrors] = useState<RegisterErrors>({});

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof RegisterErrors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = (): RegisterErrors => {
    const newErrors: RegisterErrors = {};

    // Full Name
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    else if (!/^[A-Za-z\s]+$/.test(formData.fullName))
      newErrors.fullName = "Full name can only contain letters";

    // Email
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";

    // Password
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    else if (!/[A-Z]/.test(formData.password))
      newErrors.password =
        "Password must contain at least one uppercase letter";
    else if (!/[a-z]/.test(formData.password))
      newErrors.password =
        "Password must contain at least one lowercase letter";
    else if (!/[0-9]/.test(formData.password))
      newErrors.password = "Password must contain at least one number";
    else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password))
      newErrors.password =
        "Password must contain at least one special character";

    // Confirm Password
    if (!formData.confirmPassword)
      newErrors.confirmPassword = "Please confirm your password";
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    return newErrors;
  };

  return {
    formData,
    setFormData,
    errors,
    setErrors,
    handleInputChange,
    validateForm,
  };
};
