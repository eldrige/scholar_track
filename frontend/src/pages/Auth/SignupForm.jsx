import React, { useState } from "react";
import InputFields from "../../components/ui/InputFields";
import logo from "../../assets/scolarTrack_logo.png";
import {
  User,
  Lock,
  LogIn,
  Mail,
  Phone,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle,
} from "lucide-react";
import Button from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";

function SignupForm({ setIsLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const { register } = useAuth();

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    setError("");
  };

  const validateForm = () => {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError("Please enter your full name");
      return false;
    }
    if (!formData.email.trim()) {
      setError("Please enter your email address");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (!formData.username.trim()) {
      setError("Please enter a username");
      return false;
    }
    if (formData.username.length < 3) {
      setError("Username must be at least 3 characters");
      return false;
    }
    if (!formData.password) {
      setError("Please enter a password");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        username: formData.username,
        phone: formData.phone,
        password: formData.password,
      });

      setSuccess("Account created successfully! You can now sign in.");

      // Switch to login after 2 seconds
      setTimeout(() => {
        setIsLogin(true);
      }, 2000);
    } catch (err) {
      const message =
        err.response?.data?.message || "Registration failed. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col py-12 px-10 bg-gray-100/90 backdrop-blur-sm w-full sm:w-1/2 ml-auto space-y-4 overflow-y-auto max-h-[90vh] h-full">
      <img src={logo} alt="logo" className="w-1/2 h-1/2" />
      <div>
        <h1 className="text-xl font-bold">Create your account</h1>
        <p className="text-sm text-gray-500">
          Join ScholarTrack to get started.
        </p>
      </div>

      <div className="grid grid-cols-2 border border-gray-300 rounded-full cursor-pointer">
        <button
          type="button"
          onClick={() => setIsLogin(true)}
          className="text-gray-700 p-2 rounded-full w-full text-center transition-all hover:bg-gray-200"
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => setIsLogin(false)}
          className="bg-cyan-900 text-white p-2 rounded-full w-full text-center transition-all"
        >
          Sign up
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <CheckCircle size={18} />
          {success}
        </div>
      )}

      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <InputFields
            icon={<User size={18} />}
            placeholder="First name"
            value={formData.firstName}
            onChange={handleChange("firstName")}
            disabled={isLoading}
          />
          <InputFields
            icon={<User size={18} />}
            placeholder="Last name"
            value={formData.lastName}
            onChange={handleChange("lastName")}
            disabled={isLoading}
          />
        </div>
        <InputFields
          icon={<Mail size={18} />}
          type="email"
          placeholder="Email address"
          value={formData.email}
          onChange={handleChange("email")}
          disabled={isLoading}
        />
        <InputFields
          icon={<User size={18} />}
          placeholder="Username"
          value={formData.username}
          onChange={handleChange("username")}
          disabled={isLoading}
        />
        <InputFields
          icon={<Phone size={18} />}
          placeholder="Phone number (optional)"
          value={formData.phone}
          onChange={handleChange("phone")}
          disabled={isLoading}
        />
        <InputFields
          icon={<Lock size={18} />}
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={formData.password}
          onChange={handleChange("password")}
          disabled={isLoading}
          rightIcon={
            <button
              type="button"
              onClick={handleShowPassword}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />
        <InputFields
          icon={<Lock size={18} />}
          type={showPassword ? "text" : "password"}
          placeholder="Confirm password"
          value={formData.confirmPassword}
          onChange={handleChange("confirmPassword")}
          disabled={isLoading}
          rightIcon={
            <button
              type="button"
              onClick={handleShowPassword}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />

        <Button
          variant="primary"
          icon={
            isLoading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <LogIn size={18} />
            )
          }
          type="submit"
          className="bg-cyan-900 w-full text-white p-2 rounded-full"
          disabled={isLoading}
        >
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="text-sm text-gray-500 text-center mt-2">
        Already have an account?{" "}
        <button
          onClick={() => setIsLogin(true)}
          className="text-cyan-900 font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
    </div>
  );
}

export default SignupForm;
