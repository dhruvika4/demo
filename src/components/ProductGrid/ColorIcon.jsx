
import React from 'react';

const ColorIcon = ({ color, isSelected, onHover, onColorSelect }) => {
  const getColorImage = (color) => {
    switch (color) {
      case 'silver':
        return '/Image/silverColor.svg';
      case 'rose':
        return '/Image/roseColor.svg';
      case 'gold':
        return '/Image/goldColor.svg';
      default:
        return '/Image/silverColor.svg';
    }
  };

  return (
    <div
      className="relative cursor-pointer"
      style={{ 
        width: '26px',
        height: '26px',
        padding: '4px',
        cursor: 'pointer',
        opacity: isSelected ? 1 : 0.4,
        borderRadius: '50%'
      }}
      onMouseEnter={() => onHover(color)}
      onClick={() => onColorSelect && onColorSelect(color)}
    >
      <img 
        src={getColorImage(color)} 
        alt={`${color} color`}
        className="w-full h-full object-contain"
        style={{ 
          width: '18px', 
          height: '18px'
        }}
      />
    </div>
  );
};

export default ColorIcon;