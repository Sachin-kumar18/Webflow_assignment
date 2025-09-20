import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const testimonials = [
    {
      quote: "With Ehya, we're able to easily track our performance in full detail. It's become an essential tool for us to grow and engage with our audience.",
      name: "Jaquon Hart",
      role: "Digital Marketing Executive, Hypebeast",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      quote: "Ehya helped us streamline operations and improve customer satisfaction significantly. The insights are incredible.",
      name: "Sarah Lee",
      role: "Head of Marketing, Shopee",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      quote: "We've scaled from a single store to multiple outlets with Ehya's amazing analytics and support system.",
      name: "David Wong",
      role: "Founder, Tokopedia",
      avatar: "https://randomuser.me/api/portraits/men/18.jpg"
    }
  ];

  const nextSlide = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  return (
    <section className="py-20 px-6 bg-blue-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Powering the growth of{" "}
              <span className="text-blue-600">100+ businesses</span> worldwide
            </h2>
            <p className="text-gray-600 text-lg">
              From startups to enterprise companies, trusted by industry leaders.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-blue-600 text-6xl font-serif mb-4">"</div>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              {testimonials[current].quote}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <img
                  src={testimonials[current].avatar}
                  alt={testimonials[current].name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="ml-4">
                  <h4 className="font-bold text-gray-800">
                    {testimonials[current].name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-blue-600" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </button>
              </div>
            </div>
            
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    idx === current ? "bg-blue-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection