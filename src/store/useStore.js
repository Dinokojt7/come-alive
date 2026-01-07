import { create } from "zustand";

const useStore = create((set) => ({
  // Navigation state
  leftMenuOpen: false,
  rightMenuOpen: false,

  // Toggle left menu
  toggleLeftMenu: () =>
    set((state) => ({
      leftMenuOpen: !state.leftMenuOpen,
      rightMenuOpen: false,
    })),

  // Toggle right menu
  toggleRightMenu: () =>
    set((state) => ({
      rightMenuOpen: !state.rightMenuOpen,
      leftMenuOpen: false,
    })),

  // Close all menus
  closeAllMenus: () => set({ leftMenuOpen: false, rightMenuOpen: false }),

  // Active section
  activeSection: "home",
  setActiveSection: (section) => set({ activeSection: section }),
}));

export default useStore;
