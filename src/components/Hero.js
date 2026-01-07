"use client";

import { useTheme } from "@/context/ThemeContext";

const Hero = () => {
  const { client } = useTheme();

  return (
    <section
      className="relative h-[90vh] bg-cover bg-center"
      style={{ backgroundImage: `url('${client.hero.image}')` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>
    </section>
  );
};

export default Hero;
