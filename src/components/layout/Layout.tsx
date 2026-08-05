import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { ToastContainer } from "../common/ToastContainer";

export function Layout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>
      <ToastContainer />
    </div>
  );
}
