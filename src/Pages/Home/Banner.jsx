import { useEffect, useState } from "react";

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Banner content
  const bannerData = [
    {
      title: "Power Up Your World",
      subtitle: "Premium quality batteries for all your devices",
      description: "Get up to 40% longer battery life with our advanced technology",
      buttonText: "Shop Now",
      buttonLink: "#",
      image:
        "https://images.unsplash.com/photo-1605244863941-3a3ed921c557?auto=format&fit=crop&w=1470&q=80",
      bgGradient: "bg-gradient-to-r from-blue-900/80 to-blue-700/70",
      textColor: "text-white",
    },
    {
      title: "Summer Power Sale",
      subtitle: "Massive discounts on all power solutions",
      description: "Up to 30% off on selected items - limited time only",
      buttonText: "View Deals",
      buttonLink: "#",
      image:
        "https://images.unsplash.com/photo-1603712610494-7e283430c4da?auto=format&fit=crop&w=1470&q=80",
      bgGradient: "bg-gradient-to-r from-amber-600/80 to-orange-500/70",
      textColor: "text-white",
    },
    {
      title: "Eco-Friendly Power",
      subtitle: "Sustainable battery solutions",
      description: "Rechargeable batteries that last longer and reduce waste",
      buttonText: "Learn More",
      buttonLink: "#",
      image:
        "https://images.unsplash.com/photo-1586133697101-5b5c0f133b56?auto=format&fit=crop&w=1470&q=80",
      bgGradient: "bg-gradient-to-r from-emerald-700/80 to-green-600/70",
      textColor: "text-white",
    },
  ];

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerData.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [bannerData.length]);

  return (
    <div className="relative w-full h-[280px] mx-auto overflow-hidden">
      {/* Slides */}
      {bannerData.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 ${slide.bgGradient}`} />
          </div>

          {/* Content */}
          <div className="relative z-10 flex items-center h-full px-6 sm:px-12 lg:px-24">
            <div className="max-w-2xl">
              <h1
                className={`text-3xl sm:text-4xl md:text-6xl font-bold mb-4 ${slide.textColor}`}
              >
                {slide.title}
              </h1>
              <h2
                className={`text-lg sm:text-xl md:text-2xl mb-4 ${slide.textColor}`}
              >
                {slide.subtitle}
              </h2>
              <p
                className={`text-base sm:text-lg mb-6 ${slide.textColor}`}
              >
                {slide.description}
              </p>
              <a
                href={slide.buttonLink}
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-6 rounded-full shadow-md transition-transform duration-300 hover:scale-105"
              >
                {slide.buttonText}
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3 z-20">
        {bannerData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentSlide === index
                ? "bg-white scale-125"
                : "bg-white/60 hover:bg-white"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Offer badge (optional) */}
      <div className="absolute top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-lg shadow-md z-20 animate-bounce">
        <span className="font-bold">30% OFF</span>
      </div>
    </div>
  );
};

export default Banner;
