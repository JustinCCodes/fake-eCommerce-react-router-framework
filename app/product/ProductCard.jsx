import { useCart } from "../hooks/useCart";
import { formatToEuro } from "../utils/formatters";
import { Link } from "react-router";

export default function ProductCard({ product }) {
  const { cartItems, addToCart } = useCart();
  const itemInCart = cartItems.find((item) => item.id === product.id);

  return (
    <div className="card border-2 border-slate-700 rounded-4xl flex flex-col transition-all duration-300 ease-in-out">
      <Link to={`/products/${product.id}`}>
        <figure className="p-6 aspect-square flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        </figure>
      </Link>
      <div className="card-body items-center text-center flex flex-col flex-grow">
        <Link to={`/products/${product.id}`}>
          <div className="flex-grow flex items-center justify-center">
            <h2 className="card-title text-black">{product.title}</h2>
          </div>
        </Link>
        <div className="mt-auto w-full">
          <p className="whitespace-nowrap text-blue-400">
            Price: {formatToEuro(product.price)}
          </p>
          <div className="card-actions w-full mt-3 flex justify-center">
            {itemInCart ? (
              <div className="w-35 h-10 border border-slate-700 rounded-full text-black text-sm transition flex items-center justify-center">
                In Shopping Cart
              </div>
            ) : (
              <button
                onClick={() => addToCart(product)}
                className="w-1/2 h-10 rounded-full bg-slate-500 text-white text-sm hover:bg-slate-300 transition"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
