import { Search, FileQuestion } from "lucide-react";

const NoResultFound = ({ query }) => {
  return (
    <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
      <div className="relative mb-4">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
          <Search className="w-10 h-10 text-gray-400" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
          <FileQuestion className="w-5 h-5 text-red-500" />
        </div>
      </div>
      
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        No Results Found
      </h3>
      
      {query && (
        <p className="text-sm text-gray-600 mb-4">
          We couldn&apos;t find any results for <span className="font-semibold text-gray-800">&quot;{query}&quot;</span>
        </p>
      )}
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md">
        <p className="text-xs text-gray-700 font-medium mb-2">💡 Search Tips:</p>
        <ul className="text-xs text-gray-600 space-y-1 text-left">
          <li>• Check your spelling</li>
          <li>• Try different keywords</li>
          <li>• Use more general terms</li>
          <li>• Search for college, course, or exam names</li>
        </ul>
      </div>
    </div>
  );
};

export default NoResultFound;