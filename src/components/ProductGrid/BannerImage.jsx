
import React from 'react';

const BannerImage = ({ banner, position = 'left' }) => {
  return (
    <a 
      href={banner.link} 
      className={`block relative overflow-hidden bg-gray-50 w-full h-[32.5rem] group ${
        position === 'right' ? 'ml-6' : ''
      }`}
    >
      <img
        src={banner.image}
        alt="Featured Product"
        className="w-full h-full object-cover transition-transform duration-300 "
      />
      <div className="absolute inset-0 bg-black/5 transition-colors"></div>
    </a>
  );
};

export default BannerImage;