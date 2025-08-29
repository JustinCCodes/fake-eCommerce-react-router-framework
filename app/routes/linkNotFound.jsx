import { Link } from "react-router";

export default function LinkNotFound() {
  return (
    <div className="flex flex-col items-center justify-center mt-40 text-black">
      <h1 className="text-3xl font-bold mb-6">404 - Page not found</h1><Link to="/" className="
          w-48 h-10 rounded-full text-black text-sm font-medium
          flex items-center justify-center border border-slate-700
          transition-all duration-300 ease-outhover:scale-105 hover:shadow-lg hover:shadow-slate-500/40">Home</Link>
    </div>
  );
}
