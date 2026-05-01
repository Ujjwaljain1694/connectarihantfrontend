import React from 'react';

const ProductBox = () => {
  const products = [
    { name: 'Official Website', link: '#' },
    { name: 'Demat your MF Units', link: '#' },
    { name: 'Insta Options', link: '#' },
    { name: 'Trade Bridge', link: '#' },
    { name: 'Value Stocks', link: '#' },
    { name: 'Stock Stack', link: '#' }
  ];

  return (
    <div className="bg-white">
      {/* Main Container */}
      <div className="px-8 pt-4 pb-0 max-w-[1600px] mx-auto">
        {/* Title */}
        <h2 className="text-lg font-bold text-gray-900 mb-6">
          Arihant Product
        </h2>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {products.map((product, index) => (
            <a
              key={index}
              href={product.link}
              className="text-green-600 hover:text-green-700 font-medium text-sm transition-colors"
            >
              {product.name}
            </a>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200"></div>
    </div>
  );
};

export default ProductBox;
