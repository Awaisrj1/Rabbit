import { Link } from "react-router-dom";
import mensCollection from "../../assets/mens-collection.webp";
import WomensCollection from "../../assets/womens-collection.webp";

const GenderCollectionSection = () => {
  return (
    <section className="py-16 px-4 lg:px-6 xl:px-8 2xl:px-0">
      <div className="container flex flex-col md:flex-row mx-auto gap-8">
        {/* Women's collection */}
        <div className="relative flex-1">
          <img
            src={WomensCollection}
            alt="Women's Collection"
            className="w-full h-87.5 sm:h-112.5 md:h-125 lg:h-137.5 xl:h-162.5 object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-white/90 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Women's Collection
            </h2>
            <Link
              to="/collection/all?gender=Women"
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>
        {/* Men's Collection */}
        <div className="relative flex-1">
          <img
            src={mensCollection}
            alt="Women's Collection"
            className="w-full h-87.5 sm:h-112.5 md:h-125 lg:h-137.5 xl:h-162.5 object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-white/90 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Men's Collection
            </h2>
            <Link
              to="/collection/all?gender=Men"
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenderCollectionSection;
