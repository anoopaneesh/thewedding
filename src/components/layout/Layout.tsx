import { Outlet } from "react-router-dom";
import Nav from "./Nav";

export default function Layout() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main className="pt-6 pb-12">
        <Outlet />
      </main>
    </div>
  );
}
