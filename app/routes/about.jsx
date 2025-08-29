import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="mt-20 bg-white flex flex-col items-center py-16 px-4">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-4xl font-bold mb-6 text-black">About Us</h1>

        <p className="text-gray-800 mb-6 text-lg">
          Welcome to Dev Shop, your destination for timeless fashion and elegant
          jewelry. We believe in simplicity, sophistication, and quality
          craftsmanship.
        </p>

        <p className="text-gray-800 mb-6 text-lg">
          Our collection features handpicked clothing and accessories designed
          to complement your unique style. From casual essentials to statement
          pieces, every item is curated with care to bring out the best in you.
        </p>

        <p className="text-gray-800 mb-8 text-lg">
          At Dev Shop, we are passionate about sustainable fashion and making
          every purchase meaningful. Our goal is to help you feel confident,
          stylish, and empowered.
        </p>

        <div className="flex justify-center space-x-6 mt-6">
          <Link
            to="/"
            className="w-48 h-10 rounded-full text-black text-sm font-medium flex items-center justify-center border border-slate-700 transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40"
          >
            Shop Now
          </Link>
          <Link
            to="/contact"
            className="w-48 h-10 rounded-full text-black text-sm font-medium flex items-center justify-center border border-slate-700 transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
