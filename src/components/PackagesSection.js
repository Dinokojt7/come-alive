"use client";

import { useTheme } from "@/context/ThemeContext";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

const PackagesSection = () => {
  const { client, theme } = useTheme();

  return (
    <section className={`py-12 bg-white ${poppins.className}`}>
      <div className="container mx-auto px-4">
        <h3
          className="text-3xl text-center mb-8 font-medium"
          style={{ color: theme.colors.primary }}
        >
          {client.business.middleSectionHeader}
        </h3>

        {/* Small icon in middle */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16">
            <img
              src="/media/rose.png"
              alt="Wedding rings"
              className="w-12 h-12 object-contain"
            />
          </div>
        </div>
      </div>

      {/* Full width middle hero - Reduced height */}
      <div
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/gallery/gallery2.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4">
          <h4 className="text-2xl md:text-3xl text-white font-medium mb-4">
            {client.packages.title}
          </h4>
          {/* Removed subtitle */}
          <button
            className="rounded-full px-6 py-3 font-medium transition-all duration-300"
            style={{
              backgroundColor: theme.colors.primary,
              color: "white",
            }}
          >
            Contact us
          </button>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
