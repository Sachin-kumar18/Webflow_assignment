import { TrendingUp, Users, BarChart3 } from "lucide-react";
import React from "react";

const DashboardPreview = () => (
  <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-4xl mx-auto">
    {/* Stats Overview */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="text-center p-4">
        <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center">
          <TrendingUp className="text-white w-8 h-8" />
        </div>
        <div className="text-2xl font-bold text-gray-800">20 Days</div>
        <div className="text-sm text-gray-500">Average Growth</div>
        <div className="text-green-500 text-sm mt-1 font-medium">↗ 10.5%</div>
      </div>
      <div className="text-center p-4">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto mb-3 flex items-center justify-center">
          <Users className="text-white w-8 h-8" />
        </div>
        <div className="text-2xl font-bold text-gray-800">398K</div>
        <div className="text-sm text-gray-500">Total Followers</div>
      </div>
      <div className="text-center p-4">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-3 flex items-center justify-center">
          <BarChart3 className="text-white w-8 h-8" />
        </div>
        <div className="text-2xl font-bold text-gray-800">85%</div>
        <div className="text-sm text-gray-500">Engagement Rate</div>
      </div>
    </div>

    {/* Charts Section */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* Bar Chart */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex justify-between items-end space-x-2 h-24">
          {[40, 65, 80, 55, 90, 70, 45, 95].map((height, i) => (
            <div
              key={i}
              className="bg-gradient-to-t from-blue-400 to-cyan-400 rounded-t-md transition-all duration-300 hover:from-blue-500 hover:to-cyan-500"
              style={{ height: `${height}%`, width: "20px" }}
            />
          ))}
        </div>
        <div className="text-center text-xs text-gray-500 mt-2">
          Weekly Analytics
        </div>
      </div>

      {/* Donut Chart */}
      <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 rounded-full border-8 border-gray-200 border-t-blue-500 border-r-cyan-400" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold text-gray-700">73%</span>
          </div>
        </div>
      </div>
    </div>

    {/* Performance Metrics */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {["Posts Performance", "Story Analytics", "Audience Growth"].map(
        (title, i) => (
          <div key={title} className="bg-gray-50 p-4 rounded-lg">
            <div className="w-full h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-3" />
            <div className="space-y-2">
              <div className="h-2 bg-gray-200 rounded w-3/4" />
              <div className="h-2 bg-gray-200 rounded w-1/2" />
            </div>
            <div className="text-xs text-gray-600 mt-2">{title}</div>
          </div>
        )
      )}
    </div>
  </div>
);

export default DashboardPreview;
