    import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import categories from "../data/categories";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              variants={cardVariants}
              className="flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm border border-borderPink/60 rounded-2xl p-6 cursor-pointer hover:border-primary hover:bg-white hover:-translate-y-1.5 hover:shadow-[0_12px_28px_-6px_rgba(232,78,122,0.18)] transition-all duration-350 shadow-[0_4px_20px_-4px_rgba(232,78,122,0.06)] group"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/25 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:rotate-6 transition-all duration-300 mb-4 shadow-sm">
                <cat.icon className="text-3xl transition-transform duration-300" />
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
