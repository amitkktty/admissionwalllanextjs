/** @type {import('next').NextConfig} */
import  withBundleAnalyzer  from '@next/bundle-analyzer';

const nextConfig = {
  images: {
    domains: [
      "api.admissionwala.com",
      "images.pexels.com",
      process.env.NEXT_IMAGE_HOST,

      // googleusercontent.com
      "lh5.googleusercontent.com",
      "lh3.googleusercontent.com",
      "lh4.googleusercontent.com",
      "lh6.googleusercontent.com",
      "lh7.googleusercontent.com",
      "lh8.googleusercontent.com",
      "lh9.googleusercontent.com",
      "lh10.googleusercontent.com",
      "lh11.googleusercontent.com",
      "lh12.googleusercontent.com",
      "lh13.googleusercontent.com",
      "lh14.googleusercontent.com",
      "lh15.googleusercontent.com",
      "lh16.googleusercontent.com",
      "lh17.googleusercontent.com",
      "lh18.googleusercontent.com",
      "lh19.googleusercontent.com",
      "lh20.googleusercontent.com",
      "lh21.googleusercontent.com",
      "lh22.googleusercontent.com",
      "lh23.googleusercontent.com",
      "lh24.googleusercontent.com",
      "lh25.googleusercontent.com",
      "lh26.googleusercontent.com",
      "lh27.googleusercontent.com",
      "lh28.googleusercontent.com",
      "lh29.googleusercontent.com",
      "lh30.googleusercontent.com",
      "lh31.googleusercontent.com",
      "lh32.googleusercontent.com",
      "lh33.googleusercontent.com",
      "lh34.googleusercontent.com",
      "lh35.googleusercontent.com",
      "lh36.googleusercontent.com",
    ],
  },
};

export default withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})(nextConfig);
