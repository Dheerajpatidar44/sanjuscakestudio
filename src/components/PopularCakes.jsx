import { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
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

        {/* Swiper Carousel */}
        <Swiper
          modules={[Pagination]}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet !bg-secondary !opacity-100 !w-2.5 !h-2.5 !mx-1 !rounded-full transition-all duration-300",
            bulletActiveClass: "!bg-primary !w-6 !rounded-full",
          }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          className="pb-14"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white border border-borderPink rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-350 cursor-pointer group flex flex-col h-full"
              >
                {/* Image Flush with Card Edges */}
                <div className="relative w-full aspect-square overflow-hidden bg-background">
                  <img
                    src={product.image}
                    alt={`${product.name} from Sanju's Cake Studio`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 z-10"
                    aria-label={`${wishlist[product.id] ? "Remove from" : "Add to"} wishlist: ${product.name}`}
                  >
                    {wishlist[product.id] ? (
                      <FaHeart className="text-primary text-[13px]" />
                    ) : (
                      <FaRegHeart className="text-primary text-[13px]" />
                    )}
                  </button>
                </div>

                {/* Info Section Directly Below Image */}
                <div className="p-4 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-body text-sm font-semibold text-textDark group-hover:text-primary transition-colors duration-200 line-clamp-1">
                      {product.name}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <p className="font-body text-base font-bold text-primary">
                      ₹{product.price}
                    </p>
                    <span className="text-[10px] font-bold text-white bg-primary px-3 py-1 rounded-full uppercase tracking-wider shadow-sm hover:bg-hoverPink transition-colors">
                      Order
                    </span>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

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
