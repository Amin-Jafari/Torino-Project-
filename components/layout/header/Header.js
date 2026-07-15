"use client";

import { useEffect, useState } from "react";

import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import Drawer from "./Drawer";
import { getCookie } from "@/utils/cookie";

function Header({ onOpenLogin }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);



  useEffect(() => {
    try {
      const userCookie = getCookie("user");
      if (userCookie) {
        const userData = JSON.parse(decodeURIComponent(userCookie));
        setUser(userData);
      }
    } catch (error) {
      console.error("Error parsing user cookie:", error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <>
      <DesktopNav onOpenLogin={onOpenLogin} user={user} isLoading={isLoading} />

      <MobileNav
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenLogin={onOpenLogin}
        user={user}
      />

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

    </>
  );
}

export default Header;
