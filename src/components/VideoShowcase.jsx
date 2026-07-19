import { motion } from "framer-motion";

export default function VideoShowcase() {
  return (
    <section className="py-16 md:py-20 px-0 md:px-6 bg-background">
      <div className="max-w-6xl mx-auto w-full">

        {/* Flex layout with fixed heights to guarantee equal height on both videos */}
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full">

          {/* Left Video: Landscape (Wider, same height as portrait) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-[70%] h-[280px] md:h-[400px] overflow-hidden rounded-none md:rounded-2xl border-y md:border border-borderPink/40 md:border-borderPink shadow-none md:shadow-[0_10px_30px_-10px_rgba(232,78,122,0.15)] bg-black"
          >
            <video
              className="w-full h-full object-cover"
              src="/logo.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </motion.div>

          {/* Right Video: Portrait (Narrower, same height as landscape) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full sm:w-[60%] md:w-[30%] max-w-[350px] h-auto md:h-[400px] overflow-hidden rounded-2xl border border-borderPink shadow-[0_10px_30px_-10px_rgba(232,78,122,0.15)] bg-black"
          >
            <video
              className="w-full h-auto md:h-full object-cover"
              src="/sanju.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
