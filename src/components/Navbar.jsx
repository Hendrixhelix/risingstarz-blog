import { Link } from "react-router";
import LoginSection from "./LoginSection";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 bg-[#f5f5f5] border-b border-gray-200 w-full py-3 px-4 md:px-10 flex flex-wrap md:flex-nowrap items-center justify-between gap-y-2 z-50">
      <div className="flex items-center gap-3 md:gap-4">
        <span className="text-2xl font-bold text-gray-900 tracking-tight">
          RisingBlog
        </span>
      </div>
      <div className="flex gap-5 md:gap-8 text-sm">
        <Link
          to="/"
          className="text-gray-800 dark:text-gray-100 font-medium hover:text-gray-900 transition-colors"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="text-gray-800 dark:text-gray-100 font-medium hover:text-gray-900 transition-colors"
        >
          About
        </Link>
        <Link
          to="/posts"
          className="text-gray-800 dark:text-gray-100 font-medium hover:text-gray-900 transition-colors"
        >
          Blog
        </Link>
        <Link
          to="/contact"
          className="text-gray-800 dark:text-gray-100 font-medium hover:text-gray-900 transition-colors"
        >
          Contact
        </Link>
      </div>
      <span>
        <LoginSection />
      </span>
    </nav>
  );
}

export default Navbar;
