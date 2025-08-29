const Salesitems = () => {
  const salesItems = [
    {
      id: 1,
      title: "Wholesale Pricing",
      description: "Special discounted rates for businesses and bulk orders. Get up to 40% off on large quantity purchases.",
      icon: "📦",
      buttonText: "Request Quote",
      features: ["Minimum order: 50 units", "Volume discounts", "Dedicated account manager", "Custom packaging available"],
      gradient: "from-blue-500 to-blue-700"
    },
    {
      id: 2,
      title: "Battery Recycling",
      description: "Responsibly dispose of your old batteries with our eco-friendly recycling program. Get credit towards new purchases!",
      icon: "♻️",
      buttonText: "Learn More",
      features: ["Free shipping labels", "Environmental compliance", "Data destruction services", "Certificate of recycling"],
      gradient: "from-green-500 to-green-700"
    },
    {
      id: 3,
      title: "Battery Subscription",
      description: "Never run out of power again with our convenient battery subscription service. Regular deliveries at discounted rates.",
      icon: "🔄",
      buttonText: "Subscribe Now",
      features: ["Flexible delivery schedules", "15% subscription discount", "Pause or cancel anytime", "Free priority shipping"],
      gradient: "from-purple-500 to-purple-700"
    },
    {
      id: 4,
      title: "Corporate Gifting",
      description: "Impress clients and reward employees with custom battery gift sets. Branded packaging available.",
      icon: "🎁",
      buttonText: "Explore Options",
      features: ["Custom branding", "Gift messaging", "Bulk discounts", "Express shipping"],
      gradient: "from-amber-500 to-amber-700"
    },
    {
      id: 5,
      title: "Emergency Supply",
      description: "24/7 emergency battery delivery for businesses that can't afford downtime. Available in most metropolitan areas.",
      icon: "🚨",
      buttonText: "Emergency Contact",
      features: ["2-hour delivery option", "24/7 support line", "Critical business priority", "No after-hours surcharge"],
      gradient: "from-red-500 to-red-700"
    },
    {
      id: 6,
      title: "Battery Testing",
      description: "Professional battery testing and diagnostics services to optimize your power management strategy.",
      icon: "🔍",
      buttonText: "Schedule Test",
      features: ["On-site testing available", "Detailed performance reports", "Replacement recommendations", "Preventative maintenance"],
      gradient: "from-indigo-500 to-indigo-700"
    }
  ];

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Special Services & Programs
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Beyond just batteries - we offer comprehensive power solutions for homes and businesses
          </p>
        </div>

        {/* Sales Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {salesItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col"
            >
              {/* Icon Header with Gradient */}
              <div className={`bg-gradient-to-r ${item.gradient} h-32 flex items-center justify-center`}>
                <span className="text-5xl">{item.icon}</span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{item.description}</p>

                {/* Features List */}
                <ul className="mb-6 space-y-2">
                  {item.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <button
                  className={`w-full mt-auto bg-gradient-to-r ${item.gradient} hover:opacity-90 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105`}
                >
                  {item.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="px-6 py-12 md:p-12 md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold text-white">Need a Custom Solution?</h3>
              <p className="mt-2 text-blue-100 max-w-2xl">
                Our power experts can design a tailored battery solution for your specific needs, whether for home, business, or industrial use.
              </p>
            </div>
            <div className="mt-8 md:mt-0 md:flex-shrink-0">
              <button className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-blue-50 transition-colors duration-300">
                Contact Our Experts
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Salesitems;
