import React from "react";
import DashboardPreview from "./DashboardPreview";

const HeroSection = () => (
  <section className="bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 text-white pt-24 pb-20 px-6 min-h-screen flex items-center">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            We help you grow your{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              business faster
            </span>
          </h1>
          <p className="text-xl text-blue-50 leading-relaxed max-w-lg">
            Ehya is the Instagram analytics platform focused on goals,
            engagement & sustainable growth for your brand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold">
              See How It Works
            </button>
            <button className="bg-blue-700/80 backdrop-blur-sm px-8 py-4 rounded-xl hover:bg-blue-800 transition-colors duration-300 font-semibold border border-blue-500">
              Get Free Demo →
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl blur-3xl opacity-30 transform rotate-6" />
          <div className="relative transform hover:scale-105 transition-transform duration-500">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection