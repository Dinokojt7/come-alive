"use client";

import { useTheme } from "@/context/ThemeContext";

const ServicesSection = () => {
  const { theme } = useTheme();
  const services = [
    { id: 1, image: "/gallery/gallery1.jpg", title: "Venue Booking" },
    { id: 2, image: "/gallery/gallery2.jpg", title: "Catering Services" },
    { id: 3, image: "/gallery/gallery3.jpg", title: "Event Planning" },
    { id: 4, image: "/gallery/gallery1.jpg", title: "Decoration" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative h-[60vh] bg-cover bg-center rounded-lg overflow-hidden group cursor-pointer"
              style={{ backgroundImage: `url('${service.image}')` }}
            >
              {/* Button overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <button
                  className="w-full btn-primary opacity-90 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: theme.colors.primary }}
                >
                  <span className="block">Learn</span>
                  <span className="block">More</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
