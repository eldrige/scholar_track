import React, { useState } from "react";
import InputFields from "../../components/ui/InputFields";
import logo from "../../assets/scolarTrack_logo.png";
import { User, Lock, LogIn, Eye, EyeOff, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Radio from "../../components/ui/Radio";
import { useAuth } from "../../hooks/useAuth";

function LoginForm({ setIsLogin, rememberMe, setRememberMe }) {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password");
      return;
    }

    setIsLoading(true);

    try {
      const user = await login(username, password, rememberMe === "yes");

      // Navigate based on role
      if (user.role === "ADMIN") {
        navigate("/dashboard");
      } else if (user.role === "TEACHER") {
        navigate("/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Login failed. Please check your credentials.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-end py-24 px-10 bg-gray-100/90 backdrop-blur-sm w-full sm:w-1/2 ml-auto space-y-4">
      <img src={logo} alt="logo" className="w-1/2 h-1/2" />
      <div>
        <h1 className="text-xl font-bold">
          Welcome back! Please enter your details.
        </h1>
        <p className="text-sm text-gray-500">
          We are thrilled to have you back!
        </p>
      </div>

      <div className="grid grid-cols-2 border border-gray-300 rounded-full cursor-pointer">
        <button
          type="button"
          onClick={() => setIsLogin(true)}
          className="bg-cyan-900 text-white p-2 rounded-full w-full text-center transition-all"
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => setIsLogin(false)}
          className="text-gray-700 p-2 rounded-full w-full text-center transition-all hover:bg-gray-200"
        >
          Sign up
        </button>
      </div>

      <br />

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm">
          {error}
        </div>
      )}

      <form className="flex flex-col gap-2" onSubmit={handleLogin}>
        <InputFields
          className="rounded-full"
          icon={<User size={18} />}
          label="Username"
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={isLoading}
        />

        <InputFields
          label="Password"
          icon={<Lock size={18} />}
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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

        <div className="flex justify-between">
          <Radio
            label="Remember Me"
            name="remember"
            value="yes"
            checked={rememberMe === "yes"}
            onChange={() => setRememberMe(rememberMe === "yes" ? "no" : "yes")}
          />
          <Link
            to="/resetPassword"
            className="text-sm text-gray-400 hover:text-gray-800"
          >
            Forgot password?
          </Link>
        </div>
        <br />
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
          {isLoading ? "Signing in..." : "Login"}
        </Button>
      </form>
      <p className="text-sm text-gray-500">
        Don't have an account?{" "}
        <button
          onClick={() => setIsLogin(false)}
          className="text-cyan-900 font-semibold hover:underline"
        >
          Sign up
        </button>
      </p>
      <hr className="border-gray-300" />
      <p className="text-sm text-gray-500">Or continue with</p>
      <Button
        variant="secondary"
        type="button"
        className="bg-white w-full text-gray-700 p-2 rounded-full"
      >
        Google
      </Button>
    </div>
  );
}

export default LoginForm;
