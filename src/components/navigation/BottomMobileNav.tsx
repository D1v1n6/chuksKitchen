import { NavLink } from "react-router-dom";
import {
  CakeSlice,
  ClipboardList,
  House,
  ShoppingCart,
  Utensils,
} from "lucide-react";

function BottomMobileNav() {
  const navItems = [
    { label: "Home", path: "/", icon: House },
    { label: "Menu", path: "/menu", icon: Utensils },
    { label: "Catering", path: "/catering", icon: CakeSlice },
    { label: "Orders", path: "/orders", icon: ClipboardList },
    { label: "Cart", path: "/cart", icon: ShoppingCart },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 px-3 md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 items-center gap-1 rounded-[1.5rem] border border-nav/95 bg-white p-1.5 shadow-xl backdrop-blur-md">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "text-orange"
                    : "text-dark-brown hover:text-orange"
                }`
              }
            >
              <Icon size={19} strokeWidth={2} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomMobileNav;