import { Link, NavLink } from "react-router-dom";

function DesktopNav() {
  return (
    <div className="px-4 py-4 sm:px-6 lg:px-8">
      <nav className="mx-auto border-b border-border pb-4 flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-black tracking-tight">
          Chuks<span className="text-orange">Kitchen</span>
        </NavLink>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink
            to="/"
            className="text-sm font-medium transition-colors hover:text-orange"
          >
            Home
          </NavLink>

          <NavLink
            to="/menu"
            className="text-sm font-medium transition-colors hover:text-orange"
          >
            Menu
          </NavLink>

          <NavLink
            to="/catering"
            className="text-sm font-medium transition-colors hover:text-orange"
          >
            Custom Orders
          </NavLink>

          <NavLink
            to="/orders"
            className="text-sm font-medium transition-colors hover:text-orange"
          >
            Orders
          </NavLink>
        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="hidden rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 md:block"
        >
          Cart
        </Link>
      </nav>
    </div>
  );
}

export default DesktopNav;