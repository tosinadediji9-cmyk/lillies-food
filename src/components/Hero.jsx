

const Hero = () => {
  return (
    <section
      id="home"
      className="w-full bg-[#003B36] px-6 md:px-16 py-16 md:py-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12">

        {/* /* Left Content */ }
        <div className="w-full md:w-1/2 text-center md:text-left">

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight">
            Order food{" "}
            <span className="text-[#E9C28E]">anytime,</span>
            <br />
            anywhere
          </h1>

          <p className="text-gray-300 text-sm md:text-base leading-7 mt-6 max-w-lg mx-auto md:mx-0">
            Browse from our list of specials to place your order
            and have food delivered to you in no time.
            Affordable, tasty and fast!
          </p>

          {/* /* App Download Buttons */ }
          <div className="flex items-center justify-center md:justify-start gap-3 mt-7">

            {/* /* Google Play */ }
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-black border border-gray-500 rounded-md px-3 py-2 hover:opacity-80 transition"
            >
              <span className="text-xl">▶</span>
              <div className="text-left">
                <p className="text-[8px] text-white">
                  GET IT ON
                </p>
                <p className="text-xs text-white font-semibold">
                  Google Play
                </p>
              </div>
            </a>

            {/* Apple Store */}
            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-black border border-gray-500 rounded-md px-3 py-2 hover:opacity-80 transition"
            >
              <span className="text-xl text-white"></span>
              <div className="text-left">
                <p className="text-[8px] text-white">
                  Download on the
                </p>
                <p className="text-xs text-white font-semibold">
                  App Store
                </p>
              </div>
            </a>

          </div>
        </div>

        {/* /* /* Right Food Image */  }
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">

          <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800"
              alt="Delicious Asian noodle meal"
              className="w-full h-full object-cover"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
