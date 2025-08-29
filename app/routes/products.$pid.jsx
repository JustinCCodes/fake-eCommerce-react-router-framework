import { useLoaderData } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { formatToEuro } from "../utils/formatters.js";
import { productLoader } from "../loaders.js";
import HeaderIcons from "../utils/HeaderIcons";
import { Link } from "react-router";
import Button from "../components/Button.jsx";

export const loader = productLoader;

export const meta = ({ data }) => {
  const title = data?.product?.title || "Product";
  return [{ title: `Dev Shop | ${title}` }];
};

export default function Product() {
  const { product } = useLoaderData() || {};
  const { addToCart, cartItems } = useCart();

  if (!product) return <p className="text-center p-8">Product not found.</p>;

  return (
    <div className="container mx-auto p-4 lg:p-8">
      <div className="flex justify-end mb-6">
        <HeaderIcons cartItems={cartItems} />
      </div>

      <div className="flex flex-col lg:flex-row border-2 border-slate-700 rounded-3xl shadow-lg overflow-hidden">
        <figure className="lg:w-1/2 flex items-center justify-center bg-white p-8">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </figure>

        <div className="lg:w-1/2 flex flex-col p-8 bg-white">
          <h1 className="text-3xl font-bold text-black mb-4">
            {product.title}
          </h1>
          <p className="text-gray-800 mb-6 text-lg">{product.description}</p>

          <div className="flex items-center justify-between mt-auto">
            <span className="text-2xl font-semibold text-black">
              {formatToEuro(product.price)}
            </span>
            <Button
              onClick={() => addToCart(product)}
            >Add to Cart</Button>

          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <Link
          to="/"
          className="w-48 h-10 rounded-full text-black text-sm font-medium flex items-center justify-center border border-slate-700 transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40">Continue Shopping</Link>

      </div>
    </div>
  );
}
