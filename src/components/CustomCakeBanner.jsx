import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaTimes } from "react-icons/fa";
import { HiOutlineSparkles, HiOutlineColorSwatch, HiOutlineTemplate } from "react-icons/hi";
import { BiPalette } from "react-icons/bi";

const chips = [
  { icon: HiOutlineTemplate, label: "Any Theme" },
  { icon: BiPalette, label: "Any Flavour" },
  { icon: HiOutlineColorSwatch, label: "Any Size" },
  { icon: HiOutlineSparkles, label: "Personalised Designs" },
];

export default function CustomCakeBanner() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    const text = `Hi Sanju's Cake Studio! I would like to order a Custom Cake.
*Name:* ${data.name}
*Phone:* ${data.phone}
*Theme/Occasion:* ${data.theme}
*Flavour:* ${data.flavour}
*Weight/Size:* ${data.weight}
*Pickup Date:* ${data.date}
*Special Instructions:* ${data.details}`;

    const encodedText = encodeURIComponent(text);
    // Replace with the actual WhatsApp number
    window.open(`https://wa.me/919876543210?text=${encodedText}`, "_blank");
    setIsModalOpen(false);
  };

  return (
    <section id="custom" className="py-16 md:py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden min-h-[350px] md:min-h-[400px] flex items-center border border-borderPink shadow-[0_8px_30px_-4px_rgba(232,78,122,0.1)]"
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
            <div className="absolute inset-0 bg-white/50 md:hidden z-10" />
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

              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 bg-primary text-white font-body text-xs md:text-sm font-semibold px-6 py-3 rounded-full hover:bg-hoverPink hover:scale-105 transition-all duration-200 shadow-[0_6px_24px_-4px_rgba(232,78,122,0.4)] self-center md:self-start"
              >
                Order Custom Cake
                <HiOutlineSparkles className="text-base" />
              </button>
            </div>

            {/* Middle Column: Vertical stack of features centered on mobile, shifted left on desktop */}
            <div className="md:col-span-4 flex flex-col gap-3 justify-center items-center md:-ml-72">
              <div className="grid grid-cols-2 md:flex md:flex-col gap-3 w-full max-w-sm md:max-w-[220px]">
                {chips.map((chip) => (
                  <div
                    key={chip.label}
                    className="flex items-center gap-2.5 bg-white/95 backdrop-blur-sm border border-borderPink/60 rounded-xl px-3 py-2 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.05)] w-full transition-transform hover:scale-105 cursor-default"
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

      {/* Custom Cake Order Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="bg-primary/5 border-b border-borderPink/50 p-5 flex items-center justify-between sticky top-0 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <HiOutlineSparkles className="text-primary text-xl" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-textDark">Custom Cake Request</h3>
                    <p className="font-body text-[11px] text-textDark/70">Fill in details to get a quote</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-background hover:bg-borderPink flex items-center justify-center text-textDark transition-colors"
                >
                  <FaTimes />
                </button>
              </div>

              {/* Modal Body / Form */}
              <div className="p-6 overflow-y-auto custom-scrollbar">
                <form id="customCakeForm" onSubmit={handleSubmit} className="flex flex-col gap-5">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-body text-xs font-bold text-textDark">Your Name</label>
                      <input required name="name" type="text" placeholder="John Doe" className="w-full bg-background border border-borderPink rounded-xl px-4 py-2.5 text-sm font-body text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-body text-xs font-bold text-textDark">Phone Number</label>
                      <input required name="phone" type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-background border border-borderPink rounded-xl px-4 py-2.5 text-sm font-body text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-body text-xs font-bold text-textDark">Theme / Occasion</label>
                      <input required name="theme" type="text" placeholder="e.g. Spiderman, Birthday" className="w-full bg-background border border-borderPink rounded-xl px-4 py-2.5 text-sm font-body text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-body text-xs font-bold text-textDark">Preferred Flavour</label>
                      <input name="flavour" type="text" placeholder="e.g. Chocolate Truffle" className="w-full bg-background border border-borderPink rounded-xl px-4 py-2.5 text-sm font-body text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-body text-xs font-bold text-textDark">Weight / Size</label>
                      <select name="weight" className="w-full bg-background border border-borderPink rounded-xl px-4 py-2.5 text-sm font-body text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer">
                        <option value="1 kg">500g</option>
                        <option value="1 kg">1 kg</option>
                        <option value="1.5 kg">1.5 kg</option>
                        <option value="2 kg">2 kg</option>
                        <option value="3+ kg">3+ kg</option>
                        <option value="Not sure">Not sure yet</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-body text-xs font-bold text-textDark">
                        Pickup Date <span className="text-[10px] text-primary/80 font-normal">(Only Pickup Available)</span>
                      </label>
                      <input required name="date" type="date" className="w-full bg-background border border-borderPink rounded-xl px-4 py-2.5 text-sm font-body text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-body text-xs font-bold text-textDark">Special Instructions or Message</label>
                    <textarea name="details" rows="3" placeholder="Any specific design details, message on cake, etc." className="w-full bg-background border border-borderPink rounded-xl px-4 py-2.5 text-sm font-body text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"></textarea>
                  </div>
                  
                </form>
              </div>

              {/* Modal Footer */}
              <div className="p-5 border-t border-borderPink/50 bg-background/50 sticky bottom-0 z-20">
                <button
                  type="submit"
                  form="customCakeForm"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white font-body text-sm font-bold px-6 py-3.5 rounded-xl hover:bg-hoverPink hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  <FaWhatsapp className="text-lg" />
                  Send Request via WhatsApp
                </button>
                <p className="text-center text-[10px] text-textDark/60 mt-3 font-body">
                  We'll review your request and reply on WhatsApp with a quote!
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
