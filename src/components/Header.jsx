import React, { useState } from "react";
import { 
  Menu, 
  X, 

} from "lucide-react";

// Header Component
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-800">
          ehya<span className="text-blue-500">.</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
            Home
          </button>
          <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
            Features
          </button>
          <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
            Pricing
          </button>
          <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
            About
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Get Started
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4">
          <button className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">
            Home
          </button>
          <button className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">
            Features
          </button>
          <button className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">
            Pricing
          </button>
          <button className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">
            About
          </button>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
};

export default Header