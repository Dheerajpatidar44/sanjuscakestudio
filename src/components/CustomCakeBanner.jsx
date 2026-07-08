import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineSparkles, HiOutlineColorSwatch, HiOutlineTemplate } from "react-icons/hi";
import { BiPalette } from "react-icons/bi";

const chips = [
  { icon: HiOutlineTemplate, label: "Any Theme" },
  { icon: BiPalette, label: "Any Flavour" },
  { icon: HiOutlineColorSwatch, label: "Any Size" },
  { icon: HiOutlineSparkles, label: "Personalised Designs" },
];

export default function CustomCakeBanner() {
  return (
    <section id="custom" className="py-16 md:py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden min-h-[350px] md:min-h-[400px] flex items-center border border-borderPink"
        >
          {/* Full Background Image for both mobile and desktop */}
          <div className="absolute inset-0 z-0">
            {/* Mobile background image */}
            <img
              src="images/products/hero-cake.png"
              alt="Customized celebration cakes"
              className="block md:hidden w-full h-full object-cover object-center"
            />
            {/* Desktop background image */}
            <img
              src="/customcake.png"
              alt="Beautifully customized celebration cakes"
              className="hidden md:block w-full h-full object-cover object-right"
            />
            {/* Very subtle white overlay only on mobile view to guarantee dark text readability */}
            <div className="absolute inset-0 bg-white/70 md:hidden z-10" />
          </div>

          {/* Content Overlay Grid */}
          <div className="relative z-20 w-full grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-12 items-center">
            
            {/* Left Column: Heading, description and button */}
            <div className="md:col-span-5 flex flex-col gap-4 text-center md:text-left items-center md:items-start">
              <h2 className="font-heading text-2xl md:text-4xl font-bold leading-tight text-textDark">
                Custom Cakes for
                <br />
                <span className="text-primary font-extrabold">Every Celebration</span>
              </h2>

              <p className="font-body text-textDark font-semibold text-xs md:text-sm leading-relaxed max-w-sm">
                Have something special in mind? We create customised cakes that
                match your ideas perfectly.
              </p>

              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-white font-body text-xs md:text-sm font-semibold px-6 py-3 rounded-full hover:bg-hoverPink hover:scale-105 transition-all duration-200 shadow-[0_6px_24px_-4px_rgba(232,78,122,0.4)] self-center md:self-start"
              >
                Order Custom Cake
                <FaWhatsapp className="text-base" />
              </a>
            </div>

            {/* Middle Column: Vertical stack of features centered on mobile, shifted left on desktop */}
            <div className="md:col-span-4 flex flex-col gap-3 justify-center items-center md:-ml-72">
              <div className="grid grid-cols-2 md:flex md:flex-col gap-3 w-full max-w-sm md:max-w-[220px]">
                {chips.map((chip) => (
                  <div
                    key={chip.label}
                    className="flex items-center gap-2.5 bg-white border border-borderPink/60 rounded-xl px-3 py-2 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.05)] w-full"
                  >
                    <div className="w-6 h-6 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                      <chip.icon className="text-primary text-xs" />
                    </div>
                    <span className="font-body text-[10px] md:text-xs text-textDark/80 font-bold truncate">
                      {chip.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Left empty on desktop to let background cake show */}
            <div className="hidden md:block md:col-span-3" />

          </div>
        </motion.div>
      </div>
    </section>
  );
}
