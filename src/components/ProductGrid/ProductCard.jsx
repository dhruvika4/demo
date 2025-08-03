import React, { useState } from 'react';
import ColorIcon from './ColorIcon';

const ProductCard = ({ product }) => {
  const [isImageHovered, setIsImageHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.selectedColor || 'gold');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleColorHover = (color) => {
    setSelectedColor(color);
  };

  const handleColorSelect = (color) => {
    setSelectedColor(color);
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation(); 
    setIsWishlisted(!isWishlisted);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const getProductImage = () => {
    if (product.images[selectedColor]) {
      return isImageHovered 
        ? product.images[selectedColor].hover 
        : product.images[selectedColor].primary;
    } else {
      return isImageHovered 
        ? product.images.hover 
        : product.images.primary;
    }
  };

  return (
    <div className="w-full group cursor-pointer pl-6">
      <div
        className="relative overflow-hidden bg-white shadow-sm h-[75%]"
        onMouseEnter={() => setIsImageHovered(true)}
        onMouseLeave={() => setIsImageHovered(false)}
      >
        <div className="absolute top-4 bg-black font-poppins font-medium text-white tracking-[0.09em] px-3 py-1 text-xs font-bold uppercase z-10">
          {product.discount}% OFF
        </div>

        <button
          className="absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors z-10"
          onClick={handleWishlistToggle}
        >
          <img
            src={isWishlisted ? "/Image/wishlist-mobile-filled.png" : "/Image/wishlist-mobile.png"}
            alt="Wishlist"
            className="w-[22px] h-5 transition-all duration-200"
          />
        </button>

        {imageError ? (
          <div className="flex items-center justify-center w-full h-full bg-gray-100 text-gray-500 text-sm px-4">
            Image not available
          </div>
        ) : (
          <img
            src={getProductImage()}
            alt={product.name}
            className="w-full h-full object-cover px-4 bg-[#F9F9F9]"
            onError={handleImageError}
          />
        )}
      </div>

      <div className="mt-4 space-y-2">
        <h3 className="m-0 font-poppins text-lg leading-7 tracking-widest font-medium uppercase break-words overflow-hidden whitespace-nowrap text-ellipsis cursor-pointer">
          {product.name}
        </h3>

        <div className="flex items-baseline space-x-2">
          <span className="text-lg font-poppins font-medium leading-7 tracking-widest text-[#c9c9c9] line-through">
            ${product.originalPrice}
          </span>
          <span className="text-lg font-poppins font-medium leading-7 tracking-widest text-[#18484f]">
            ${product.salePrice}
          </span>
          <span className="m-0 font-poppins font-normal text-xs leading-[1.125rem] tracking-widest text-[#18484f]">
            (setting only)
          </span>
        </div>

        <div className="flex gap-1.5 pt-1">
          {product.colors.map((color) => (
            <ColorIcon
              key={color}
              color={color}
              isSelected={selectedColor === color}
              onHover={handleColorHover}
              onColorSelect={handleColorSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;