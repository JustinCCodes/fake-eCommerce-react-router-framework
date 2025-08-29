import { useCart } from "../hooks/useCart";
import CartTable from "../features/cart/CartTable";
import { Link } from "react-router";

export const meta = () => {
  return [{ title: "Dev Shop | Your Cart" }];
};

export default function CartPage() {
  const { cartItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto p-8 text-center">
        <h1 className="text-3xl font-bold mb-10 mt-20 text-black">
          Your Cart is empty
        </h1>
        <Link
          to="/"
          className="
            w-48 h-10 mx-auto rounded-full text-black text-sm font-medium
            inline-flex items-center justify-center border border-slate-700
            transition-all duration-300 ease-out
            hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40
          "
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 lg:p-8">
      <h1 className="text-3xl font-bold mb-8 text-black mt-20">
        Your Shopping Cart
      </h1>
      <CartTable />

      <div className="flex justify-end mt-8 gap-4">
        <Link
          to="/"
          className="
            w-48 h-10 rounded-full text-black text-sm font-medium
            flex items-center justify-center border border-slate-700
            transition-all duration-300 ease-out
            hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40
          "
        >
          Continue Shopping
        </Link>

        <button
          className="
          w-48 h-10 rounded-full text-black text-sm font-medium
          flex items-center justify-center border border-slate-700
          transition-all duration-300 ease-out
          hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40
        "
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
