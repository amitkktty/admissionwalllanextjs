import { CheckCircle, FileCheck, Info, GraduationCap, Award, BookOpen, Percent, Users, BookMarked } from "lucide-react";
import { removeDoubleQuotes, sanitizeEditorHtml } from "../app/helperFuncions";

const EligibilitySection = ({ collegeData }) => {
  const collegeName = removeDoubleQuotes(collegeData?.college_name) || "this College";
  const eligibility = collegeData?.eligibility;

  // If no data, don't render anything
  if (!eligibility || !removeDoubleQuotes(eligibility)) {
    return null;
  }

  // Extract structured data from text
  const extractTextData = (text) => {
    const cleanText = removeDoubleQuotes(text);
    const extracted = {
      levels: [],
      percentages: [],
      exams: [],
      degrees: [],
      rawText: cleanText
    };

    // Extract percentages (e.g., "75%", "50%", "minimum 75%")
    const percentageRegex = /(\d+(?:\.\d+)?%|minimum\s+\d+(?:\.\d+)?%)/gi;
    const percentages = cleanText.match(percentageRegex);
    if (percentages) {
      extracted.percentages = [...new Set(percentages)];
    }

    // Extract exam names (common patterns)
    const examRegex = /(JEE\s+(?:Main|Advanced)|GATE|CAT|MAT|XAT|CMAT|GMAT|CUET-(?:UG|PG)|NEET|CLAT|AILET|NATA|JEE\s+Main|JEE\s+Advanced)/gi;
    const exams = cleanText.match(examRegex);
    if (exams) {
      extracted.exams = [...new Set(exams)];
    }

    // Extract degree levels
    const levelRegex = /(UG|PG|MBA|B\.Tech|B\.E\.|M\.Tech|M\.E\.|Bachelor|Master|Diploma|PhD|Doctorate)/gi;
    const levels = cleanText.match(levelRegex);
    if (levels) {
      extracted.levels = [...new Set(levels)];
    }

    // Extract degree types
    const degreeRegex = /(10\+2|Class\s+12|BA|BSc|BCom|B\.Tech|B\.E\.|M\.Tech|M\.E\.|MBA|MCA|BBA|BCA)/gi;
    const degrees = cleanText.match(degreeRegex);
    if (degrees) {
      extracted.degrees = [...new Set(degrees)];
    }

    // Try to identify structured sections
    if (cleanText.includes('UG:') || cleanText.includes('PG:') || cleanText.includes('MBA:')) {
      const sections = cleanText.split(/[;|]/).map(s => s.trim());
      const structured = {};
      sections.forEach(section => {
        if (section.includes(':')) {
          const [key, value] = section.split(':').map(s => s.trim());
          if (key && value) {
            structured[key] = value;
          }
        }
      });
      if (Object.keys(structured).length > 0) {
        extracted.structured = structured;
      }
    }

    return extracted;
  };

  // Parse eligibility data based on format
  const parseEligibilityData = (data) => {
    const cleanData = removeDoubleQuotes(data);
    
    try {
      // Try to parse as JSON (nested object format)
      const parsed = JSON.parse(cleanData);
      if (typeof parsed === 'object' && parsed !== null) {
        return { type: 'nested', data: parsed };
      }
    } catch (e) {
      // Not JSON, check if it's object format (UG: ...; PG: ...)
      if (cleanData.includes(':') && cleanData.includes(';')) {
        const sections = cleanData.split(';').map(s => s.trim());
        const parsed = {};
        sections.forEach(section => {
          const [key, value] = section.split(':').map(s => s.trim());
          if (key && value) {
            parsed[key] = value;
          }
        });
        return { type: 'object', data: parsed };
      }
    }
    
    // Extract structured data from plain text
    const extractedData = extractTextData(cleanData);
    return { type: 'extracted', data: extractedData };
  };

  const eligibilityData = parseEligibilityData(eligibility);

  const renderEligibilityContent = () => {
    switch (eligibilityData.type) {
      case 'nested':
        return (
          <div className="space-y-4">
            {Object.entries(eligibilityData.data).map(([level, details]) => (
              <div key={level} className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-3 h-3 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900">{level}</h4>
                </div>
                <div className="space-y-2">
                  {Object.entries(details).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-sm text-gray-700">
                        <span className="font-medium capitalize">{key.replace('_', ' ')}:</span> {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'object':
        return (
          <div className="space-y-3">
            {Object.entries(eligibilityData.data).map(([level, criteria]) => (
              <div key={level} className="flex items-start gap-3 bg-white rounded-lg p-3 border border-blue-200">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-0.5">
                  <Award className="w-3 h-3 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{level}</h4>
                  <p className="text-sm text-gray-700">{criteria}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case 'extracted':
        const { data } = eligibilityData;
        return (
          <div className="space-y-4">
            {/* Structured sections if found */}
            {data.structured && (
              <div className="space-y-3">
                {Object.entries(data.structured).map(([level, criteria]) => (
                  <div key={level} className="flex items-start gap-3 bg-white rounded-lg p-3 border border-blue-200">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-0.5">
                      <Award className="w-3 h-3 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{level}</h4>
                      <p className="text-sm text-gray-700">{criteria}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Extracted information cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Percentage Requirements */}
              {data.percentages && data.percentages.length > 0 && (
                <div className="bg-white rounded-lg p-3 border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <Percent className="w-3 h-3 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm">Percentage Requirements</h4>
                  </div>
                  <div className="space-y-1">
                    {data.percentages.map((percentage, index) => (
                      <div key={index} className="text-sm text-gray-700 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                        {percentage}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Entrance Exams */}
              {data.exams && data.exams.length > 0 && (
                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                      <BookMarked className="w-3 h-3 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm">Entrance Exams</h4>
                  </div>
                  <div className="space-y-1">
                    {data.exams.map((exam, index) => (
                      <div key={index} className="text-sm text-gray-700 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                        {exam}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Degree Levels */}
              {data.levels && data.levels.length > 0 && (
                <div className="bg-white rounded-lg p-3 border border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                      <GraduationCap className="w-3 h-3 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm">Program Levels</h4>
                  </div>
                  <div className="space-y-1">
                    {data.levels.map((level, index) => (
                      <div key={index} className="text-sm text-gray-700 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                        {level}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Degree Types */}
              {data.degrees && data.degrees.length > 0 && (
                <div className="bg-white rounded-lg p-3 border border-indigo-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                      <BookOpen className="w-3 h-3 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm">Degree Types</h4>
                  </div>
                  <div className="space-y-1">
                    {data.degrees.map((degree, index) => (
                      <div key={index} className="text-sm text-gray-700 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div>
                        {degree}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Raw text fallback */}
            {(!data.structured && data.percentages.length === 0 && data.exams.length === 0 && data.levels.length === 0 && data.degrees.length === 0) && (
              <div
                className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900"
                dangerouslySetInnerHTML={{
                  __html: sanitizeEditorHtml(data.rawText),
                }}
              />
            )}
          </div>
        );

      default:
        return (
          <div
            className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900"
            dangerouslySetInnerHTML={{
              __html: sanitizeEditorHtml(eligibilityData.data),
            }}
          />
        );
    }
  };

  return (
    <div className="mb-5 rounded-md bg-white p-4 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
          <CheckCircle className="w-5 h-5 text-white" />
        </div>
        <h3 data-aos="fade-right" className="text-lg font-bold">
          <span className="text-[var(--active-color)]">Eligibility</span> Criteria
        </h3>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-lg p-4 border border-blue-200">
        <div className="flex items-start gap-2 mb-3">
          <Info className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
          <p className="text-sm text-gray-700 font-medium">
            Check the eligibility requirements for admission to {collegeName}
          </p>
        </div>
        
        {renderEligibilityContent()}
      </div>

      {/* Additional Badge */}
      <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
        <FileCheck className="w-4 h-4 text-blue-600" />
        <span>Make sure you meet all the eligibility criteria before applying</span>
      </div>
    </div>
  );
};

export default EligibilitySection;

