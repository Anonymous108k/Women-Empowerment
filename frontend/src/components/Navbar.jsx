import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-pink-600">
          NariNaukari
        </Link>
        <div className="space-x-6">
          <Link to="#features" className="hover:text-pink-600">Features</Link>
          <Link to="#about" className="hover:text-pink-600">About</Link>
          <Link to="#contact" className="hover:text-pink-600">Contact</Link>
          <Link to="/register" className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
