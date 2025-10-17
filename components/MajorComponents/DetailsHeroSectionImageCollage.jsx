const DetailsHeroSectionImageCollage = ({data,className}) => {
  let images = Array.isArray(data) ? data : [];
  return (
    <div className={className}>
      <div className="flex w-fit min-w-[16rem] mr-[10rem]  min-h-[19rem]  flex-col items-center justify-center ">
        <div className="relative">
          <div className="relative border border-white flex size-44 rotate-45 transform items-center justify-center overflow-hidden rounded-md bg-bg-[var(--active-color)] shadow-lg">
            <img
              src={images[0] || 'https://lh5.googleusercontent.com/p/AF1QipOAqp3Yx5hGudqKD85TvXT3-xSH0Ye_c6JM4RCP=w203-h152-k-no'}
              alt="img-0"
              className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
            />
          </div>

          <div className="absolute -top-9 -right-24">
            <div className="flex border border-white relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-[var(--green-color)] ">
              <img
              src={images[1] || 'https://lh5.googleusercontent.com/p/AF1QipOAqp3Yx5hGudqKD85TvXT3-xSH0Ye_c6JM4RCP=w203-h152-k-no'}

                alt="img-1"
                className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
              />
            </div>
          </div>
          <div className="absolute top-10 -right-[170px]">
            <div className="flex border border-white relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-[var(--green-color)] ">
              <img
              src={images[2] || 'https://lh5.googleusercontent.com/p/AF1QipOAqp3Yx5hGudqKD85TvXT3-xSH0Ye_c6JM4RCP=w203-h152-k-no'}

                alt="img-2"
                className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
              />
            </div>
          </div>
          <div className="absolute -right-[92px] -bottom-9">
            <div className="flex border border-white relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-[var(--green-color)] ">
              <img
              src={images[3] || 'https://lh5.googleusercontent.com/p/AF1QipOAqp3Yx5hGudqKD85TvXT3-xSH0Ye_c6JM4RCP=w203-h152-k-no'}

                alt="img-3"
                className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsHeroSectionImageCollage;
