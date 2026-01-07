"use client";

import { useTheme } from "@/context/ThemeContext";

const GallerySection = () => {
  const { client, theme } = useTheme();

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2
          className="text-xl md:text-2xl font-semibold text-center mb-12"
          style={{
            color: theme.colors.primary,
            fontFamily: "var(--font-heading)",
          }}
        >
          A wedding venue as extraordinary as your story, right here in{" "}
          {client.business.area}.
        </h2>

        {/* Three column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Left item - shorter */}
          <div
            className="lg:col-span-1 h-[50vh] lg:h-[60vh] bg-cover bg-center rounded-lg"
            style={{ backgroundImage: "url('/gallery/gallery1.jpg')" }}
          />

          {/* Middle item - taller */}
          <div
            className="lg:col-span-1 h-[60vh] lg:h-[70vh] bg-cover bg-center rounded-lg"
            style={{ backgroundImage: "url('/gallery/gallery2.jpg')" }}
          />

          {/* Right item - shorter */}
          <div
            className="lg:col-span-1 h-[50vh] lg:h-[60vh] bg-cover bg-center rounded-lg"
            style={{ backgroundImage: "url('/gallery/gallery3.jpg')" }}
          />
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
