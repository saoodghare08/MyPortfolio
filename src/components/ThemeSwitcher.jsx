import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { FaPalette } from "react-icons/fa";

/* eslint-disable react/prop-types */
export default function ThemeSwitcher({ variant = "fab" }) {
  const { currentTheme, setCurrentTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef(null);

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("pointerdown", handleClickOutside);
    }
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, [isOpen]);

  const isNavbar = variant === "navbar";

  return (
    <div
      ref={panelRef}
      className={
        isNavbar
          ? "relative md:hidden"
          : "fixed bottom-6 right-6 z-[9900] hidden md:block"
      }
    >
      {/* Theme Picker Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: isNavbar ? -12 : 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isNavbar ? -12 : 20, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={`absolute ${
              isNavbar ? "top-full mt-2 right-0" : "bottom-16 right-0"
            } bg-surface/95 backdrop-blur-xl border border-text/15 rounded-2xl p-3 shadow-2xl w-48 z-[9930]`}
          >
            <p className="text-xs font-bold text-muted uppercase tracking-wider mb-2 px-1">
              Theme
            </p>
            <div className="flex flex-col gap-1 max-h-[55vh] overflow-y-auto">
              {Object.entries(themes).map(([key, theme]) => {
                const isActive = currentTheme === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setCurrentTheme(key);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-primary/15 text-primary font-bold"
                        : "text-text hover:bg-text/5"
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-text/25 flex-shrink-0"
                      style={{
                        background: `rgb(${theme.colors.primary})`,
                      }}
                    />
                    {theme.name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className={
          isNavbar
            ? "w-11 h-11 bg-transparent border-0 text-text flex items-center justify-center hover:text-primary transition-colors"
            : "w-12 h-12 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:shadow-xl hover:shadow-primary/40 transition-shadow"
        }
        aria-label="Change theme"
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <FaPalette className={isNavbar ? "text-base" : "text-lg"} />
        </motion.div>
      </motion.button>
    </div>
  );
}
