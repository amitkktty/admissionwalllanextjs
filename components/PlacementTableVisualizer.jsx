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
  Percent,
  Building2
} from 'lucide-react';

const PlacementTableVisualizer = ({ collegeData }) => {
  const validatedData = validateCollegeData(collegeData);
  const placementStats = extractPlacementStats(validatedData);

  // Create structured data from HTML table
  const tableData = [
    {
      icon: Briefcase,
      label: "Total Number of Offers",
      value: placementStats.totalOffers || "N/A",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: Users,
      label: "Total Number of Placements", 
      value: placementStats.totalPlacements || "N/A",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: Globe,
      label: "International Offers",
      value: placementStats.internationalOffers || "N/A",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      icon: TrendingUp,
      label: "Percentage of Increase in Offers",
      value: placementStats.increasePercentage || "N/A",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      icon: Building2,
      label: "Number of Recruiters",
      value: placementStats.numberOfRecruiters || validatedData?.total_companies_visited || "N/A",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200"
    },
    {
      icon: Percent,
      label: "Placement Percentage",
      value: validatedData?.placement_percentage ? `${validatedData.placement_percentage}%` : "N/A",
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    }
  ];

  // Top Recruiters data
  const topRecruiters = placementStats.topRecruiters || removeDoubleQuotes(validatedData?.top_visited_companies);

  return (
    <div className="space-y-6">
      {/* Placement Statistics Grid */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="w-3 h-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-bold text-gray-900">Placement Statistics 2025 (Phase 1)</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tableData.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className={`${item.bgColor} ${item.borderColor} border-2 rounded-xl p-4 hover:shadow-md transition-all duration-200`}>
                <div className="flex items-center space-x-3">
                  <IconComponent className={`w-6 h-6 ${item.color}`} />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-600 mb-1">{item.label}</div>
                    <div className="text-2xl font-bold text-gray-900">{item.value}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Recruiters */}
      {topRecruiters && (
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-bold text-gray-900">Top Recruiters</h3>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <div className="flex flex-wrap gap-3">
              {topRecruiters.split(',').map((company, index) => (
                <div key={index} className="bg-white border border-blue-200 rounded-full px-4 py-2 hover:shadow-md transition-all duration-200">
                  <span className="text-sm font-semibold text-blue-800">{company.trim()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Raw HTML Table (if needed for reference) */}
      {/* {validatedData?.placements && (
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="w-3 h-3 bg-gradient-to-r from-gray-500 to-slate-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-bold text-gray-900">Complete Placement Table.....</h3>
          </div>
          
          <div className="overflow-x-auto">
            <div 
              className="prose max-w-none"
              dangerouslySetInnerHTML={{
                __html: validatedData.placements
              }}
            />
          </div>
        </div>
      )} */}
    </div>
  );
};

export default PlacementTableVisualizer;
