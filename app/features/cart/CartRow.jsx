import { useCart } from "../../hooks/useCart";
import { formatToEuro } from "../../utils/formatters";
import QuantityControl from "./QuantityControl";
import { Link } from "react-router";

export default function CartRow({ item }) {
  const { updateQuantity } = useCart();

  const handleRemove = () => {
    updateQuantity(item.id, 0);
  };

  return (
    <tr className="border-b border-black">
      <td className="">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="mask mask-squircle h-12 w-12">
              <img src={item.image} alt={item.title} />
            </div>
          </div>
          <div>
            <div className="font-bold text-black">{item.title}</div>
            <Link
              to={`/products/${item.id}`}
              className="text-sm opacity-50 link text-black"
            >
              View
            </Link>
          </div>
        </div>
      </td>
      <td className="text-black font-bold">{formatToEuro(item.price)}</td>
      <td className="">
        <QuantityControl
          className="w-20 md:w-25 lg:w-32 text-black"
          quantity={item.quantity}
          onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
          onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
        />
      </td>
      <td className="font-bold text-teal-400">
        {formatToEuro(item.price * item.quantity)}
      </td>
      <td className="">
        <button
          onClick={handleRemove}
          className="relative text-red-600 text-sm font-medium transition-colors duration-300
             after:content-[''] after:absolute after:left-0 after:-bottom-0.5
             after:w-0 after:h-[2px] after:bg-red-600 after:transition-all after:duration-300
             hover:text-red-700 hover:after:w-full active:scale-95"
        >
          Remove
        </button>
      </td>
    </tr>
  );
}
