
import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0B0D17] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold mb-6">
              Company
            </h3>

            <ul className="space-y-3 text-gray-400 text-xs">
              <li>
                <a href="#about" className="hover:text-[#E9C28E] transition">
                  About Us
                </a>
              </li>

              <li>
                <a href="#careers" className="hover:text-[#E9C28E] transition">
                  Careers
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-[#E9C28E] transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold mb-6">
              Support
            </h3>

            <ul className="space-y-3 text-gray-400 text-xs">
              <li>
                <a href="#help" className="hover:text-[#E9C28E] transition">
                  Help Center
                </a>
              </li>

              <li>
                <a href="#safety" className="hover:text-[#E9C28E] transition">
                  Safety Center
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold mb-6">
              Legal
            </h3>

            <ul className="space-y-3 text-gray-400 text-xs">
              <li>
                <a href="#cookies" className="hover:text-[#E9C28E] transition">
                  Cookies Policy
                </a>
              </li>

              <li>
                <a href="#privacy" className="hover:text-[#E9C28E] transition">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#terms" className="hover:text-[#E9C28E] transition">
                  Terms of Service
                </a>
              </li>

              <li>
                <a href="#dispute" className="hover:text-[#E9C28E] transition">
                  Dispute Resolution
                </a>
              </li>
            </ul>
          </div>

          {/* Install App */}
          <div>
            <h3 className="text-sm font-semibold mb-6">
              Install App
            </h3>

            <div className="flex flex-col items-start gap-3">

              {/* Google Play */}
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-black border border-gray-500 rounded-md px-3 py-2 hover:opacity-80 transition"
              >
                <span className="text-xl">▶</span>

                <div>
                  <p className="text-[8px] text-gray-300">
                    GET IT ON
                  </p>
                  <p className="text-xs font-semibold">
                    Google Play
                  </p>
                </div>
              </a>

              {/* App Store */}
              <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-black border border-gray-500 rounded-md px-3 py-2 hover:opacity-80 transition"
              >
                <span className="text-xl"></span>

                <div>
                  <p className="text-[8px] text-gray-300">
                    Download on the
                  </p>
                  <p className="text-xs font-semibold">
                    App Store
                  </p>
                </div>
              </a>

            </div>
          </div>

        </div>

      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 md:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-5">

          {/* Copyright */}
          <p className="text-gray-400 text-xs">
            © 2021 LILIES, All rights reserved
          </p>

          {/* Social Media */}
          <div className="flex items-center gap-5">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-gray-300 hover:text-[#E9C28E] transition"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="text-gray-300 hover:text-[#E9C28E] transition"
            >
              <i className="fa-brands fa-twitter"></i>
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="text-gray-300 hover:text-[#E9C28E] transition"
            >
              <i className="fa-brands fa-youtube"></i>
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
