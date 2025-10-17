import React, { useState } from 'react';
import { Play, ExternalLink, X } from 'lucide-react';
import ReactPlayer from 'react-player';

const VideoSection = ({ collegeData }) => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const videoData = [
    {
      title: "Placement Details",
      description: "Watch detailed placement information and statistics",
      url: collegeData?.placement_detail_video_link,
      icon: "💰",
      color: "bg-red-50 border-red-200 text-red-700"
    },
    {
      title: "Admission Process", 
      description: "Learn about the admission procedures and requirements",
      url: collegeData?.youtube_admission_process,
      icon: "📝",
      color: "bg-green-50 border-green-200 text-green-700"
    },
    {
      title: "College Fest",
      description: "Experience the vibrant cultural life and events",
      url: collegeData?.college_fest_video,
      icon: "🎭",
      color: "bg-purple-50 border-purple-200 text-purple-700"
    },
    {
      title: "Campus Tour",
      description: "Take a virtual tour of the beautiful campus",
      url: collegeData?.college_video_url,
      icon: "🏛️",
      color: "bg-blue-50 border-blue-200 text-blue-700"
    }
  ];

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedVideo(null);
  };

  // Filter out videos without URLs
  const availableVideos = videoData.filter(video => video.url);

  if (availableVideos.length === 0) {
    return null;
  }

  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-bold text-gray-900">College Videos</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableVideos.map((video, index) => (
            <div 
              key={index} 
              className={`${video.color} border-2 rounded-xl p-4 hover:shadow-lg transition-all duration-200 cursor-pointer group`}
              onClick={() => handleVideoClick(video)}
            >
              <div className="flex items-center space-x-4">
                <div className="text-3xl">{video.icon}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                    {video.title}
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">{video.description}</p>
                </div>
                <div className="flex space-x-2">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-200">
                    <Play className="w-5 h-5 text-gray-700" />
                  </div>
                  <a 
                    href={video.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <ExternalLink className="w-4 h-4 text-gray-700" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {showModal && selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">{selectedVideo.title}</h3>
              <button 
                onClick={closeModal}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            
            <div className="p-4">
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <ReactPlayer
                  width="100%"
                  height="100%"
                  url={selectedVideo.url}
                  controls
                  config={{
                    youtube: {
                      playerVars: { 
                        showinfo: 1,
                        rel: 0,
                        modestbranding: 1
                      }
                    }
                  }}
                />
              </div>
              
              <div className="mt-4">
                <p className="text-gray-600">{selectedVideo.description}</p>
                <div className="mt-4 flex space-x-3">
                  <a 
                    href={selectedVideo.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open in YouTube</span>
                  </a>
                  <button 
                    onClick={closeModal}
                    className="inline-flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>Close</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VideoSection;
