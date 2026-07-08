import { motion } from "framer-motion";
import { PiFlowerTulipFill } from "react-icons/pi";

export default function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      className="text-center mb-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-center gap-3 mb-4">
        <PiFlowerTulipFill className="text-primary text-lg rotate-[-30deg]" />
        <span className="w-8 h-[1px] bg-primary/40" />
        <PiFlowerTulipFill className="text-primary text-sm" />
        <span className="w-8 h-[1px] bg-primary/40" />
        <PiFlowerTulipFill className="text-primary text-lg rotate-[30deg]" />
      </div>
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-textDark">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-textDark/60 font-body text-sm md:text-base max-w-md mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
