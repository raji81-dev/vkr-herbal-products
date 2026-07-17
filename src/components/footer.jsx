import React from 'react';
import Headimg from "../assets/images/logo.png";
const Footer = () => {
  return (
    <footer className="bg-green-900 text-white py-12 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Herbal Pure Logo Section */}
        <div>
          <img
            src={Headimg}
            alt="Herbal Pure Logo"
            className="w-36 mb-4"
          />
          <p className="text-sm text-gray-300">
          🌿 "At Herbal Pure, we believe in the power of nature to restore balance and enhance well-being. Our carefully crafted herbal products are inspired by ancient remedies and enriched with the finest natural ingredients. From soothing teas to nourishing supplements,
           we bring you the essence of purity and health. Embrace the wisdom of nature and experience holistic wellness with Herbal Pure — where every product is a step towards a healthier, happier you."
          </p>
        </div>

       

        {/* Get in Touch Section */}
        <div>
          <h3 className="text-xl font-bold mb-4">Get in Touch</h3>
          <p className="text-sm">📧 Vkrherbalproducts@mail.com</p>
          <p className="text-sm">📞 987654210</p>
          <p className="text-sm">📍 77,New Market Thiruvarur</p>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="text-2xl hover:text-green-400 transition"><i className="fab fa-instagram"></i></a>
            <a href="#" className="text-2xl hover:text-green-400 transition"><i className="fab fa-facebook"></i></a>
            <a href="#" className="text-2xl hover:text-green-400 transition"><i className="fab fa-whatsapp"></i></a>
          </div>
        </div>
      </div>

      {/* Subscribe Section */}
      <div className="mt-10 text-center">
        <h3 className="text-xl font-bold mb-3">Subscribe</h3>
        <p className="text-sm text-gray-300 mb-4">
          Get our latest news, updates, and special offers. Enter your e-mail and subscribe to our newsletter.
        </p>
        <div className="flex justify-center items-center gap-2">
          <input
            type="email"
            placeholder="Enter Your Email"
            className="px-4 py-2 rounded-full bg-white text-black w-full max-w-xs"
          />
          <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition">
            Subscribe
          </button>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center text-gray-400 text-sm mt-8">
        © {new Date().getFullYear()} Herbal Pure. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
