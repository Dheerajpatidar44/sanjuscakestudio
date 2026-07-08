import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import steps from "../data/steps";
import { HiArrowRight } from "react-icons/hi";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function OrderProcess() {
  return (
    <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="How to Order"
          subtitle="Three simple steps to get your dream cake"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              className="flex flex-col items-center text-center relative"
            >
              {/* Dashed connector arrow (between steps, desktop only) */}
              {idx < steps.length - 1 && (
                <div className="hidden md:flex absolute top-10 -right-6 z-10 items-center">
                  <span className="w-12 border-t-2 border-dashed border-primary/30" />
                  <HiArrowRight className="text-primary/40 text-lg -ml-1" />
                </div>
              )}

              {/* Icon Badge */}
              <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mb-5 shadow-[0_4px_20px_-4px_rgba(232,78,122,0.15)]">
                <step.icon className="text-primary text-3xl" />
              </div>

              {/* Title */}
              <h3 className="font-body text-base font-bold text-textDark mb-2">
                {step.number}. {step.title}
              </h3>

              {/* Description */}
              <p className="font-body text-sm text-textDark/60 max-w-xs leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
