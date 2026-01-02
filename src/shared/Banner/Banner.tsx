import React from 'react';
import Image from 'next/image';
import { antic } from '@/utility/font';

interface props {
  image: string;
  title: string;
  desc: string;
  placeholderImage: string;
}
const Banner = ({ title, image, placeholderImage, desc }: props) => {
  return (
    <div className="relative h-[600px] overflow-hidden">
      <Image
        src={image || placeholderImage}
        alt={title}
        className="w-full h-full object-cover"
        width={1000}
        height={700}
        priority
      />
      <div className="absolute inset-0 bg-black/40" />
      {title && desc && (
        <div className="w-full items-center px-8 h-full flex flex-col justify-center absolute inset-0">
          <h1
            className={`${antic.className} lg:text-6xl text-4xl font-bold mb-6 text-white leading-tight text-center`}
          >
            {title}
          </h1>
          <p className="lg:text-xl text-lg text-white/90 font-light text-center max-w-2xl">
            {desc}
          </p>
        </div>
      )}
    </div>
  );
};

export default Banner;
