'use client';

import React from 'react';

const BannerVideo = ({ banner }: { banner: string }) => {
  const extractVideoId = (url: string): string => {
    const match = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/
    );
    return match ? match[1] : '';
  };

  const videoId = extractVideoId(banner);

  const embedUrl =
    `https://www.youtube-nocookie.com/embed/${videoId}?` +
    'autoplay=1&' +
    'mute=1&' +
    'loop=1&' +
    'controls=0&' +
    'showinfo=0&' +
    'rel=0&' +
    'iv_load_policy=3&' +
    'cc_load_policy=0&' +
    'disablekb=1&' +
    'fs=0&' +
    'modestbranding=1&' +
    'playsinline=1&' +
    `playlist=${videoId}`;

  return (
    <div className="relative w-full max-md:h-[70dvh] max-sm:h-[45dvh] h-[100dvh] overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <iframe
          src={embedUrl}
          className="absolute inset-0"
          style={{
            width: '100vw',
            height: '56.25vw', // 16:9 aspect ratio
            minHeight: '100%',
            minWidth: '177.78vh', // 16:9 aspect ratio
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            border: 'none',
          }}
          allow="autoplay; encrypted-media"
          title="Background Video"
        />
      </div>
    </div>
  );
};

export default BannerVideo;
