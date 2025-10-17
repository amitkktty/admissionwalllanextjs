import { Award, CheckCircle, Star, TrendingUp, Users } from "lucide-react";
import {
  parseStringIntoArray,
  removeDoubleQuotes,
  sanitizeEditorHtml,
} from "../app/helperFuncions";

const WhyTakeAdmissionSection = ({ collegeData }) => {
  const collegeName =
    removeDoubleQuotes(collegeData?.college_name) || "this College";
  const whyTakeAdmission = collegeData?.why_to_take_admission;
  // If no data, don't render anything
  if (!whyTakeAdmission) {
    return null;
  }

  // Parse the data
  let reasonsList = [];

  try {
    reasonsList = parseStringIntoArray(whyTakeAdmission);

    // Debug log in development
    if (process.env.NODE_ENV === "development") {
      console.log("🔍 Why Take Admission Data:", {
        original: whyTakeAdmission,
        parsed: reasonsList,
        isArray: Array.isArray(reasonsList),
        length: reasonsList.length,
      });
    }
  } catch (error) {
    console.error("Error parsing why_to_take_admission:", error);
    reasonsList = [];
  }

  // Icons array for variety
  const icons = [Star, Award, TrendingUp, Users, CheckCircle];

  return (
    <div className="mb-5 bg-white px-2 py-3 rounded-lg shadow-sm border border-gray-100">
      <h3
        data-aos="fade-right"
        className="text-lg font-bold flex items-center mb-4"
      >
        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
        Why Choose{" "}
        <span className="text-[var(--active-color)] ml-1">{collegeName}</span>?
      </h3>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
        {Array.isArray(reasonsList) && reasonsList.length > 0 ? (
          <ul className="space-y-4">
            {reasonsList.map((reason, index) => {
              const IconComponent = icons[index % icons.length];
              // Handle if reason is an object or string
              const reasonText =
                typeof reason === "string"
                  ? reason
                  : reason?.text || reason?.title || JSON.stringify(reason);

              return (
                <li
                  key={index}
                  className="flex items-start space-x-3 group hover:bg-white/50 p-2 rounded-lg transition-all duration-200"
                >
                  <div className="mt-0.5 flex-shrink-0">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComponent className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-gray-700 leading-relaxed font-medium">
                      {reasonText}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : whyTakeAdmission && typeof whyTakeAdmission === "string" ? (
          // Fallback to HTML rendering if not an array
          <div
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{
              __html: sanitizeEditorHtml(whyTakeAdmission),
            }}
          />
        ) : (
          <p className="text-gray-500 text-center text-sm">
            Information will be updated soon.
          </p>
        )}
      </div>

      {/* Additional Info Badge */}
      {Array.isArray(reasonsList) && reasonsList.length > 0 && (
        <div className="mt-3 flex justify-end">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            {reasonsList.length} Key Highlights
          </span>
        </div>
      )}
    </div>
  );
};

export default WhyTakeAdmissionSection;
