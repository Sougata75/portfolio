"use client";

import { HamburgerMenu } from "@/components/wensity/animated-hamburger-menu";
import { useCommon } from "@/store/useCommon";
import { Menu } from "lucide-react";

function Navbar() {
  const { menuOpener, menuOpenFunction } = useCommon();

  return (
    <div className="w-full h-full bg-transparent flex justify-between">
      <div>Logo</div>

      <div className="w-[50%] px-2 flex justify-end md:hidden items-center">
        <HamburgerMenu
          size={30}
          className="text-white"
          variant="loop"
          open={menuOpener}
          onOpenChange={() => menuOpenFunction()}
          aria-controls="site-menu"
        />
      </div>
    </div>
  );
}

export default Navbar;
