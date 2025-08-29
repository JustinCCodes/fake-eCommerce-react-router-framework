import { twMerge } from "tailwind-merge";

export default function QuantityControl({
  quantity,
  onIncrease,
  onDecrease,
  className,
}) {
  const containerClasses = twMerge(
    "flex h-10 rounded-full border border overflow-hidden",
    className
  );

  return (
    <div className={containerClasses}>
      <button
        onClick={onDecrease}
        className="flex items-center justify-center w-10 text-black hover:bg-black hover:text-white transition-colors"
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="flex items-center justify-center flex-grow px-2 text-sm">
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className="flex items-center justify-center w-10 text-black hover:bg-black hover:text-white transition-colors"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
