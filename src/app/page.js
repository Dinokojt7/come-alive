"use client";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import GallerySection from "@/components/GallerySection";
import PackagesSection from "@/components/PackagesSection";
import ServicesSection from "@/components/ServicesSection";
import Specializations from "@/components/Specializations";
import MainGallery from "@/components/MainGallery";
import Footer from "@/components/Footer";
import { useTheme } from "@/context/ThemeContext";

export default function Home() {
  const { client } = useTheme();
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <GallerySection />
      <PackagesSection />
      <ServicesSection />
      <Specializations />
      <MainGallery />

      {/* Bottom CTA section */}
      <section
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/gallery/gallery3.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center px-4">
          <h3 className="text-2xl md:text-3xl text-white font-medium mb-4">
            Ready to Experience Excellence?
          </h3>
          <p
            className="text-xl md:text-2xl text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {client.business.name}
          </p>
          <button className="btn-primary">Book a Viewing</button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
