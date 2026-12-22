import { Outlet } from "react-router-dom";
import DesktopNavbar from "../navigation/DesktopNav";
import MobileBottomNav from "../navigation/BottomMobileNav";
import Footer from "./Footer";

function AppLayout() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-brown">
      <DesktopNavbar />

      <main className="pb-[calc(5rem+env(safe-area-inset-bottom))] pt-20 md:pb-0">
        <Outlet />
      </main>

      <Footer />

      <MobileBottomNav />
    </div>
  );
}

export default AppLayout;