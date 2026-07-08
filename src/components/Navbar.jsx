import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Cakes", href: "#cakes" },
  { label: "Custom Cakes", href: "#custom" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 bg-white ${scrolled
        ? "shadow-[0_2px_20px_-4px_rgba(232,78,122,0.15)] border-b border-borderPink/40"
        : "border-b border-borderPink/20"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#home">
          <img
            src="/newlogo.png"
            alt="Sanju's Cake Studio logo"
            className="h-16 md:h-20 w-auto"
          />
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-body text-sm font-medium transition-colors duration-200 relative group ${link.label === "Home"
                ? "text-primary"
                : "text-textDark hover:text-primary"
                }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-primary transition-all duration-300 ${link.label === "Home"
                  ? "w-full"
                  : "w-0 group-hover:w-full"
                  }`}
              />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-2 bg-primary text-white font-body text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-hoverPink hover:scale-105 transition-all duration-200 shadow-[0_4px_20px_-4px_rgba(232,78,122,0.4)]"
        >
          <FaWhatsapp className="text-base" />
          Order on WhatsApp
        </a>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-textDark p-2.5 rounded-full hover:bg-secondary/30 hover:text-primary transition-all duration-300 active:scale-90 flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-2xl"
          >
            {isOpen ? (
              <HiX />
            ) : (
              <HiOutlineMenuAlt3 />
            )}
          </motion.div>
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden fixed top-[64px] left-0 w-full h-[calc(100vh-64px)] bg-white border-t border-borderPink z-50 overflow-y-auto flex flex-col justify-start pt-10"
          >
            <div className="flex flex-col items-center gap-5 py-8 px-6">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.2 }}
                  className={`font-body text-base font-semibold tracking-wide transition-colors duration-200 ${link.label === "Home"
                    ? "text-primary"
                    : "text-textDark hover:text-primary"
                    }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: navLinks.length * 0.04, duration: 0.2 }}
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 bg-primary text-white font-body text-sm font-semibold px-8 py-3 rounded-full hover:bg-hoverPink hover:scale-105 active:scale-95 transition-all duration-200 shadow-md"
              >
                <FaWhatsapp className="text-base" />
                Order on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
