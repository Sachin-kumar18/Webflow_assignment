import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Logo + Description */}
        <div>
          <h2 className="text-white text-2xl font-bold">ehya<span className="text-blue-500">.</span></h2>
          <p className="mt-3 text-sm leading-relaxed">
            Build a modern and creative website with crealand
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-white">
              <i className="fab fa-google"></i>
            </a>
            <a href="#" className="hover:text-white">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-white">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="hover:text-white">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>

        {/* Product */}
        <div>
          <h3 className="text-white font-semibold mb-4">Product</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Landingpage</a></li>
            <li><a href="#" className="hover:text-white">Features</a></li>
            <li><a href="#" className="hover:text-white">Documentation</a></li>
            <li><a href="#" className="hover:text-white">Referral Program</a></li>
            <li><a href="#" className="hover:text-white">Pricing</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Documentation</a></li>
            <li><a href="#" className="hover:text-white">Design</a></li>
            <li><a href="#" className="hover:text-white">Themes</a></li>
            <li><a href="#" className="hover:text-white">Illustrations</a></li>
            <li><a href="#" className="hover:text-white">UI Kit</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Terms</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
          </ul>
        </div>

        {/* More */}
        <div>
          <h3 className="text-white font-semibold mb-4">More</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Documentation</a></li>
            <li><a href="#" className="hover:text-white">License</a></li>
            <li><a href="#" className="hover:text-white">Changelog</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="mt-12 text-center border-t border-gray-700 pt-6">
        <div className="flex justify-center mb-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800">
            <i className="fas fa-heart text-blue-500"></i>
          </span>
        </div>
        <p className="text-sm text-gray-400">
          Copyright © 2021. Crafted with love.
        </p>
      </div>
    </footer>
  );
}
