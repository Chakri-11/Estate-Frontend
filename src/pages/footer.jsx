import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="">
      <div className="flex flex-col sm:flex-row  gap-2 sm:gap-6">
        {/* Follow Us Box */}
        <div className="sm:w-[45%]">
          <h3 className="text-xl font-semibold py-2 text-black">Follow Us</h3>
          <p className="text-sm text-gray-600 mb-2">
            Stay updated with the latest properties, market trends, and real estate news. Connect with us on:
          </p>
          <div className="flex items-center space-x-2">
            {/* Facebook */}
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 w-8 flex items-center justify-center rounded-md text-black bg-gray-200 hover:bg-blue-500 hover:text-white"
            >
              <FaFacebookF size={14} />
            </a>
            {/* Twitter */}
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 w-8 flex items-center justify-center rounded-md text-black bg-gray-200 hover:bg-blue-400 hover:text-white"
            >
              <FaTwitter size={14} />
            </a>
            {/* Instagram */}
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 w-8 flex items-center justify-center rounded-md text-black bg-gray-200 hover:bg-pink-500 hover:text-white"
            >
              <FaInstagram size={14} />
            </a>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 w-8 flex items-center justify-center rounded-md text-black bg-gray-200 hover:bg-blue-600 hover:text-white"
            >
              <FaLinkedin size={14} />
            </a>
          </div>
        </div>

        {/* Contact Us Box */}
        <div className="sm:w-[40%]">
          <h3 className="text-xl font-semibold py-2 text-black">Contact Us</h3>
          <p className="text-sm text-gray-600 mb-2">
            Reach out for inquiries about buying, selling, or renting properties.
          </p>
          <a href="#" className="links block text-sm py-1 text-gray-600">
            <i className="fas fa-map-marker-alt text-yellow-500"></i>{" "}
            Visakhapatnam, VSP, India
          </a>
          <a
            href="mailto:info@realestateagency.com"
            className="email block text-sm py-1 text-gray-600"
          >
            info@realestateagency.com
          </a>
          <a href="#" className="links block text-sm py-1 text-gray-600">
            <i className="fas fa-phone text-yellow-500"></i> +123 456 7890
          </a>
        </div>

        {/* Quick Links Box */}
        <div className="sm:w-[40%]">
          <h3 className="text-xl font-semibold py-2 text-black">Quick Links</h3>
          <a href="/" className="links block text-sm py-1 text-gray-600">
            <i className="fas fa-arrow-right text-yellow-500 pr-2"></i>Home
          </a>
          <a href="/list" className="links block text-sm py-1 text-gray-600">
            <i className="fas fa-arrow-right text-yellow-500 pr-2"></i>Buy
          </a>
          <a href="/list" className="links block text-sm py-1 text-gray-600">
            <i className="fas fa-arrow-right text-yellow-500 pr-2"></i>Sell
          </a>
          <a href="/list" className="links block text-sm py-1 text-gray-600">
            <i className="fas fa-arrow-right text-yellow-500 pr-2"></i>Rent
          </a>
          <a href="/about" className="links block text-sm py-1 text-gray-600">
            <i className="fas fa-arrow-right text-yellow-500 pr-2"></i>About Us
          </a>
          <a href="/contact" className="links block text-sm py-1 text-gray-600">
            <i className="fas fa-arrow-right text-yellow-500 pr-2"></i>Contact Us
          </a>
        </div>

      </div>

      <div className="credit text-center text-sm py-5 mt-4 border-t border-gray-300 text-black">
        &copy; 2024 <span className="text-yellow-500">Real Estate Agency</span>. All Rights Reserved.
      </div>
    </div>
  );
};

export default Footer;
