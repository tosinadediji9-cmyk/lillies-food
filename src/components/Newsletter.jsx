
import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address");
      return;
    }

    alert("Thank you for subscribing!");

    setEmail("");
  };

  return (
    <section className="w-full bg-[#003B36] px-6 md:px-16 py-20 md:py-28">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

        {/* Left Content */}
        <div className="w-full md:w-1/2">

          <h2 className="text-2xl md:text-3xl font-bold text-[#E9C28E]">
            Get notified when we update!
          </h2>

          <p className="text-gray-300 text-sm leading-6 mt-4 max-w-md">
            Get notified when we add new items to our specials menu,
            update our price list or have promos!
          </p>

        </div>

        {/* Newsletter Form */}
        <div className="w-full md:w-1/2">

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center gap-3 w-full"
          >

            {/* Email Input */}
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full flex-1 bg-[#F5F5F5] text-gray-700 text-sm px-4 py-3 rounded-md outline-none focus:ring-2 focus:ring-[#E9C28E]"
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#E9C28E] text-[#173B35] font-semibold text-sm px-7 py-3 rounded-md hover:bg-[#F4D5A8] transition duration-300 whitespace-nowrap"
            >
              Get notified
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Newsletter;
