import { MapPin, Star, TrendingUp, Users } from "lucide-react";
import React from "react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <TrendingUp className="text-red-500 w-8 h-8" />,
      title: "Hashtag Growth",
      desc: "Follow hashtag growth, total posts, videos and engagement metrics.",
    },
    {
      icon: <Users className="text-blue-500 w-8 h-8" />,
      title: "Influencer Analytics",
      desc: "Identify the most influential people in your niche and track their performance.",
    },
    {
      icon: <Star className="text-yellow-500 w-8 h-8" />,
      title: "Content Analysis",
      desc: "Discover the most engaging posts and optimize your content strategy.",
    },
    {
      icon: <MapPin className="text-teal-500 w-8 h-8" />,
      title: "Geographic Insights",
      desc: "Visualize where your audience is located and optimize for regions.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Track Any Hashtag Performance
        </h2>
        <p className="text-gray-600 mb-16 max-w-2xl mx-auto text-lg">
          Don't waste time on manual research. Let our automation do the work
          for you. Simplify workflows, reduce errors, and save valuable time.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="font-bold text-gray-800 mb-3 text-lg">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
