"use client";

import { useTheme } from "@/context/ThemeContext";
import Link from "next/link";
import InstagramIcon from "./icons/InstagramIcon";
import FacebookIcon from "./icons/FacebookIcon";
import WhatsAppIcon from "./icons/WhatsAppIcon";

const Footer = () => {
  const { client, theme } = useTheme();

  return (
    <footer
      className="pt-8 md:pt-12 lg:pt-16 pb-6 md:pb-8"
      style={{ backgroundColor: `${theme.colors.primary}99` }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Top row - Title and button */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end mb-6 md:mb-8 lg:mb-8">
          {/* Title - Full width on mobile, left on desktop */}
          <h3
            className="text-xl sm:text-2xl lg:text-2xl text-white text-center lg:text-left mb-4 lg:mb-0 w-full lg:w-auto"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {client.footer.title}
          </h3>

          {/* Button - Full width on mobile, right on desktop */}
          <button
            className="bg-white hover:bg-gray-100 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 lg:px-6 lg:py-3 font-medium transition-all duration-300 w-full sm:w-auto text-sm sm:text-base"
            style={{
              color: theme.colors.primary,
              fontFamily: "var(--font-poppins)",
            }}
          >
            Contact us
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/30 w-full mb-8 md:mb-10 lg:mb-12"></div>

        {/* Grid - Responsive columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-8 md:mb-10 lg:mb-12">
          {/* Column 1 - Download packages */}
          <div className="text-center sm:text-left">
            <p
              className="text-white text-base sm:text-lg mb-3 md:mb-4"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              <span className="block">
                {client.footer.downloadText.split("&")[0]}
              </span>
              <span className="block">
                & {client.footer.downloadText.split("&")[1]}
              </span>
            </p>
            <button
              className="bg-white hover:bg-gray-100 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 w-full sm:w-auto text-sm sm:text-base font-medium transition-all duration-300"
              style={{
                color: theme.colors.primary,
                fontFamily: "var(--font-poppins)",
              }}
            >
              Contact us
            </button>
          </div>

          {/* Column 2 - Services */}
          <div className="text-center sm:text-left">
            <h4
              className="text-white text-lg sm:text-xl font-semibold mb-3 md:mb-4"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Services
            </h4>
            <ul className="space-y-1 md:space-y-2">
              {client.footer.services.map((service) => (
                <li key={service}>
                  <Link
                    href={`/${service.toLowerCase().replace(" ", "-")}`}
                    className="text-white/80 hover:text-white transition-colors text-sm sm:text-base"
                    style={{ fontFamily: "var(--font-poppins)" }}
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact info */}
          <div className="text-center sm:text-left">
            <h4
              className="text-white text-lg sm:text-xl font-semibold mb-3 md:mb-4"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Contact Us
            </h4>
            <ul className="space-y-1 md:space-y-2 text-white/80">
              <li
                className="text-sm sm:text-base"
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                {client.business.phone}
              </li>
              <li
                className="text-sm sm:text-base"
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                {client.business.address}
              </li>
              <li
                className="text-sm sm:text-base"
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                {client.business.email}
              </li>
            </ul>
          </div>

          {/* Column 4 - Social */}
          <div className="text-center sm:text-left">
            <h4
              className="text-white text-lg sm:text-xl font-semibold mb-3 md:mb-4"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Follow Us
            </h4>
            <div className="flex justify-center sm:justify-start space-x-3 md:space-x-4">
              {client.social.map((social) => (
                <a
                  key={social.platform}
                  href={`https://${social.platform}.com/${social.handle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  {social.platform === "instagram" && (
                    <InstagramIcon
                      color="white"
                      className="w-4 h-4 md:w-5 md:h-5"
                    />
                  )}
                  {social.platform === "facebook" && (
                    <FacebookIcon
                      color="white"
                      className="w-4 h-4 md:w-5 md:h-5"
                    />
                  )}
                  {social.platform === "whatsapp" && (
                    <WhatsAppIcon
                      color="white"
                      className="w-4 h-4 md:w-5 md:h-5"
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="text-center text-white/60 text-xs sm:text-sm pt-6 md:pt-8 border-t border-white/20"
          style={{ fontFamily: "var(--font-poppins)" }}
        >
          © {new Date().getFullYear()} {client.business.name}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
