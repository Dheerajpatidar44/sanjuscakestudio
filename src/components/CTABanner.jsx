import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { GiCakeSlice } from "react-icons/gi";

export default function CTABanner() {
  return (
    <section className="py-12 md:py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-secondary/40 to-secondary/20 rounded-2xl border border-borderPink px-8 md:px-12 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center shrink-0">
              <GiCakeSlice className="text-primary text-2xl" />
            </div>
            <div>
              <h2 className="font-heading text-xl md:text-2xl font-bold text-textDark">
                Have a special request?
              </h2>
              <p className="font-body text-sm text-textDark/60 mt-1">
                We love bringing your ideas to life!
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white font-body text-sm font-semibold px-7 py-3 rounded-full hover:bg-hoverPink hover:scale-105 transition-all duration-200 shadow-[0_6px_24px_-4px_rgba(232,78,122,0.4)] shrink-0"
          >
            <FaWhatsapp className="text-lg" />
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
