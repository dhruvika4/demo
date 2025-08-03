import React from 'react';
import ProductCard from './ProductCard';
import BannerImage from './BannerImage';
import { products, bannerImages } from '../../data/products';

const JewelryProductGrid = () => {
  const createRows = () => {
    const rows = [];
    let productIndex = 0;
    let bannerIndex = 0;
    let rowNumber = 1;

    while (productIndex < products.length || bannerIndex < bannerImages.length) {
      if (rowNumber % 2 === 1) {
        const row = {
          type: 'odd',
          banner: bannerIndex < bannerImages.length ? bannerImages[bannerIndex++] : null,
          products: []
        };
        
        if (productIndex < products.length) row.products.push(products[productIndex++]);
        if (productIndex < products.length) row.products.push(products[productIndex++]);
        
        rows.push(row);
      } else {
        const row = {
          type: 'even',
          banner: bannerIndex < bannerImages.length ? bannerImages[bannerIndex++] : null,
          products: []
        };
        
        if (productIndex < products.length) row.products.push(products[productIndex++]);
        if (productIndex < products.length) row.products.push(products[productIndex++]);
        
        rows.push(row);
      }
      rowNumber++;
    }
    return rows;
  };

  const rows = createRows();

  return (
    <div id="products" className="">
      <div>
        {rows.map((row, rowIndex) => (
          <div 
            key={rowIndex} 
            className={`flex flex-col lg:flex-row ${rowIndex === 0 ? '' : 'mt-20'} ${row.type === 'odd' ? 'lg:pr-[10%] lg:pl-0 lg:-ml-6' : 'lg:pl-[10%] lg:pr-0 lg:-mr-6'}`}
          >
            {row.type === 'odd' ? (
              <>
                {row.banner && (
                  <div className="w-full lg:w-2/5 mb-6">
                    <BannerImage banner={row.banner} />
                  </div>
                )}
                <div className="w-full lg:w-[85%] grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                  {row.products.map((product, productIndex) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="w-full lg:w-[85%] grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mb-6 lg:mb-0">
                  {row.products.map((product, productIndex) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {row.banner && (
                  <div className="w-full lg:w-2/5">
                    <BannerImage banner={row.banner} position="right" />
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default JewelryProductGrid;
