import React from "react";

const ImageGallery = ({data =[]}) => {
  console.log('imageArray', data);

  return (
    <div data-aos='fade-up' class="md:columns-3 ">
      {
        Array(9).fill(0).map((_, i) => (
            <img loading="lazy"  key={i} src={`/Others/Gallery/${i}.jfif`} alt={'gallery'+i} className="w-full mb-4 shadow-lg rounded-lg" />
        ))
      }
    </div>
  );
};

export default ImageGallery;
