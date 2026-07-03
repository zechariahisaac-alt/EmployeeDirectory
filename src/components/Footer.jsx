import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#131921] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          <div>
            <h2 className="text-4xl font-bold text-white ">
              DDF NETWORK
            </h2>
            <p className="text-gray-300 mt-3">
              Managing The Data For You
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">Shop</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Men's Wear</li>
              <li>Women's Wear</li>
              <li>Sarees</li>
              <li>Kurtas</li>
              <li>Lehengas</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">Customer Service</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Contact Us</li>
              <li>Track Order</li>
              <li>Returns</li>
              <li>FAQs</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>

            <div className="flex gap-4 text-2xl">
              <FaFacebook className="cursor-pointer hover:text-blue-500 transition" />
              <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />
              <FaTwitter className="cursor-pointer hover:text-sky-400 transition" />
              <FaYoutube className="cursor-pointer hover:text-red-500 transition" />
              <FaLinkedin className="cursor-pointer hover:text-blue-400 transition" />
            </div>
          </div>

        </div>

        <hr className="border-gray-700 my-6" />

        <div className="text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} FashionHub. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;