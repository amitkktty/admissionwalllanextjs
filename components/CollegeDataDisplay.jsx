import React from 'react';
import { 
  validateCollegeData, 
  extractPlacementStats, 
  formatPackage, 
  formatNumber, 
  formatPercentage,
  removeDoubleQuotes 
} from '../utils/dataHelpers';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Globe, 
  Calendar, 
  Award, 
  Users, 
  TrendingUp,
  Briefcase,
  GraduationCap,
  DollarSign,
  Target
} from 'lucide-react';

const CollegeDataDisplay = ({ collegeData }) => {
  const validatedData = validateCollegeData(collegeData);
  const placementStats = extractPlacementStats(validatedData);

  // College basic info with icons
  const basicInfo = [
    { 
      label: "College Name", 
      value: removeDoubleQuotes(validatedData?.college_name),
      icon: Building2,
      color: "text-blue-600"
    },
    { 
      label: "Popular Name", 
      value: removeDoubleQuotes(validatedData?.popular_name),
      icon: Award,
      color: "text-purple-600"
    },
    { 
      label: "Short Name", 
      value: removeDoubleQuotes(validatedData?.short_name),
      icon: GraduationCap,
      color: "text-green-600"
    },
    { 
      label: "Established", 
      value: removeDoubleQuotes(validatedData?.established_year),
      icon: Calendar,
      color: "text-orange-600"
    },
    { 
      label: "Type", 
      value: removeDoubleQuotes(validatedData?.type_of_college),
      icon: Building2,
      color: "text-indigo-600"
    },
    { 
      label: "Approved By", 
      value: removeDoubleQuotes(validatedData?.approved_by),
      icon: Award,
      color: "text-red-600"
    },
    { 
      label: "Affiliated With", 
      value: removeDoubleQuotes(validatedData?.affiliated_with),
      icon: GraduationCap,
      color: "text-teal-600"
    },
    { 
      label: "Campus Size", 
      value: removeDoubleQuotes(validatedData?.campus_size),
      icon: MapPin,
      color: "text-emerald-600"
    },
    { 
      label: "State Rank", 
      value: validatedData?.state_rank ? `#${validatedData.state_rank}` : "N/A",
      icon: Target,
      color: "text-yellow-600"
    },
    { 
      label: "Contact", 
      value: removeDoubleQuotes(validatedData?.contact_number),
      icon: Phone,
      color: "text-blue-600"
    },
    { 
      label: "Location", 
      value: removeDoubleQuotes(validatedData?.college_locality),
      icon: MapPin,
      color: "text-gray-600"
    },
    { 
      label: "Website", 
      value: removeDoubleQuotes(validatedData?.college_website_url),
      icon: Globe,
      color: "text-cyan-600"
    }
  ];

  // Placement info with icons
  const placementInfo = [
    { 
      label: "Average Package", 
      value: formatPackage(validatedData?.avg_placement_package),
      icon: DollarSign,
      color: "text-green-600"
    },
    { 
      label: "Highest Package", 
      value: formatPackage(validatedData?.highest_placement_package),
      icon: TrendingUp,
      color: "text-emerald-600"
    },
    { 
      label: "Placement Rate", 
      value: formatPercentage(validatedData?.placement_percentage),
      icon: Target,
      color: "text-blue-600"
    },
    { 
      label: "Total Offers", 
      value: placementStats.totalOffers || "N/A",
      icon: Briefcase,
      color: "text-purple-600"
    },
    { 
      label: "Students Placed", 
      value: placementStats.totalPlacements || "N/A",
      icon: Users,
      color: "text-indigo-600"
    },
    { 
      label: "International Offers", 
      value: placementStats.internationalOffers || "N/A",
      icon: Globe,
      color: "text-cyan-600"
    },
    { 
      label: "Companies Visited", 
      value: formatNumber(placementStats.numberOfRecruiters || validatedData?.total_companies_visited),
      icon: Building2,
      color: "text-orange-600"
    },
    { 
      label: "Top Recruiters", 
      value: (() => {
        const recruiters = placementStats.topRecruiters || removeDoubleQuotes(validatedData?.top_visited_companies);
        if (!recruiters || recruiters === "N/A") return "N/A";
        // Clean up any HTML tags and format the list
        return recruiters.replace(/<[^>]*>/g, '').trim();
      })(),
      icon: Award,
      color: "text-red-600",
      isSpecial: true
    }
  ];

  // Course info with icons
  const courseInfo = [
    { 
      label: "Popular Course", 
      value: removeDoubleQuotes(validatedData?.popular_course),
      icon: GraduationCap,
      color: "text-blue-600"
    },
    { 
      label: "Course Fee", 
      value: validatedData?.popular_course_fee ? `₹${parseInt(validatedData.popular_course_fee).toLocaleString()}` : "N/A",
      icon: DollarSign,
      color: "text-green-600"
    },
    { 
      label: "Fee Duration", 
      value: removeDoubleQuotes(validatedData?.popular_course_fee_duration),
      icon: Calendar,
      color: "text-orange-600"
    },
    { 
      label: "Exams for Admission", 
      value: removeDoubleQuotes(validatedData?.exams_for_admission),
      icon: Target,
      color: "text-purple-600"
    },
    { 
      label: "Eligibility", 
      value: removeDoubleQuotes(validatedData?.eligibility),
      icon: Award,
      color: "text-indigo-600"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {basicInfo.map((info, index) => {
            const IconComponent = info.icon;
            return (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <IconComponent className={`w-5 h-5 mt-0.5 ${info.color}`} />
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium text-gray-600">{info.label}</span>
                  <p className="text-sm text-gray-900 mt-1 break-words">{info.value || "N/A"}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Placement Information */}
      <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          Placement Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {placementInfo.map((info, index) => {
            const IconComponent = info.icon;
            
            // Special rendering for Top Recruiters
            if (info.isSpecial && info.label === "Top Recruiters") {
              return (
                <div key={index} className="md:col-span-2 lg:col-span-4">
                  <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <IconComponent className={`w-5 h-5 mt-0.5 ${info.color}`} />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-gray-600">{info.label}</span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {info.value && info.value !== "N/A" ? (
                          info.value.split(',').map((company, idx) => (
                            <span key={idx} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
                              {company.trim()}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-gray-500">N/A</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            
            return (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <IconComponent className={`w-5 h-5 mt-0.5 ${info.color}`} />
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium text-gray-600">{info.label}</span>
                  <p className="text-sm text-gray-900 mt-1 break-words">{info.value || "N/A"}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Course Information */}
      <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
          <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
          Course Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courseInfo.map((info, index) => {
            const IconComponent = info.icon;
            return (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <IconComponent className={`w-5 h-5 mt-0.5 ${info.color}`} />
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium text-gray-600">{info.label}</span>
                  <p className="text-sm text-gray-900 mt-1 break-words">{info.value || "N/A"}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Facilities */}
      {validatedData?.facilities && validatedData.facilities.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
            Available Facilities
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {validatedData.facilities.map((facility, index) => (
              <div key={index} className="flex items-center space-x-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-3 hover:from-gray-100 hover:to-gray-200 transition-all duration-200 border border-gray-200">
                {facility.icon ? (
                  <img src={facility.icon} alt={facility.name} className="w-5 h-5" />
                ) : (
                  <div className="w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">F</span>
                  </div>
                )}
                <span className="text-sm font-medium text-gray-700">{facility.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CollegeDataDisplay;
