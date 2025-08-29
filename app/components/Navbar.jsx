import { Link } from "react-router";

export default function Navbar() {
  return (
    <>
      <div className="navbar bg-white">
        <Link
          to="/"
          className="font-caesardressing text-7xl text-black tracking-widest font-bold uppercase mx-auto mt-20"
        >
          Dev Shop
        </Link>
      </div>
    </>
  );
}
