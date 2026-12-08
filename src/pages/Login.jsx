

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const savedUser = JSON.parse(
      localStorage.getItem("liliesUser") || "null"
    );

    if (!savedUser) {
      setError("No account found. Please register first.");
      return;
    }

    if (
      savedUser.email.toLowerCase() === email.trim().toLowerCase() &&
      savedUser.password === password
    ) {
      localStorage.setItem("isAuthenticated", "true");

      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid email address or password.");
    }
  };

  const handleForgotPassword = () => {
    alert("Please contact support to reset your password.");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[53%_47%]">

      {/* Left image section */}
      <div
        className="hidden lg:block relative bg-cover bg-center min-h-screen"
        style={{ backgroundImage: "url('/LoginImage.png')" }}
      >
        <div className="absolute inset-0 bg-orange-200/30"></div>
      </div>

      {/* Right login section */}
      <div className="flex items-center justify-center bg-white px-6 py-12 sm:px-12">

        <div className="w-full max-w-[490px]">

          <h1 className="text-center text-3xl font-bold text-[#003b36] mb-14">
            Welcome Back!
          </h1>

          <form onSubmit={handleLogin} className="space-y-11">

            {/* Email */}
            <input
              type="email"
              placeholder="Your Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-[73px] border border-orange-100 rounded-md px-6 text-sm text-[#003b36] placeholder:text-[#819b9a] outline-none focus:border-[#003b36] transition"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full h-[73px] border border-orange-100 rounded-md px-6 pr-20 text-sm text-[#003b36] placeholder:text-[#819b9a] outline-none focus:border-[#003b36] transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-sm text-[#003b36]"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            {/* Error message */}
            {error && (
              <p className="text-red-500 text-sm -mt-6">
                {error}
              </p>
            )}

            {/* Login button */}
            <button
              type="submit"
              className="w-full h-[60px] bg-[#003b36] hover:bg-[#00534b] text-[#f5c99f] font-bold rounded-md transition duration-300"
            >
              LOGIN
            </button>

          </form>

          {/* Bottom links */}
          <div className="flex items-center justify-between mt-10 text-sm text-[#003b36]">

            <Link
              to="/register"
              className="hover:underline"
            >
              Create an account
            </Link>

            <button
              onClick={handleForgotPassword}
              className="hover:underline"
            >
              Forgot Password
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
