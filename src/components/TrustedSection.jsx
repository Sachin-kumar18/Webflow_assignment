import React from "react";
import { CheckCircle } from "lucide-react";
import LaptopImg from "../assets/Laptop.png";

export default function TrustedSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Partner logos */}
        <div className="flex justify-center md:justify-between items-center flex-wrap gap-6 mb-16 opacity-80">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/76/Slack_Icon.png"
            alt="Slack"
            className="h-8 to-black"
          />
          <span className="text-2xl font-bold text-gray-600">NETFLIX</span>
          <span className="text-2xl font-bold text-gray-600">Google</span>
          <span className="text-2xl font-bold text-gray-600">airbnb</span>
          <span className="text-2xl font-bold text-gray-600">UBER</span>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left content */}
          <div className="md:w-1/2">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Schedule Your Post Whenever You Want
            </h3>
            <p className="text-gray-600 mb-6">
              Publish your content automatically to ensure that your content
              reaches the right people. Built-in features such as:
            </p>
            <ul className="space-y-3 text-gray-700">
              {[
                "Best Time to Post",
                "Geolocation",
                "User Tag",
                "Others benefit",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle className="text-blue-600" size={20} />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="mt-6 inline-block text-blue-600 font-semibold hover:underline"
            >
              Learn about scheduled post →
            </a>
          </div>

          {/* Right image (laptop mockup) */}
          <div className="md:w-1/2">
            <img
              src={LaptopImg}
              alt="Schedule Mockup"
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
