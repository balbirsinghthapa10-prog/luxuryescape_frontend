import { antic } from '@/utility/font';
import React from 'react';
import Image from 'next/image';

interface props {
  images: string[];
  overview: string;
}

const OverView = ({ images, overview }: props) => {
  return (
    <div className="w-full">
      <h1
        className={`${antic.className} text-primary lg:text-5xl text-3xl lg:mb-8 mb-4`}
      >
        Overview
      </h1>
      <div className="flex lg:flex-row flex-col gap-8 text-justify w-full">
        <p className="lg:w-2/5 lg:text-base text-sm w-full">{overview}</p>

        {images && (
          <div className="lg:w-3/5 w-full flex gap-2">
            <div className="h-[400px] lg:w-1/3 w-full">
              <Image
                src={images[0]}
                alt="Image 1"
                height={1000}
                width={1000}
                className="object-cover h-full w-full rounded-sm"
              />
            </div>
            <div className="h-[400px] w-1/3 lg:flex hidden">
              <Image
                src={images[1]}
                alt="Image 1"
                height={1000}
                width={1000}
                className="object-cover h-full w-full rounded-sm"
              />
            </div>
            <div className="h-[400px] w-1/3 lg:flex hidden">
              <Image
                src={images[2]}
                alt="Image 3"
                height={1000}
                width={1000}
                className="object-cover h-full w-full rounded-sm"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OverView;
