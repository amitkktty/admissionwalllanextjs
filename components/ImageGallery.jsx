import { removeDoubleQuotes } from "@/app/helperFuncions";

const ImageGallery = ({data}) => {
  console.log('galleryData', data)
  let images = Array.isArray(data) ? data : [];

  console.log('galleryData85', images)
  return (
    <div data-aos='fade-up' class="md:columns-3 ">
      {
        images.map((item,index) => (
            <img loading="lazy"  key={index} src={removeDoubleQuotes(item)} alt={'gallery'+index} className="w-full mb-4 shadow-lg rounded-lg" />
        ))
      }
    </div>
  );
};

export default ImageGallery;
