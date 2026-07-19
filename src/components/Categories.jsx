    import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import categories from "../data/categories";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: (i) => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    return {
      opacity: 0,
      x: isMobile ? (i % 2 === 0 ? -50 : 50) : 0,
      y: isMobile ? 0 : 30,
    };
  },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function Categories() {
  return (
    <section id="categories" className="py-16 md:py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Our Cake Categories"
          subtitle="Find the perfect cake for every occasion"
        />

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {categories.map((cat, i) => (
            <motion.div
              custom={i}
              key={cat.name}
              variants={cardVariants}
              className="flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm border border-borderPink/60 rounded-2xl p-6 cursor-pointer hover:border-primary hover:bg-white hover:shadow-[0_12px_28px_-6px_rgba(232,78,122,0.18)] transition-all duration-350 shadow-[0_4px_20px_-4px_rgba(232,78,122,0.06)] group"
            >
              <div className="text-primary group-hover:scale-110 transition-all duration-300 mb-4">
                <cat.icon className="text-5xl" />
              </div>
              <span className="font-heading text-sm font-bold text-textDark group-hover:text-primary transition-colors duration-200 text-center">
                {cat.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
