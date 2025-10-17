import React from 'react';
import { 
  extractPlacementStats, 
  validateCollegeData,
  removeDoubleQuotes 
} from '../utils/dataHelpers';
import { 
  TrendingUp, 
  Users, 
  Globe, 
  Briefcase, 
  Award, 
  DollarSign
} from 'lucide-react';
import SingleVideoPlayer from './SingleVideoPlayer';
import PlacementTableVisualizer from './PlacementTableVisualizer';

const PlacementDataVisualizer = ({ collegeData }) => {
  const validatedData = validateCollegeData(collegeData);
  const placementStats = extractPlacementStats(validatedData);

  // Main placement statistics
  const mainStats = [
    {
      icon: DollarSign,
      label: "Average Package",
      value: validatedData?.avg_placement_package ? `₹${(parseFloat(validatedData.avg_placement_package) / 100000).toFixed(1)} LPA` : "N/A",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: TrendingUp,
      label: "Highest Package", 
      value: validatedData?.highest_placement_package ? `₹${(parseFloat(validatedData.highest_placement_package) / 100000).toFixed(1)} LPA` : "N/A",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200"
    },
    {
      icon: Users,
      label: "Students Placed",
      value: placementStats.totalPlacements || "N/A",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: Briefcase,
      label: "Total Offers",
      value: placementStats.totalOffers || "N/A",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    }
  ];

  // Detailed placement data
  const detailedStats = [
    {
      icon: Globe,
      label: "International Offers",
      value: placementStats.internationalOffers || "N/A",
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200"
    },
    {
      icon: Award,
      label: "Companies Visited",
      value: placementStats.numberOfRecruiters || validatedData?.total_companies_visited || "N/A",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      icon: TrendingUp,
      label: "Increase in Offers",
      value: placementStats.increasePercentage || "N/A",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200"
    },
    {
      icon: Users,
      label: "Placement Rate",
      value: validatedData?.placement_percentage ? `${validatedData.placement_percentage}%` : "N/A",
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Placement Statistics */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-bold text-gray-900">Placement Statistics 2025</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mainStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 rounded-xl p-4 hover:shadow-md transition-all duration-200`}>
                <div className="flex items-center justify-between mb-2">
                  <IconComponent className={`w-6 h-6 ${stat.color}`} />
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Placement Information */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-bold text-gray-900">Detailed Placement Data</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {detailedStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 rounded-xl p-4 hover:shadow-md transition-all duration-200`}>
                <div className="flex items-center justify-between mb-2">
                  <IconComponent className={`w-6 h-6 ${stat.color}`} />
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Recruiters */}
      {placementStats.topRecruiters && (
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-bold text-gray-900">Top Recruiters</h3>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {placementStats.topRecruiters.split(',').map((company, index) => (
              <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-full px-4 py-2 hover:from-blue-100 hover:to-indigo-100 transition-all duration-200">
                <span className="text-sm font-semibold text-blue-800">{company.trim()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Placement Detail Video */}
      <SingleVideoPlayer 
        videoUrl={validatedData?.placement_detail_video_link}
        title="Placement Details & Statistics"
        titleIcon="💰"
        titleColor="text-blue-900"
        height="400px"
        showTitle={true}
      />

      {/* Enhanced Placement Table */}
      <PlacementTableVisualizer collegeData={collegeData} />
    </div>
  );
};

export default PlacementDataVisualizer;
