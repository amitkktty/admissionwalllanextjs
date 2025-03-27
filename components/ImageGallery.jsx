import { removeDoubleQuotes } from "@/app/helperFuncions";

const ImageGallery = ({data}) => {
  console.log('galleryData', data)
  let images = Array.isArray(data) ? data : ['https://lh5.googleusercontent.com/p/AF1QipO7swGvAzY-_IudNbiE10wvxH0gvDCZeUQi52g-=s483-k-no', 'https://lh5.googleusercontent.com/p/AF1QipP2dBC630nhvPKDKqE6I6UEFJYvvrOTCAgXzrHT=s483-k-no', 'https://lh5.googleusercontent.com/p/AF1QipMapZXCvKoJtJLBC5bPQsekza_0MEsS43j6WS2f=w203-h152-k-no', 'https://lh5.googleusercontent.com/p/AF1QipOAqp3Yx5hGudqKD85TvXT3-xSH0Ye_c6JM4RCP=w203-h152-k-no'];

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
