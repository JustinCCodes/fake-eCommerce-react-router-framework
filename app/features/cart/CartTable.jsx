import { useCart } from "../../hooks/useCart";
import { calculateTotalPrice } from "../../utils/cartUtils";
import { formatToEuro } from "../../utils/formatters";
import CartRow from "./CartRow";

export default function CartTable() {
  const { cartItems } = useCart();
  const totalPrice = calculateTotalPrice(cartItems);

  return (
    <div className="overflow-x-auto">
      <table className="table table-fixed border-b-2 border-black">
        <thead className="text-black">
          <tr className="border-b border-black">
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <CartRow key={item.id} item={item} />
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-black">
            <th colSpan="3" className="text-right text-xl text-black">
              Total
            </th>
            <th className="text-lg text-red-600">{formatToEuro(totalPrice)}</th>
            <th></th>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
