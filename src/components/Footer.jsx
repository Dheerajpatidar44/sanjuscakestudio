import { FaInstagram, FaWhatsapp, FaHeart } from "react-icons/fa";
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail, HiOutlineClock } from "react-icons/hi";
import { BiPackage } from "react-icons/bi";
import footerData from "../data/footerLinks";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-b from-secondary/30 to-secondary/50 pt-16 pb-6 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-3">
              <img
                src="/newlogo.png"
                alt="Sanju's Cake Studio logo"
                className="h-24 w-auto mix-blend-multiply"
              />
            </div>
            <p className="font-body text-sm text-textDark/70 leading-relaxed mb-4 max-w-xs">
              {footerData.brand.description}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="w-9 h-9 rounded-full bg-white/70 border border-borderPink flex items-center justify-center text-textDark/60 hover:text-primary hover:border-primary transition-all duration-200"
              >
                <FaInstagram className="text-base" />
              </a>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="w-9 h-9 rounded-full bg-white/70 border border-borderPink flex items-center justify-center text-textDark/60 hover:text-green-600 hover:border-green-600 transition-all duration-200"
              >
                <FaWhatsapp className="text-base" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-body text-sm font-bold text-textDark mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerData.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-textDark/70 hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Cakes */}
          <div>
            <h3 className="font-body text-sm font-bold text-textDark mb-4 uppercase tracking-wider">
              Our Cakes
            </h3>
            <ul className="space-y-2.5">
              {footerData.cakeLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-textDark/70 hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-body text-sm font-bold text-textDark mb-4 uppercase tracking-wider">
              Contact Info
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <HiOutlineLocationMarker className="text-primary text-base mt-0.5 shrink-0" />
                <span className="font-body text-sm text-textDark/70">
                  {footerData.contact.address}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <HiOutlinePhone className="text-primary text-base mt-0.5 shrink-0" />
                <span className="font-body text-sm text-textDark/70">
                  {footerData.contact.phone}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <HiOutlineMail className="text-primary text-base mt-0.5 shrink-0" />
                <span className="font-body text-sm text-textDark/70">
                  {footerData.contact.email}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <BiPackage className="text-primary text-base mt-0.5 shrink-0" />
                <span className="font-body text-sm text-textDark/70">
                  {footerData.contact.pickup}
                </span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="font-body text-sm font-bold text-textDark mb-4 uppercase tracking-wider">
              Working Hours
            </h3>
            <div className="flex items-start gap-2.5 mb-5">
              <HiOutlineClock className="text-primary text-base mt-0.5 shrink-0" />
              <span className="font-body text-sm text-textDark/70">
                {footerData.workingHours}
              </span>
            </div>
            {/* Made with Love circle badge */}
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-primary/40 flex items-center justify-center">
              <div className="text-center">
                <p className="font-body text-[8px] text-textDark/50 uppercase tracking-wider leading-tight">
                  Made with
                </p>
                <FaHeart className="text-primary text-sm mx-auto my-0.5" />
                <p className="font-body text-[8px] text-textDark/50 uppercase tracking-wider leading-tight">
                  Love
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/10 pt-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-textDark/50 text-center md:text-left">
            © 2025 Sanju&apos;s Cake Studio. All Rights Reserved.
          </p>
          <p className="font-body text-xs text-textDark/50 flex items-center gap-1">
            Made with <FaHeart className="text-primary text-[10px]" /> Love
          </p>
        </div>
      </div>
    </footer>
  );
}
