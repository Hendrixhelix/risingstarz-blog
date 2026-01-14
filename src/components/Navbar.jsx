import { Link } from "react-router";
import LoginSection from "./LoginSection";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 bg-white dark:bg-gray-900 shadow-md w-full py-4 px-6 flex justify-between items-center z-50">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-extrabold text-blue-700 ">
          RisingBlog
        </span>
      </div>
      <div className="flex gap-6">
        <Link
          to="/"
          className="text-gray-800 dark:text-gray-100 font-medium hover:text-blue-600 transition-colors"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="text-gray-800 dark:text-gray-100 font-medium hover:text-blue-600 transition-colors"
        >
          About
        </Link>
        <Link
          to="/posts"
          className="text-gray-800 dark:text-gray-100 font-medium hover:text-blue-600 transition-colors"
        >
          Blog
        </Link>
        <a
          href="#contact"
          className="text-gray-800 dark:text-gray-100 font-medium hover:text-blue-600 transition-colors"
        >
          Contact
        </a>
      </div>
      <span>
        <LoginSection />
      </span>
    </nav>
  );
}

export default Navbar;
