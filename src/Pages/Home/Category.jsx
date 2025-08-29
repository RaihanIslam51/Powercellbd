import { useState } from 'react';

const Category = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Battery categories data
  const categories = [
    { id: 'all', name: 'All Products', icon: '🔋' },
    { id: 'car', name: 'Car Batteries', icon: '🚗' },
    { id: 'laptop', name: 'Laptop Batteries', icon: '💻' },
    { id: 'phone', name: 'Phone Batteries', icon: '📱' },
    { id: 'rechargeable', name: 'Rechargeable AA/AAA', icon: '🔄' },
    { id: 'powerbank', name: 'Power Banks', icon: '⚡' },
    { id: 'specialty', name: 'Specialty Batteries', icon: '🔬' }
  ];

  // Battery products data
  const batteryProducts = [
    {
      id: 1,
      name: "Premium Car Battery - 60Ah",
      category: "car",
      price: 129.99,
      discountPrice: 99.99,
      rating: 4.8,
      reviewCount: 142,
      image: "https://images.unsplash.com/photo-1603712610494-7e283430c4da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
      features: ["60Ah Capacity", "Maintenance-Free", "2-Year Warranty"],
      isNew: true,
      isBestSeller: true
    },
    {
      id: 2,
      name: "Laptop Battery for MacBook Pro",
      category: "laptop",
      price: 89.99,
      rating: 4.5,
      reviewCount: 87,
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=842&q=80",
      features: ["Compatible with MacBook Pro", "High Capacity", "1-Year Warranty"],
      isBestSeller: true
    },
    {
      id: 3,
      name: "iPhone Battery Replacement Kit",
      category: "phone",
      price: 39.99,
      discountPrice: 29.99,
      rating: 4.3,
      reviewCount: 204,
      image: "https://images.unsplash.com/photo-1598327105854-c8674faddf74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
      features: ["Tools Included", "Easy Installation", "90-Day Warranty"],
      isNew: true
    },
    {
      id: 4,
      name: "Rechargeable AA Batteries (8-Pack)",
      category: "rechargeable",
      price: 24.99,
      rating: 4.7,
      reviewCount: 156,
      image: "https://images.unsplash.com/photo-1605244863941-3a3ed921c557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
      features: ["2400mAh", "Pre-charged", "1000+ Recharges"],
      isBestSeller: true
    },
    {
      id: 5,
      name: "10000mAh Power Bank",
      category: "powerbank",
      price: 49.99,
      discountPrice: 34.99,
      rating: 4.6,
      reviewCount: 189,
      image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
      features: ["Fast Charging", "Dual USB Ports", "LED Indicator"],
      isNew: true
    },
    {
      id: 6,
      name: "Watch Battery SR626SW",
      category: "specialty",
      price: 9.99,
      rating: 4.4,
      reviewCount: 76,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=799&q=80",
      features: ["Long Life", "Precise Voltage", "5-Pack"],
      isBestSeller: true
    },
    {
      id: 7,
      name: "Heavy-Duty Truck Battery",
      category: "car",
      price: 219.99,
      discountPrice: 189.99,
      rating: 4.9,
      reviewCount: 53,
      image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=825&q=80",
      features: ["850 CCA", "Heavy-Duty", "3-Year Warranty"]
    },
    {
      id: 8,
      name: "Universal Power Bank 20000mAh",
      category: "powerbank",
      price: 69.99,
      rating: 4.8,
      reviewCount: 231,
      image: "https://images.unsplash.com/photo-1597931757100-78e21482d42a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=825&q=80",
      features: ["20000mAh", "PD Fast Charge", "3 Outputs"],
      isNew: true,
      isBestSeller: true
    }
  ];

  // Filter products based on active category
  const filteredProducts = activeCategory === 'all' 
    ? batteryProducts 
    : batteryProducts.filter(product => product.category === activeCategory);

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Battery Categories</h2>
          <p className="mt-4 text-lg text-gray-600">Find the perfect power solution for all your devices</p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-5 py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === category.id 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 hover:bg-blue-100 shadow-md'}`}
            >
              <span className="text-xl mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Product Image */}
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-56 object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col space-y-2">
                  {product.isNew && (
                    <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">NEW</span>
                  )}
                  {product.isBestSeller && (
                    <span className="bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">BEST SELLER</span>
                  )}
                </div>
                
                {/* Discount Badge */}
                {product.discountPrice && (
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    SAVE ${(product.price - product.discountPrice).toFixed(2)}
                  </span>
                )}
              </div>

              {/* Product Details */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                
                {/* Features List */}
                <ul className="text-sm text-gray-600 mb-4">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center mb-1">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'stroke-current'}`} viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">({product.reviewCount})</span>
                </div>
                
                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    {product.discountPrice ? (
                      <>
                        <span className="text-2xl font-bold text-gray-900">${product.discountPrice}</span>
                        <span className="ml-2 text-sm text-gray-500 line-through">${product.price}</span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                    )}
                  </div>
                  
                  {/* Add to Cart Button */}
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 flex items-center">
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                    </svg>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-full transition-all duration-300">
            View All Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default Category;