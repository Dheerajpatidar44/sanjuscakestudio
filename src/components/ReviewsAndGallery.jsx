import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaStar,
  FaInstagram,
} from "react-icons/fa";
import { PiFlowerTulipFill } from "react-icons/pi";
import reviews from "../data/reviews";
import galleryImages from "../data/gallery";

export default function ReviewsAndGallery() {
  const [currentReview, setCurrentReview] = useState(0);

  const prevReview = () =>
    setCurrentReview((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  const nextReview = () =>
    setCurrentReview((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));

  const review = reviews[currentReview];

  return (
    <section id="reviews" className="py-16 md:py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Reviews — Left Column */}
        <div>
          {/* Heading */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <PiFlowerTulipFill className="text-primary text-sm rotate-[-30deg]" />
              <span className="w-6 h-[1px] bg-primary/40" />
              <PiFlowerTulipFill className="text-primary text-xs" />
              <span className="w-6 h-[1px] bg-primary/40" />
              <PiFlowerTulipFill className="text-primary text-sm rotate-[30deg]" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-textDark">
              What Our Customers Say
            </h2>
          </motion.div>

          {/* Review Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl border border-borderPink shadow-[0_10px_40px_-10px_rgba(232,78,122,0.12)] p-6 md:p-8 relative"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar
                  key={i}
                  className={`text-lg ${
                    i < review.rating ? "text-amber-400" : "text-gray-200"
                  }`}
                />
              ))}
            </div>

            {/* Quote */}
            <AnimatePresence mode="wait">
              <motion.p
                key={currentReview}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="font-body text-textDark/80 text-base leading-relaxed italic mb-6 min-h-[80px]"
              >
                &ldquo;{review.text}&rdquo;
              </motion.p>
            </AnimatePresence>

            {/* Bottom row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={`${review.name} — customer of Sanju's Cake Studio`}
                  className="w-11 h-11 rounded-full object-cover border-2 border-secondary"
                />
                <span className="font-body text-sm font-semibold text-textDark">
                  — {review.name}
                </span>
              </div>

              {/* Nav arrows */}
              <div className="flex gap-2">
                <button
                  onClick={prevReview}
                  className="w-9 h-9 rounded-full border border-borderPink flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 text-textDark/50"
                  aria-label="Previous review"
                >
                  <FaArrowLeft className="text-xs" />
                </button>
                <button
                  onClick={nextReview}
                  className="w-9 h-9 rounded-full border border-borderPink flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 text-textDark/50"
                  aria-label="Next review"
                >
                  <FaArrowRight className="text-xs" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Gallery — Right Column */}
        <div id="gallery">
          {/* Heading */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <PiFlowerTulipFill className="text-primary text-sm rotate-[-30deg]" />
              <span className="w-6 h-[1px] bg-primary/40" />
              <PiFlowerTulipFill className="text-primary text-xs" />
              <span className="w-6 h-[1px] bg-primary/40" />
              <PiFlowerTulipFill className="text-primary text-sm rotate-[30deg]" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-textDark">
              From Our Gallery
            </h2>
          </motion.div>

          {/* 2x2 Grid */}
          <motion.div
            className="grid grid-cols-2 gap-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {galleryImages.map((img) => (
              <div
                key={img.id}
                className="overflow-hidden rounded-2xl border border-borderPink shadow-[0_4px_16px_-4px_rgba(232,78,122,0.1)]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-36 md:h-44 object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                />
              </div>
            ))}
          </motion.div>

          {/* Instagram CTA */}
          <div className="mt-5 text-center">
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
      </div>
    </section>
  );
}
