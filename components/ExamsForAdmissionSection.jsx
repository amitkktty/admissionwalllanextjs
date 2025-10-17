import { removeDoubleQuotes } from "@/app/helperFuncions";
import { BookOpenCheck, GraduationCap, Award, CheckCircle2 } from "lucide-react";

const ExamsForAdmissionSection = ({ collegeData }) => {
  const examsData = collegeData?.exams_for_admission || collegeData?.entrance_exams;

  // If no data, don't render anything
  if (!examsData || !removeDoubleQuotes(examsData)) {
    return null;
  }

  // Parse exams data based on format
  const parseExamsData = (data) => {
    const cleanData = removeDoubleQuotes(data);

    try {
      // Try to parse as JSON (nested object format)
      const parsed = JSON.parse(cleanData);
      if (typeof parsed === "object" && parsed !== null) {
        return { type: "nested", data: parsed };
      }
    } catch (e) {
      // Not JSON, extract exam names from text
      // Common exam patterns
      const examRegex = /(JEE\s+(?:Main|Advanced)|GATE|CAT|MAT|XAT|CMAT|GMAT|CUET-(?:UG|PG)|NEET|CLAT|AILET|NATA|UCEED|CEED|NIFT|NID|IPMAT|SNAP|IIFT|TISSNET|ATMA|MH-CET|TS-ICET|AP-ICET|MAH-MBA-CET|PGCET|KMAT|OJEE|KCET|COMEDK|VITEEE|SRMJEEE|BITSAT|WBJEE|TNEA|KEAM|EAMCET|GUJCET|MHT-CET)/gi;
      const exams = cleanData.match(examRegex);

      if (exams && exams.length > 0) {
        // Remove duplicates and return as list
        return {
          type: "list",
          data: [...new Set(exams)],
        };
      }

      // Check for level-based format (UG: ..., PG: ...)
      if (cleanData.includes(":")) {
        const sections = cleanData.split(/[,;]/).map((s) => s.trim());
        const parsed = {};
        sections.forEach((section) => {
          if (section.includes(":")) {
            const [key, value] = section.split(":").map((s) => s.trim());
            if (key && value) {
              parsed[key] = value;
            }
          }
        });
        if (Object.keys(parsed).length > 0) {
          return { type: "nested", data: parsed };
        }
      }
    }

    // Fallback: plain text
    return { type: "text", data: cleanData };
  };

  const examsParsed = parseExamsData(examsData);

  const getLevelIcon = (level) => {
    const levelUpper = level.toUpperCase();
    if (levelUpper.includes("UG") || levelUpper.includes("BACHELOR")) {
      return <GraduationCap className="w-4 h-4 text-blue-600" />;
    } else if (levelUpper.includes("PG") || levelUpper.includes("MASTER") || levelUpper.includes("MBA")) {
      return <Award className="w-4 h-4 text-purple-600" />;
    }
    return <BookOpenCheck className="w-4 h-4 text-green-600" />;
  };

  const renderExamsContent = () => {
    switch (examsParsed.type) {
      case "nested":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(examsParsed.data).map(([level, exams]) => (
              <div
                key={level}
                className="bg-white rounded-lg p-4 border-2 border-blue-200 hover:border-blue-400 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    {getLevelIcon(level)}
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg">{level}</h4>
                </div>
                <div className="space-y-2">
                  {exams.split(",").map((exam, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-blue-50 rounded-md px-3 py-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span className="text-sm font-medium text-gray-800">
                        {exam.trim()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case "list":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {examsParsed.data.map((exam, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-3 border border-blue-200 hover:border-blue-400 hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookOpenCheck className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-gray-800">
                    {exam}
                  </span>
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return (
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-gray-700 leading-relaxed">
              {examsParsed.data}
            </p>
          </div>
        );
    }
  };

  return (
    <div className="mb-5 rounded-md bg-white p-4 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
          <BookOpenCheck className="w-5 h-5 text-white" />
        </div>
        <h3 data-aos="fade-right" className="text-lg font-bold">
          <span className="text-[var(--active-color)]">Exams</span> for Admission
        </h3>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-200">
        <div className="flex items-start gap-2 mb-3">
          <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-1 flex-shrink-0" />
          <p className="text-sm text-gray-700 font-medium">
            Check the entrance exams accepted for admission to various programs
          </p>
        </div>

        {renderExamsContent()}
      </div>

      {/* Additional Info Badge */}
      <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
        <Award className="w-4 h-4 text-indigo-600" />
        <span>Prepare for the required entrance exams to secure your admission</span>
      </div>
    </div>
  );
};

export default ExamsForAdmissionSection;
