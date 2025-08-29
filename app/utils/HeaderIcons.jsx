import { Link } from "react-router";
import { calculateTotalQuantity } from "./cartUtils";

export default function HeaderIcons({ cartItems }) {
  const totalQuantity = calculateTotalQuantity(cartItems);

  const shoppingCartIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 12.42a2 2 0 002 1.58h9.72a2 2 0 002-1.58L23 6H6" />
    </svg>
  );

  const profileIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      <path d="M19 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );

  return (
    <div className="flex items-center space-x-4">
      <Link to="/cart" className="p-2 rounded-full hover:bg-gray-200">
        <div className="indicator flex items-center">
          <span className="text-black">{shoppingCartIcon}</span>
          {totalQuantity > 0 && (
            <span className="badge badge-sm indicator-item bg-black text-white">
              {totalQuantity}
            </span>
          )}
        </div>
      </Link>
      <Link
        to="/profile"
        className="p-2 rounded-full text-black hover:bg-gray-200"
      >
        {profileIcon}
      </Link>
    </div>
  );
}
