import React from 'react';
import { 
  Building2, 
  TrendingUp, 
  Users, 
  Globe,
  Award,
  Briefcase
} from 'lucide-react';
import { removeDoubleQuotes } from '@/app/helperFuncions';

const TopCompaniesSection = ({ collegeData }) => {
  const topCompanies = removeDoubleQuotes(collegeData?.top_visited_companies);
  const totalCompanies = collegeData?.total_companies_visited;

  if (!topCompanies && !totalCompanies) {
    return null;
  }

  // Split companies and clean them
  const companiesList = topCompanies ? 
    topCompanies.split(',').map(company => company.trim()).filter(company => company) : 
    [];

  // Get top 10 companies for better display
  const displayCompanies = companiesList.slice(0, 10);

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center mb-6">
        <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-3"></div>
        <h3 className="text-xl font-bold text-gray-900">Top Recruiting Companies</h3>
      </div>

      {/* Companies Count */}
      {totalCompanies && (
        <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-900">{totalCompanies}+</div>
              <div className="text-sm text-blue-700">Companies Visited Campus</div>
            </div>
          </div>
        </div>
      )}

      {/* Companies List */}
      {displayCompanies.length > 0 && (
        <div>
          <div className="flex items-center mb-4">
            <Award className="w-5 h-5 text-orange-500 mr-2" />
            <h4 className="text-lg font-semibold text-gray-900">Top Companies</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {displayCompanies.map((company, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-3 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-semibold text-gray-800">{company}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Show more companies if available */}
          {companiesList.length > 10 && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                And {companiesList.length - 10} more companies...
              </p>
            </div>
          )}
        </div>
      )}

      {/* Additional Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <div>
              <div className="text-sm font-medium text-green-800">Strong Industry</div>
              <div className="text-xs text-green-600">Connections</div>
            </div>
          </div>
        </div>
        
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-purple-600" />
            <div>
              <div className="text-sm font-medium text-purple-800">Diverse</div>
              <div className="text-xs text-purple-600">Recruiters</div>
            </div>
          </div>
        </div>
        
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Globe className="w-5 h-5 text-orange-600" />
            <div>
              <div className="text-sm font-medium text-orange-800">Global</div>
              <div className="text-xs text-orange-600">Opportunities</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopCompaniesSection;
