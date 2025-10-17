import React from 'react';
import { 
  formatPackage, 
  formatNumber, 
  formatPercentage, 
  formatStudentsPlaced, 
  extractStudentsPlaced,
  extractPlacementStats,
  validateCollegeData 
} from '../utils/dataHelpers';

const PlacementStatsCard = ({ collegeData }) => {
  // Validate and clean the college data
  const validatedData = validateCollegeData(collegeData);
  
  // Extract detailed placement statistics from HTML table
  const placementStats = extractPlacementStats(validatedData);

  // Get the data from college data with proper fallbacks
  const stats = {
    averageSalary: formatPackage(validatedData?.avg_placement_package),
    highestSalary: formatPackage(validatedData?.highest_placement_package),
    studentsPlaced: formatStudentsPlaced(placementStats.totalPlacements || extractStudentsPlaced(validatedData)),
    companiesVisited: formatNumber(placementStats.numberOfRecruiters || validatedData?.total_companies_visited),
    placementPercentage: formatPercentage(validatedData?.placement_percentage)
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
      {/* Main container with light blue background */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
        {/* Grid container for the 4 statistics */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Average Salary Card */}
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stats.averageSalary}
              </div>
              <div className="text-sm font-medium text-gray-600">
                Average Salary
              </div>
            </div>
          </div>

          {/* Highest Salary Card */}
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stats.highestSalary}
              </div>
              <div className="text-sm font-medium text-gray-600">
                Highest Salary
              </div>
            </div>
          </div>

          {/* Students Placed Card */}
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stats.studentsPlaced}
              </div>
              <div className="text-sm font-medium text-gray-600">
                Students Placed
              </div>
            </div>
          </div>

          {/* Companies Visited Card */}
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stats.companiesVisited}
              </div>
              <div className="text-sm font-medium text-gray-600">
                Companies Visited
              </div>
            </div>
          </div>
        </div>
        
        {/* Additional placement details */}
        {placementStats.totalOffers && (
          <div className="mt-4 pt-4 border-t border-blue-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900 mb-1">
                    {placementStats.totalOffers}
                  </div>
                  <div className="text-xs font-medium text-gray-600">
                    Total Offers
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900 mb-1">
                    {placementStats.internationalOffers || "N/A"}
                  </div>
                  <div className="text-xs font-medium text-gray-600">
                    International Offers
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900 mb-1">
                    {stats.placementPercentage}
                  </div>
                  <div className="text-xs font-medium text-gray-600">
                    Placement Rate
                  </div>
                </div>
              </div>
            </div>
            
            {/* Top Recruiters */}
            {(placementStats.topRecruiters || validatedData?.top_visited_companies) && (
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="text-center">
                  <div className="text-sm font-bold text-gray-900 mb-2">
                    Top Recruiters
                  </div>
                  <div className="text-xs text-gray-600 leading-relaxed">
                    {placementStats.topRecruiters || validatedData?.top_visited_companies}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlacementStatsCard;
