import { FileText, AlertCircle, ClipboardCheck } from "lucide-react";
import { removeDoubleQuotes } from "../app/helperFuncions";
import DOMPurify from "dompurify";

const DocumentsRequiredSection = ({ collegeData }) => {
  const collegeName = removeDoubleQuotes(collegeData?.college_name) || "this College";
  const documentsRequired = collegeData?.document_required;

  // If no data, don't render anything
  if (!documentsRequired || !removeDoubleQuotes(documentsRequired)) {
    return null;
  }

  // Safely sanitize HTML content
  const safeHtml = DOMPurify.sanitize(documentsRequired);

  return (
    <div className="mb-5 rounded-md bg-white p-4 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <h3 data-aos="fade-right" className="text-lg font-bold">
          <span className="text-[var(--active-color)]">Documents</span> Required For Admission
        </h3>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 border border-orange-200">
        <div className="flex items-start gap-2 mb-3">
          <AlertCircle className="w-4 h-4 text-orange-600 mt-1 flex-shrink-0" />
          <p className="text-sm text-gray-700 font-medium">
            Please ensure you have all required documents ready before starting the admission process for {collegeName}
          </p>
        </div>
        
        <div
          className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900"
          dangerouslySetInnerHTML={{
            __html: safeHtml,
          }}
        />
      </div>

      {/* Additional Badge */}
      <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
        <ClipboardCheck className="w-4 h-4 text-orange-600" />
        <span>Keep both original and photocopies of all documents</span>
      </div>
    </div>
  );
};

export default DocumentsRequiredSection;

