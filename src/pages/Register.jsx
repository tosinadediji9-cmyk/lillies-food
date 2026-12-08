// import React from 'react'

// const Register = () => {
//   return (
//     <div>Register</div>
//   )
// }

// export default Register


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    const existingUser = JSON.parse(
      localStorage.getItem("liliesUser") || "null"
    );

    if (
      existingUser &&
      existingUser.email.toLowerCase() === email.trim().toLowerCase()
    ) {
      setError("An account with this email already exists.");
      return;
    }

    const newUser = {
      firstName: firstName.trim(),
      email: email.trim(),
      password: password
    };

    localStorage.setItem("liliesUser", JSON.stringify(newUser));

    alert("Registration successful! Please log in.");

    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[53%_47%]">

      {/* Left image section */}
      <div
        className="hidden lg:block relative bg-cover bg-center min-h-screen"
        style={{ backgroundImage: "url('/RegisterImage.png')" }}
      >
        <div className="absolute inset-0 bg-orange-200/30"></div>
      </div>

      {/* Right registration section */}
      <div className="flex items-center justify-center bg-white px-6 py-12 sm:px-12">

        <div className="w-full max-w-[490px]">

          <h1 className="text-center text-3xl font-bold text-[#003b36] mb-14">
            Welcome to Lilies!
          </h1>

          <form onSubmit={handleRegister} className="space-y-11">

            {/* First Name */}
            <input
              type="text"
              placeholder="Your First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="w-full h-[73px] border border-orange-100 rounded-md px-6 text-sm text-[#003b36] placeholder:text-[#819b9a] outline-none focus:border-[#003b36] transition"
            />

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
                minLength={6}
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

            {/* Register button */}
            <button
              type="submit"
              className="w-full h-[60px] bg-[#003b36] hover:bg-[#00534b] text-[#f5c99f] font-bold rounded-md transition duration-300"
            >
              SIGN UP
            </button>

          </form>

          {/* Login link */}
          <p className="text-center text-sm text-[#003b36] mt-10">
            Already have an account.{" "}
            <Link
              to="/login"
              className="font-bold hover:underline"
            >
              LOGIN
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Register;