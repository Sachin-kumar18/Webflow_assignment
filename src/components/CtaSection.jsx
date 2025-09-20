import React from "react";

const CTASection = () => (
  <section className="py-20 px-6 mx-6 md:mx-20">
    <div className="relative bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-16 px-8 md:px-16 rounded-3xl overflow-hidden">
      <div className="absolute right-0 top-0 h-full w-1/2 opacity-10">
        <div className="relative h-full">
          {[160, 120, 80].map((r, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-white rounded-full"
              style={{ width: r * 2, height: r * 2 }}
            />
          ))}
        </div>
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-between">
        <div className="text-center md:text-left max-w-lg mb-8 md:mb-0">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            Grow your brand presence on social media{" "}
            <span className="text-2xl">😍</span>
          </h2>
          <p className="text-blue-100 mb-6">
            Join 1200+ happy customers growing their business with Ehya
          </p>
          
          <div className="flex items-center justify-center md:justify-start">
            <div className="flex -space-x-3">
              {[
                "https://randomuser.me/api/portraits/women/44.jpg",
                "https://randomuser.me/api/portraits/men/46.jpg",
                "https://randomuser.me/api/portraits/men/32.jpg",
                "https://randomuser.me/api/portraits/women/18.jpg"
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  className="w-10 h-10 rounded-full border-2 border-white"
                  alt={`Customer ${i + 1}`}
                />
              ))}
            </div>
            <span className="ml-3 text-blue-100 text-sm">and 1,196 others</span>
          </div>
        </div>

        <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
          Start Free Trial
        </button>
      </div>
    </div>
  </section>
);

export default CTASection