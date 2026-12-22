import { NavLink, Link } from "react-router-dom";
import {
  CakeSlice,
  ClipboardList,
  House,
  ShoppingCart,
  UserRound,
  Utensils,
} from "lucide-react";

function DesktopNav() {
  const navItems = [
    { label: "Home", path: "/", icon: House },
    { label: "Menu", path: "/menu", icon: Utensils },
    {
      label: "Custom Orders",
      path: "/catering",
      icon: CakeSlice,
    },
    {
      label: "Orders",
      path: "/orders",
      icon: ClipboardList,
    },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-black tracking-tight text-dark-brown"
        >
          Chuks<span className="text-orange">Kitchen</span>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-light-cream text-dark-brown"
                      : "text-brown hover:bg-light-cream hover:text-dark-brown"
                  }`
                }
              >
                <Icon size={17} strokeWidth={2} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/profile"
            className="flex h-11 w-11 items-center justify-center rounded-full text-dark-brown transition-colors hover:bg-light-cream"
            aria-label="Profile"
          >
            <UserRound size={20} strokeWidth={2} />
          </Link>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] ${
                isActive
                  ? "bg-dark-brown text-cream"
                  : "bg-orange text-white"
              }`
            }
          >
            <ShoppingCart size={17} strokeWidth={2} />
            <span>Cart</span>
          </NavLink>
        </div>

        {/* Mobile User */}
        <Link
          to="/login"
          className="flex h-11 w-11 items-center justify-center rounded-full text-dark-brown transition-colors hover:bg-light-cream md:hidden"
          aria-label="Login"
        >
          <UserRound size={21} strokeWidth={2} />
        </Link>
      </div>
    </header>
  );
}

export default DesktopNav;