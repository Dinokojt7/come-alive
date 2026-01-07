"use client";

import { useTheme } from "@/context/ThemeContext";
import galleryData from "@/data/galleryData.json";

const MainGallery = () => {
  const { theme } = useTheme();

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {galleryData.map((item) => (
            <div
              key={item.id}
              className="relative rounded-lg overflow-hidden h-[350px]"
            >
              {/* Full background image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${item.image}')` }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Content stack */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                {/* Icon */}
                <div className="mb-4">
                  <img
                    src="/icons/heart.png"
                    alt="Heart icon"
                    className="w-8 h-8 object-contain"
                  />
                </div>

                {/* Title */}
                <h4 className="text-xl font-semibold text-white mb-8 font-poppins">
                  {item.title}
                </h4>

                {/* Button */}
                <button
                  className="bg-white text-primary rounded-full px-6 py-3 font-medium transition-all duration-300 hover:bg-gray-100 font-poppins"
                  style={{ color: theme.colors.primary }}
                >
                  {item.button}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainGallery;
