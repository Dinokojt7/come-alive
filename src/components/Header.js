"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import useStore from "@/store/useStore";
import { Menu, X } from "lucide-react";
import InstagramIcon from "./icons/InstagramIcon";
import FacebookIcon from "./icons/FacebookIcon";
import WhatsAppIcon from "./icons/WhatsAppIcon";

const Header = () => {
  const { client, theme } = useTheme();
  const {
    leftMenuOpen,
    rightMenuOpen,
    toggleLeftMenu,
    toggleRightMenu,
    closeAllMenus,
  } = useStore();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm h-28">
      <div className="container mx-auto px-4 h-full">
        {/* Mobile layout */}
        <div className="lg:hidden flex items-center justify-between h-full">
          {/* Left menu button */}
          <button
            onClick={toggleLeftMenu}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
          >
            {leftMenuOpen ? (
              <X className="w-6 h-6" style={{ color: theme.colors.primary }} />
            ) : (
              <Menu
                className="w-6 h-6"
                style={{ color: theme.colors.primary }}
              />
            )}
          </button>

          {/* Center logo */}
          <div
            className="text-xl font-bold"
            style={{
              fontFamily: "var(--font-heading)",
              color: theme.colors.primary,
            }}
          >
            {client.business.logo &&
            client.business.logo !== "/media/logo.svg" ? (
              <img
                src={client.business.logo}
                alt={client.business.name}
                className="h-24 w-auto"
              />
            ) : (
              client.business.name
            )}
          </div>

          {/* Right menu button */}
          <button
            onClick={toggleRightMenu}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
          >
            {leftMenuOpen || rightMenuOpen ? (
              <X className="w-6 h-6" style={{ color: theme.colors.primary }} />
            ) : (
              <Menu
                className="w-6 h-6"
                style={{ color: theme.colors.primary }}
              />
            )}
          </button>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:flex items-center justify-between mx-4 h-full">
          {/* Item 1: Social Balls - Hidden on mobile */}
          <div className="flex-1 flex justify-start">
            <div className="relative h-10 w-20">
              {/* Social balls in reverse triangle */}
              <div className="absolute flex flex-col items-center">
                {/* Top two balls with gap */}
                <div className="flex gap-1">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: theme.colors.primary }}
                  >
                    <InstagramIcon color="white" className="w-3.5 h-3.5" />
                  </div>
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: theme.colors.primary }}
                  >
                    <FacebookIcon color="white" className="w-3.5 h-3.5" />
                  </div>
                </div>
                {/* Bottom ball - centered */}
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: theme.colors.primary }}
                >
                  <img
                    src="icons/whatsapp.png"
                    alt="whatsapp"
                    className="w-3.5 h-3.5 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Item 2: Left Hamburger Menu */}
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <button
                onClick={toggleLeftMenu}
                className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
              >
                {leftMenuOpen ? (
                  <X
                    className="w-6 h-6"
                    style={{ color: theme.colors.primary }}
                  />
                ) : (
                  <Menu
                    className="w-6 h-6"
                    style={{ color: theme.colors.primary }}
                  />
                )}
              </button>

              {/* Left dropdown */}
              {leftMenuOpen && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  {client.navigation.left.map((item) => (
                    <Link
                      key={item}
                      href={`/${item.toLowerCase().replace(" ", "-")}`}
                      onClick={closeAllMenus}
                      className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Item 3: Center Logo */}
          <div className="flex-1 flex justify-center">
            {client.business.logo &&
            client.business.logo !== "/media/logo.svg" ? (
              <img
                src={client.business.logo}
                alt={client.business.name}
                className="h-48 w-auto"
                style={{ maxHeight: "110px" }}
              />
            ) : (
              <div
                className="text-2xl font-bold"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: theme.colors.primary,
                }}
              >
                {client.business.name}
              </div>
            )}
          </div>

          {/* Item 4: Right Hamburger Menu */}
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <button
                onClick={toggleRightMenu}
                className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
              >
                {rightMenuOpen ? (
                  <X
                    className="w-6 h-6"
                    style={{ color: theme.colors.primary }}
                  />
                ) : (
                  <Menu
                    className="w-6 h-6"
                    style={{ color: theme.colors.primary }}
                  />
                )}
              </button>

              {/* Right dropdown */}
              {rightMenuOpen && (
                <div className="absolute top-full right-1/2 transform translate-x-1/2 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  {client.navigation.right.map((item) => (
                    <Link
                      key={item}
                      href={`/${item.toLowerCase().replace(" ", "-")}`}
                      onClick={closeAllMenus}
                      className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Item 5: View Packages Button */}
          <div className="flex-1 flex justify-end">
            <button
              className="btn-primary flex items-center justify-center"
              style={{ backgroundColor: theme.colors.primary }}
            >
              <div className="flex flex-col items-center px-2 ">
                <span className="text-sm font-medium leading-tight">View</span>
                <span className="text-sm font-medium leading-tight">
                  Packages
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu (combined) */}
      {(leftMenuOpen || rightMenuOpen) && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
          <div className="container mx-auto px-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Left navigation items */}
              <div>
                <h4 className="font-semibold text-gray-500 mb-2">Menu</h4>
                {client.navigation.left.map((item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase().replace(" ", "-")}`}
                    onClick={closeAllMenus}
                    className="block py-2 text-gray-700 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </div>
              {/* Right navigation items */}
              <div>
                <h4 className="font-semibold text-gray-500 mb-2">More</h4>
                {client.navigation.right.map((item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase().replace(" ", "-")}`}
                    onClick={closeAllMenus}
                    className="block py-2 text-gray-700 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
            {/* Mobile Packages button */}
            <div className="mt-6">
              <button
                className="btn-primary w-full"
                style={{ backgroundColor: theme.colors.primary }}
                onClick={closeAllMenus}
              >
                View Packages
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
