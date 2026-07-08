import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import galleryImages from "../data/gallery";

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="From Our Gallery"
          subtitle="A glimpse of our handcrafted creations"
        />

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className="overflow-hidden rounded-2xl border border-borderPink shadow-[0_4px_16px_-4px_rgba(232,78,122,0.1)]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
              />
            </div>
          ))}
        </motion.div>

        <div className="mt-8 text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary text-primary font-body text-sm font-semibold px-5 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-200"
          >
            <FaInstagram className="text-base" />
            Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
