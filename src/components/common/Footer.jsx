import {
  Facebook,
  Instagram,
  Phone,
  Mail,
  MapPin,
  ChevronDown
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-sky-700 via-cyan-500 to-blue-500 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-6 py-12">

        {/* Company Info */}
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4">
            <img
              src="/images/Energy-enterprises-logo.png"
              alt="logo"
              className="h-16 w-auto"
            />
            <h2 className="text-2xl font-bold">
              Energy Enterprises
            </h2>
          </div>

          {/* Description */}
          <p className="text-blue-100 text-base leading-relaxed">
            Energy Enterprises provides advanced RO water purification
            solutions designed for homes, offices, and industries.
            Our mission is to deliver safe, pure, and healthy drinking
            water with reliable service and high-quality products.
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left">
          <h3 className="font-semibold text-lg mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-blue-100">
            <li>
              <a href="/" className="hover:text-orange-500 transition">
                Home
              </a>
            </li>
            <li>
              <a href="/OurProductspage" className="hover:text-orange-500 transition">
                Our Products
              </a>
            </li>
            {/* <li>
              <a href="/about" className="hover:text-orange-500 transition">
                About
              </a>
            </li> */}
            <li>
              <a href="/Enquiry" className="hover:text-orange-500 transition">
                Enquiry
              </a>
            </li>
            <li>
              <a href="/Contactpage" className="hover:text-orange-500 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center md:text-left">
          <h3 className="font-semibold text-lg mb-4">
            Contact
          </h3>

          {/* Phone */}
          <div className="flex items-center gap-2 text-blue-100 text-sm justify-center md:justify-start">
            <Phone size={16} />
            <a href="tel:+919952017517" className="hover:text-yellow-300">
              +91 99520 17517
            </a>
          </div>

          {/* Email */}
          <div className="flex items-center gap-2 text-blue-100 text-sm mt-3 justify-center md:justify-start">
            <Mail size={16} />
            <a
              href="mailto:energyenterprises@gmail.com"
              className="hover:text-yellow-300"
            >
              energyenterprises@gmail.com
            </a>
          </div>

          {/* Address */}
          <div className="flex items-start gap-2 text-blue-100 text-sm mt-3 justify-center md:justify-start">
            <MapPin size={16} className="mt-1" />
            <p>
              GV Towers, Shop No1, No12 <br />
              Pillayarkovil 2nd Street, Pasuvancheri <br />
              Madambakkam, Chennai – 600126
            </p>
          </div>

          {/* Dropdown Arrow */}
          {/* <div className="mt-2 text-blue-200">
            <ChevronDown size={18} />
          </div> */}

          {/* Social Media */}
          <div className="flex gap-4 mt-5 justify-center md:justify-start">
            <a
              href="#"
              className="hover:text-orange-500 transition"
            >
              <Facebook size={20} />
            </a>

            <a
              href="#"
              className="hover:text-orange-500 transition"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-blue-500 text-center py-4 text-sm text-blue-100">
        © 2026 Energy Enterprises. All Rights Reserved.
      </div>

    </footer>
  );
}