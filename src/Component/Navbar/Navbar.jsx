import { useState, useEffect } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-gradient-to-r from-blue-900 to-blue-700'}`}>
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 py-2 text-center text-sm font-medium">
        🔋 Free shipping on orders over $50! Use code: <span className="font-bold tracking-wide">POWERUP25</span>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-2 rounded-lg shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <span className={`text-xl font-bold ${isScrolled ? 'text-blue-800' : 'text-white'}`}>PowerCell</span>
              <p className={`text-xs ${isScrolled ? 'text-gray-500' : 'text-blue-100'} -mt-1`}>Powering Life Everywhere</p>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {["Home", "Business Solutions", "Support", "About Us"].map((item) => (
              <a
                key={item}
                href="#"
                className={`font-medium transition-all duration-200 hover:scale-105 ${isScrolled ? 'text-gray-700 hover:text-blue-700' : 'text-white hover:text-yellow-300'} relative group`}
              >
                {item}
                <span className={`absolute left-0 -bottom-1 w-0 h-0.5 transition-all group-hover:w-full ${isScrolled ? 'bg-blue-700' : 'bg-yellow-400'}`}></span>
              </a>
            ))}

            {/* Products Dropdown */}
            <div className="relative">
              <button
                className={`flex items-center font-medium transition-all duration-200 hover:scale-105 ${isScrolled ? 'text-gray-700 hover:text-blue-700' : 'text-white hover:text-yellow-300'}`}
                onMouseEnter={() => setIsProductsOpen(true)}
                onMouseLeave={() => setIsProductsOpen(false)}
              >
                Products
                <svg className="ml-1 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              {isProductsOpen && (
                <div
                  className="absolute mt-2 w-56 rounded-lg shadow-xl bg-white ring-1 ring-black ring-opacity-5 transform opacity-100 scale-100 transition-all duration-200"
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                >
                  <div className="py-2">
                    {[
                      { name: "Car Batteries", icon: "🚗" },
                      { name: "Laptop Batteries", icon: "💻" },
                      { name: "Phone Batteries", icon: "📱" },
                      { name: "Rechargeable AA/AAA", icon: "🔋" },
                      { name: "Power Banks", icon: "⚡" }
                    ].map((p) => (
                      <a
                        key={p.name}
                        href="#"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors duration-150"
                      >
                        <span className="mr-2 text-lg">{p.icon}</span>
                        {p.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-5">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search batteries..."
                className={`rounded-full py-2 px-4 text-sm w-40 focus:w-64 transition-all duration-300 focus:outline-none ${isScrolled ? 'bg-gray-100 focus:ring-2 focus:ring-blue-700' : 'bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-100 focus:ring-2 focus:ring-white'}`}
              />
              <svg className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zm-6 4a6 6 0 1110.89 3.476l4.82 4.82a1 1 0 01-1.42 1.42l-4.82-4.82A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>

            {/* User */}
            <button className={`p-2 rounded-full hover:bg-opacity-10 transition-all duration-200 hover:scale-110 ${isScrolled ? 'text-gray-700 hover:text-blue-700 hover:bg-blue-100' : 'text-white hover:bg-white'}`}>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Cart */}
            <button className={`p-2 rounded-full hover:bg-opacity-10 transition-all duration-200 hover:scale-110 relative ${isScrolled ? 'text-gray-700 hover:text-blue-700 hover:bg-blue-100' : 'text-white hover:bg-white'}`}>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2.3 2.3c-.63.63-.18 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4m-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm">
                3
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {isMenuOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-xl rounded-b-lg">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {["Home", "Business Solutions", "Support", "About Us"].map((item) => (
              <a
                key={item}
                href="#"
                className="block py-2 text-gray-700 hover:text-blue-700 font-medium border-b border-gray-100"
              >
                {item}
              </a>
            ))}
            
            {/* Mobile Products Accordion */}
            <div className="pt-2 pb-2 border-b border-gray-100">
              <button
                className="flex items-center justify-between w-full py-2 text-gray-700 font-medium"
                onClick={() => setIsProductsOpen(!isProductsOpen)}
              >
                <span>Products</span>
                <svg 
                  className={`h-5 w-5 transform transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              
              {isProductsOpen && (
                <div className="pl-4 mt-2 space-y-3">
                  {[
                    { name: "Car Batteries", icon: "🚗" },
                    { name: "Laptop Batteries", icon: "💻" },
                    { name: "Phone Batteries", icon: "📱" },
                    { name: "Rechargeable AA/AAA", icon: "🔋" },
                    { name: "Power Banks", icon: "⚡" }
                  ].map((p) => (
                    <a
                      key={p.name}
                      href="#"
                      className="flex items-center py-2 text-sm text-gray-600 hover:text-blue-700"
                    >
                      <span className="mr-2 text-lg">{p.icon}</span>
                      {p.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
            <div className="pt-3">
              <input
                type="text"
                placeholder="Search batteries..."
                className="w-full bg-gray-100 rounded-full py-2 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;