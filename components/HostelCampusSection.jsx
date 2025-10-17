import React from 'react';
import { 
  Building2, 
  Users, 
  Wifi, 
  Car,
  Utensils,
  Dumbbell,
  BookOpen,
  Shield
} from 'lucide-react';
import { removeDoubleQuotes, sanitizeEditorHtml } from '../utils/dataHelpers';

const HostelCampusSection = ({ collegeData }) => {
  const hostelData = removeDoubleQuotes(collegeData?.hotel_details);
  const campusSize = removeDoubleQuotes(collegeData?.campus_size);

  const hostelFeatures = [
    {
      icon: Users,
      title: "Student Accommodation",
      description: "Comfortable hostel facilities for students"
    },
    {
      icon: Utensils,
      title: "Mess & Cafeteria",
      description: "Quality food services available"
    },
    {
      icon: Wifi,
      title: "WiFi & Internet",
      description: "High-speed internet connectivity"
    },
    {
      icon: Dumbbell,
      title: "Sports & Recreation",
      description: "Sports facilities and recreational activities"
    },
    {
      icon: BookOpen,
      title: "Study Areas",
      description: "Dedicated study spaces and libraries"
    },
    {
      icon: Shield,
      title: "Security",
      description: "24/7 security and safety measures"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Campus Overview */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-bold text-gray-900">Campus & Infrastructure</h3>
        </div>
        
        {campusSize && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200 mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-900">{campusSize}</div>
                <div className="text-sm text-blue-700">Campus Size</div>
              </div>
            </div>
          </div>
        )}

        {/* Hostel Information */}
        {hostelData ? (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
            <div 
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{
                __html: sanitizeEditorHtml(hostelData),
              }}
            />
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-gray-500 text-center">Hostel & Campus information will be updated soon.</p>
          </div>
        )}
      </div>

      {/* Hostel Features */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-bold text-gray-900">Hostel Facilities</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hostelFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{feature.title}</h4>
                    <p className="text-xs text-gray-600">{feature.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Additional Campus Info */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-bold text-gray-900">Campus Highlights</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-6 h-6 text-purple-600" />
              <div>
                <div className="text-sm font-semibold text-purple-800">Modern Libraries</div>
                <div className="text-xs text-purple-600">Well-stocked with academic resources</div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Car className="w-6 h-6 text-orange-600" />
              <div>
                <div className="text-sm font-semibold text-orange-800">Transportation</div>
                <div className="text-xs text-orange-600">Easy connectivity and transport facilities</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostelCampusSection;
