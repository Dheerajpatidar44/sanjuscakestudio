import { useState } from "react";
import { motion } from "framer-motion";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import products from "../data/products";

export default function PopularCakes() {
  const [wishlist, setWishlist] = useState({});

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="cakes" className="py-16 md:py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-2">
          <div className="flex-1">
            <SectionHeading
              title="Our Most Loved Cakes"
            />
          </div>
          <a
            href="#cakes"
            className="hidden md:inline-flex items-center gap-2 border border-primary text-primary font-body text-sm font-semibold px-5 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-200 mb-14 shrink-0"
          >
            View All Cakes
          </a>
        </div>

        {/* Cakes Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 pb-4">
          {products.map((product) => (
            <motion.div
              key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white border border-borderPink/50 rounded-2xl overflow-hidden transition-all duration-350 cursor-pointer group flex flex-col h-full shadow-[0_4px_20px_-4px_rgba(232,78,122,0.08)] hover:border-roseGold"
              >
                {/* Image Flush with Card Edges */}
                <div className="relative w-full aspect-square overflow-hidden bg-background">
                  <img
                    src={product.image}
                    alt={`${product.name} from Sanju's Cake Studio`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md shadow-sm flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 z-10 text-primary"
                    aria-label={`${wishlist[product.id] ? "Remove from" : "Add to"} wishlist: ${product.name}`}
                  >
                    {wishlist[product.id] ? (
                      <FaHeart className="text-[14px]" />
                    ) : (
                      <FaRegHeart className="text-[14px]" />
                    )}
                  </button>
                </div>

                {/* Info Section Directly Below Image */}
                <div className="px-4 pt-4 pb-3 flex flex-col justify-center flex-grow text-center">
                  <h3 className="font-body text-base font-bold text-textDark group-hover:text-primary transition-colors duration-300 line-clamp-1 mb-1">
                    {product.name}
                  </h3>
                  <p className="font-body text-lg font-bold text-primary">
                    ₹{product.price}
                  </p>
                </div>
                
                {/* Full Width Order Button */}
                <div className="px-4 pb-4 w-full">
                  <button className="w-full bg-primary text-white py-2.5 rounded-full font-body text-sm font-semibold shadow-sm hover:bg-hoverPink hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                    Order Now
                  </button>
                </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All button */}
        <div className="mt-6 text-center md:hidden">
          <a
            href="#cakes"
            className="inline-flex items-center gap-2 border border-primary text-primary font-body text-sm font-semibold px-5 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-200"
          >
            View All Cakes
          </a>
        </div>
      </div>
    </section>
  );
}
