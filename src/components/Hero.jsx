import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { GiCakeSlice } from "react-icons/gi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[25vh] md:min-h-[60vh] lg:min-h-[85vh] flex items-center overflow-hidden"
    >
      {/* Full Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          src="/A_locked_off_completely_stati.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content — Left Side */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-4 md:py-20 w-full">
        <div className="max-w-xl">
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center md:justify-start items-center gap-3 mb-4 md:mb-6 -mt-3 md:mt-0"
          >
            <span className="text-primary text-sm">❤</span>
            <span className="font-body text-xs font-medium tracking-[0.25em] text-textDark/90 uppercase">
              Homemade. Fresh. Delicious
            </span>
            <span className="text-primary text-sm">❤</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="font-heading text-3xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-4 md:mb-6"
          >
            <span className="text-[#3C1A0E] font-semibold">Cakes Made</span>
            <br />
            <span className="font-script italic text-[#C41A5B] text-4xl md:text-6xl lg:text-8xl">
              with Love<span className="inline-block ml-1 text-[0.9em] font-light align-middle">♡</span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="hidden md:block font-body text-black text-base md:text-lg max-w-md leading-relaxed mb-8"
          >
            Crafted with the finest ingredients to make your every celebration
            special.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 items-start"
          >
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white font-body text-sm font-semibold px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full hover:bg-hoverPink hover:scale-105 transition-all duration-200 shadow-[0_6px_30px_-4px_rgba(232,78,122,0.5)]"
            >
              <FaWhatsapp className="text-base sm:text-lg" />
              <span className="hidden sm:inline">Order on WhatsApp</span>
              <span className="inline sm:hidden">Order Now</span>
            </a>
            <a
              href="#cakes"
              className="inline-flex items-center gap-2 border border-primary text-primary bg-white font-body text-sm font-semibold px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full hover:bg-primary hover:text-white hover:scale-105 transition-all duration-200"
            >
              <GiCakeSlice className="text-sm sm:text-base" />
              Explore Cakes
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
