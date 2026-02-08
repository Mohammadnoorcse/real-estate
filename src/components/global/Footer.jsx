// components/Footer.jsx
import { Link } from "react-router-dom"; // or use <a> if no router

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1 - About & Logo */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl">
                B
              </div>
              <span className="text-white font-semibold text-2xl tracking-tight">
                SPIRETECH
              </span>
            </div>

            <p className="text-gray-400 mb-6 leading-relaxed">
              Since 1984, SPIRETECH has been redefining luxury living with
              innovative design, uncompromising quality, and customer-first
              philosophy.
            </p>

            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21-.36.1-.74.15-1.13.15-.27 0-.54-.03-.8-.08.54 1.69 2.11 2.92 3.97 2.95-1.47 1.15-3.32 1.84-5.33 1.84-.35 0-.69-.02-1.03-.06 1.91 1.23 4.18 1.94 6.62 1.94 7.94 0 12.28-6.57 12.28-12.27 0-.19 0-.37-.01-.56A8.76 8.76 0 0022.46 6z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.332.014 7.052.072 2.578.265.18 2.679.072 7.223.014 8.503 0 8.912 0 12.171s.014 3.668.072 4.948c.109 4.544 2.516 6.958 6.99 7.065 1.28.058 1.689.072 4.948.072s3.668-.014 4.948-.072c4.544-.109 6.958-2.516 7.065-6.99.058-1.28.072-1.689.072-4.948s-.014-3.668-.072-4.948C23.82 2.679 21.412.265 16.948.072 15.668.014 15.259 0 12 0z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/properties"
                  className="hover:text-white transition-colors"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link
                  to="/landowners"
                  className="hover:text-white transition-colors"
                >
                  Landowners
                </Link>
              </li>
              <li>
                <Link
                  to="/businesses"
                  className="hover:text-white transition-colors"
                >
                  Businesses
                </Link>
              </li>
              <li>
                <Link
                  to="/construction-status"
                  className="hover:text-white transition-colors"
                >
                  Construction Status
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Businesses */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Our Ventures
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/square-feet-story"
                  className="hover:text-white transition-colors"
                >
                  Square Feet Story
                </Link>
              </li>
              <li>
                <Link
                  to="/business-center"
                  className="hover:text-white transition-colors"
                >
                  The Business Center
                </Link>
              </li>
              <li>
                <Link
                  to="/building-products"
                  className="hover:text-white transition-colors"
                >
                  Building Products
                </Link>
              </li>
              <li>
                <Link
                  to="/stellar-women"
                  className="hover:text-white transition-colors"
                >
                  Stellar Women
                </Link>
              </li>
              <li>
                <Link
                  to="/landscapers"
                  className="hover:text-white transition-colors"
                >
                  Landscapers
                </Link>
              </li>
              <li>
                <Link to="/fss" className="hover:text-white transition-colors">
                  Fire Safety Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-blue-400 mr-3">📍</span>
                <span>
                  SPIRETECH - The Address, Mohakhali DOHS, Dhaka, Bangladesh
                </span>
              </li>
              <li className="flex items-center">
                <span className="text-blue-400 mr-3">📞</span>
                <span>16604</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">💬</span>
                <a
                  href="https://wa.me/88016604..."
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: 016604...
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-blue-400 mr-3">✉️</span>
                <a
                  href="mailto:info@SPIRETECH.com.bd"
                  className="hover:text-white transition-colors"
                >
                  info@SPIRETECH.com.bd
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 text-center md:flex md:justify-between md:items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} SPIRETECH. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 flex flex-wrap justify-center gap-x-6">
            <Link
              to="/privacy-policy"
              className="hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-conditions"
              className="hover:text-gray-300 transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/sitemap"
              className="hover:text-gray-300 transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
