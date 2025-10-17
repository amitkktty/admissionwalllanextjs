'use client';

import Link from 'next/link';
import React from 'react';

const VisualStorySection = ({ visualStory }) => {
  return (
    <section className="py-10 px-5 bg-gray-100">
      {/* Story Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          {visualStory.title}
        </h1>
        <p className="text-gray-600 text-lg">{visualStory.description}</p>
      </div>

      {/* Story Sections */}
      <div className="space-y-10">
        {visualStory.sections.map((section) => (
          <div
            key={section.id}
            className="bg-white rounded-lg shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <div className="relative">
              {/* Image/Video */}
              {section.video ? (
                <video
                  src={section.video}
                  controls
                  className="w-full h-full object-cover rounded-t-lg md:rounded-none md:rounded-l-lg"
                />
              ) : (
                <img loading="lazy"
                  src={section.image}
                  alt={section.title}
                  className="w-full h-full object-cover rounded-t-lg md:rounded-none md:rounded-l-lg"
                />
              )}
              <div className="absolute top-2 left-2 bg-[rgba(0,0,0,0.6)] text-white px-3 py-1 rounded">
                Section {section.id}
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {section.title}
              </h2>
              <h3 className="text-lg text-gray-500 mb-4">{section.subtitle}</h3>
              <p className="text-gray-600 mb-4">{section.content}</p>

              {/* CTA Button (Optional) */}
              {visualStory.callToAction && section.id === visualStory.sections.length && (
                <Link
                  href={visualStory.callToAction.link}
                  className="inline-block px-6 py-3 bg-blue-600 text-white font-medium text-sm rounded-lg shadow hover:bg-blue-700 transition"
                >
                  {visualStory.callToAction.text}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VisualStorySection;
