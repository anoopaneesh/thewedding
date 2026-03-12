// import { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import HamburgerButton from "./HamburgerButton";
// import MenuPanel from "./MenuPanel";

export default function Nav() {
  // const location = useLocation();
  // const [isOpen, setIsOpen] = useState(false);

  // useEffect(() => {
  //   setIsOpen(false);
  // }, [location.pathname]);

  return (
    <nav className="sticky top-0 z-20 bg-transparent">
      <div className="max-w-[720px] mx-auto px-4 py-3 flex justify-end relative">
        {/* <HamburgerButton isOpen={isOpen} onToggle={() => setIsOpen((o) => !o)} />
        <MenuPanel isOpen={isOpen} onClose={() => setIsOpen(false)} /> */}
      </div>
    </nav>
  );
}
