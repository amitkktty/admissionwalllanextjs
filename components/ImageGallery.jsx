import { parseStringIntoArray, removeDoubleQuotes } from "@/app/helperFuncions";

const ImageGallery = ({ data }) => {
  let images = parseStringIntoArray(data);
  return (
    <div data-aos="fade-up" class="md:columns-3 ">
      {Array.isArray(images) && images.map((item, index) => (
        <img
          loading="lazy"
          key={index}
          src={removeDoubleQuotes(item)}
          alt={"gallery" + index}
          className="w-full mb-4 shadow-lg rounded-lg"
        />
      ))}
    </div>
  );
};

export default ImageGallery;
