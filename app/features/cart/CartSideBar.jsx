import { useCart } from "../../hooks/useCart";
import { calculateTotalPrice } from "../../utils/cartUtils";
import { formatToEuro } from "../../utils/formatters";
import { useLocation } from "react-router";
import { Link } from "react-router";
import QuantityControl from "./QuantityControl";

const CartSideBar = () => {
  const { cartItems, isCartOpen, updateQuantity } = useCart();
  const location = useLocation();

  const totalPrice = calculateTotalPrice(cartItems);

  if (location.pathname !== "/") {
    return null;
  }

  return (
    <aside
      className={`fixed top-0 right-0 h-full bg-white transition-all duration-300 ease-in-out flex flex-col border-l border-black ${
        isCartOpen ? "w-80" : "w-0 overflow-hidden"
      }`}
    >
      <div className="text-center pt-4">
        <h2 className="text-black text-3xl font-caesardressing mb-2">
          Subtotal
        </h2>
        <p className="text-red-400 mb-5 font-bold text-xl">
          {formatToEuro(totalPrice)}
        </p>
      </div>
      <div className="pb-4 pr-4 pl-4 pt-2">
        <Link
          to="/cart"
          className="relative w-full h-10 rounded-full text-black text-sm font-medium
           flex items-center justify-center border border-black
           overflow-hidden transition-all duration-300 ease-out
           hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40"
        >
          <span className="relative z-10">Shopping Cart</span>
          <span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent
                 -translate-x-full hover:translate-x-full transition-transform duration-700 ease-in-out"
          ></span>
        </Link>
        <div className="mx-auto mt-12 w-62 border-b-2 border-black" />
      </div>
      <div className="flex-grow overflow-y-auto p-4">
        <div className="space-y-4">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div className="flex flex-col items-center gap-4 pb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-15 h-15 object-contain"
                />
                <p className="text-blue-400">{formatToEuro(item.price)}</p>
                <QuantityControl
                  className="w-20 h-6 text-black"
                  quantity={item.quantity}
                  onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                  onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                />
                <div className="w-55 mt-2 border-b-2 border-black" />
              </div>
            ))
          ) : (
            <p className="text-center text-black mt-10">Your cart is empty.</p>
          )}
        </div>
      </div>
    </aside>
  );
};

export default CartSideBar;
