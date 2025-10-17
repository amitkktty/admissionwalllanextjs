import { ClipboardList, ArrowRight, CheckCircle2 } from "lucide-react";
import { removeDoubleQuotes, sanitizeEditorHtml } from "../app/helperFuncions";

const AdmissionProcessSection = ({ collegeData }) => {
  const collegeName = removeDoubleQuotes(collegeData?.college_name) || "this College";
  const admissionProcess = collegeData?.admission_process;

  // If no data, don't render anything
  if (!admissionProcess || !removeDoubleQuotes(admissionProcess)) {
    return null;
  }

  return (
    <div className="mb-5 rounded-md bg-white p-4 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
          <ClipboardList className="w-5 h-5 text-white" />
        </div>
        <h3 data-aos="fade-right" className="text-lg font-bold">
          <span className="text-[var(--active-color)]">Admission</span> Process
        </h3>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border border-purple-200">
        <div className="flex items-start gap-2 mb-3">
          <ArrowRight className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" />
          <p className="text-sm text-gray-700 font-medium">
            Step-by-step admission process for {collegeName}
          </p>
        </div>
        
        <div
          className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900 prose-ol:list-decimal prose-ul:list-disc"
          dangerouslySetInnerHTML={{
            __html: sanitizeEditorHtml(admissionProcess),
          }}
        />
      </div>

      {/* Additional Badge */}
      <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
        <CheckCircle2 className="w-4 h-4 text-purple-600" />
        <span>Follow each step carefully to complete your admission successfully</span>
      </div>
    </div>
  );
};

export default AdmissionProcessSection;

