import React from 'react';
import ReactPlayer from 'react-player';
import { removeDoubleQuotes } from '../app/helperFuncions';

const SingleVideoPlayer = ({ 
  videoUrl, 
  title = "Video", 
  thumbnail = null,
  height = "300px",
  showTitle = true,
  titleIcon = null,
  titleColor = "text-gray-900"
}) => {
  const cleanUrl = removeDoubleQuotes(videoUrl);

  // If no video URL, don't render anything
  if (!cleanUrl) {
    return null;
  }

  return (
    <div className="w-full bg-white rounded-lg overflow-hidden shadow-lg border border-gray-100">
      {showTitle && (
        <div className="flex items-center p-4 border-b border-gray-200">
          {titleIcon && <span className="mr-2">{titleIcon}</span>}
          <h3 className={`text-lg font-bold ${titleColor}`}>{title}</h3>
        </div>
      )}
      
      <div className="w-full" style={{ height }}>
        <ReactPlayer
          width="100%"
          height="100%"
          url={cleanUrl}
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
          light={thumbnail ? (
            <img
              src={thumbnail}
              className="w-full h-full object-cover"
              alt={title}
            />
          ) : undefined}
        />
      </div>
    </div>
  );
};

export default SingleVideoPlayer;

