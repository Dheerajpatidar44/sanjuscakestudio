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
        <div className="bg-white rounded-3xl border border-borderPink shadow-[0_10px_40px_-10px_rgba(232,78,122,0.1)] px-6 md:px-12 py-12 md:py-16">
          <SectionHeading
            title="Our Cake Categories"
            subtitle="Find the perfect cake for every occasion"
          />

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {categories.map((cat) => (
              <motion.div
                key={cat.name}
                variants={cardVariants}
                className="flex flex-col items-center gap-3 bg-white border border-borderPink rounded-2xl py-6 px-4 cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-full bg-secondary/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                  <cat.icon className="text-primary text-2xl" />
                </div>
                <span className="font-body text-sm font-medium text-textDark text-center">
                  {cat.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
