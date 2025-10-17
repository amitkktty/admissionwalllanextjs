import React from 'react';
import { 
  Award, 
  DollarSign, 
  Users, 
  BookOpen,
  Target,
  CheckCircle
} from 'lucide-react';
import { removeDoubleQuotes, sanitizeEditorHtml } from '../utils/dataHelpers';

const ScholarshipSection = ({ collegeData }) => {
  const scholarshipData = removeDoubleQuotes(collegeData?.scholarship);

  if (!scholarshipData) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center mb-4">
          <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-bold text-gray-900">Scholarship Information</h3>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-gray-500 text-center">Scholarship information will be updated soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center mb-6">
        <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3"></div>
        <h3 className="text-xl font-bold text-gray-900">Scholarship & Financial Aid</h3>
      </div>
      
      {/* Scholarship Content */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
        <div 
          className="prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{
            __html: sanitizeEditorHtml(scholarshipData),
          }}
        />
      </div>

      {/* Scholarship Benefits */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-green-800">Financial Support</div>
              <div className="text-xs text-green-600">Merit-based scholarships</div>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-blue-800">Merit-based</div>
              <div className="text-xs text-blue-600">Academic excellence</div>
            </div>
          </div>
        </div>
        
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-purple-800">Need-based</div>
              <div className="text-xs text-purple-600">Economic assistance</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipSection;
