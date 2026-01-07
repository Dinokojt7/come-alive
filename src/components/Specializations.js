"use client";

import { useTheme } from "@/context/ThemeContext";
import specializations from "@/data/specializations.json";

const Specializations = () => {
  const { theme } = useTheme();

  return (
    <section
      className="py-16"
      style={{ backgroundColor: theme.colors.secondary }}
    >
      <div className="container mx-auto px-4">
        {/* Rose icon */}
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12">
            <img
              src="/media/rose.png"
              alt="Rose"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <h3
          className="text-3xl font-bold md:text-4xl text-center mb-12"
          style={{
            fontFamily: "var(--font-heading)",
            color: theme.colors.primary,
          }}
        >
          <span className="block">A Glimpse Inside</span>
          <span className="block">Our Packages</span>
        </h3>

        {/* 2x4 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {specializations.map((item) => (
            <div
              key={item.id}
              className="text-center p-6 rounded-lg hover:bg-white/50 transition-colors duration-300 cursor-pointer"
            >
              {/* Icon colored with #F89880 using CSS mask */}
              <div className="w-10 h-10 mx-auto mb-4">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundColor: theme.colors.primary,
                    maskImage: `url(${item.icon})`,
                    maskSize: "contain",
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    WebkitMaskImage: `url(${item.icon})`,
                    WebkitMaskSize: "contain",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                  }}
                />
              </div>

              <h4
                className="text-lg font-semibold mb-2"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: theme.colors.primary,
                }}
              >
                {item.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specializations;
