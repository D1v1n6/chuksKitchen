import { NavLink } from "react-router-dom";

function BottomMobileNav() {
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Menu", path: "/menu" },
    { label: "Catering", path: "/catering" },
    { label: "Orders", path: "/orders" },
    { label: "Cart", path: "/cart" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 px-3 md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 items-center gap-1 rounded-[1.5rem] border border-nav/95 bg-white p-1.5 shadow-xl backdrop-blur-md">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-gold text-dark-brown"
                  : "text-dark-brown hover:text-orange"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default BottomMobileNav;
