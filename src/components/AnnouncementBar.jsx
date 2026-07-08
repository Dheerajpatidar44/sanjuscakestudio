import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-secondary text-textDark py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center relative">
        <p className="font-body text-xs md:text-sm tracking-wide text-center">
          ♥ Made with Love, Baked with Passion
        </p>
        <div className="hidden md:flex items-center gap-3 absolute right-0">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Instagram"
            className="text-textDark/70 hover:text-primary transition-colors duration-200"
          >
            <FaInstagram className="text-base" />
          </a>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message us on WhatsApp"
            className="text-textDark/70 hover:text-green-600 transition-colors duration-200"
          >
            <FaWhatsapp className="text-base" />
          </a>
        </div>
      </div>
    </div>
  );
}
