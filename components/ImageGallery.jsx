"use client";
import { removeDoubleQuotes } from "@/app/helperFuncions";
import { useState } from "react";
import ImageViewModal from "./MajorComponents/ImageViewModal";

const ImageGallery = ({ data }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeImageUrl, setActiveImageUrl] = useState(null);

  const images = Array.isArray(data) ? data : [];
  
  // Clean image URLs
  const cleanedImages = images.map(img => removeDoubleQuotes(img));

  const openModal = (imageUrl) => {
    setActiveImageUrl(imageUrl);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setActiveImageUrl(null);
  };

  return (
    <>
      <div data-aos="fade-up" className="md:columns-3">
        {cleanedImages.map((imageUrl, index) => (
          <img
            loading="lazy"
            key={index}
            src={imageUrl}
            alt={`gallery ${index + 1}`}
            className="w-full mb-4 shadow-lg rounded-lg cursor-pointer hover:opacity-90 transition-opacity duration-200 hover:scale-[1.02] transform"
            onClick={() => openModal(imageUrl)}
          />
        ))}
      </div>

      {/* Image View Modal */}
      <ImageViewModal
        isOpen={isModalOpen}
        onClose={closeModal}
        images={cleanedImages}
        activeImageUrl={activeImageUrl}
      />
    </>
  );
};

export default ImageGallery;
