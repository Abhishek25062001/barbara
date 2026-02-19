import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Work from "./pages/Work";
import Contact from "./pages/Contact";

function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20"
      style={{ backgroundColor: "#FFF5F8" }}
    >
      <span
        style={{ fontFamily: "'Playfair Display', serif", fontSize: "8rem", lineHeight: 1 }}
        className="bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent"
      >
        404
      </span>
      <p
        style={{ fontFamily: "'Playfair Display', serif" }}
        className="text-2xl text-[#1E0A14] mt-4 mb-2"
      >
        Page not found
      </p>
      <p
        style={{ fontFamily: "'DM Sans', sans-serif" }}
        className="text-[#7A4D62] mb-8"
      >
        This page seems to have wandered off into the tropics.
      </p>
      <a
        href="/"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
        className="px-6 py-3 bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] text-white text-sm tracking-wider uppercase"
      >
        Back to Home
      </a>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "work", Component: Work },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
