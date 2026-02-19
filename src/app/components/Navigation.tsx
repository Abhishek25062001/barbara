import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", path: "/" },
  { label: "Work", path: "/work" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_30px_rgba(217,79,116,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="group flex flex-col items-start">
            <span
              style={{ fontFamily: "'Playfair Display', serif" }}
              className={`text-lg tracking-widest uppercase transition-colors ${
                scrolled ? "text-[#1E0A14]" : "text-[#1E0A14]"
              }`}
            >
              Ruby
            </span>
            <span
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-lg tracking-widest uppercase italic -mt-1 bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent"
            >
              Tropical
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className={`text-sm tracking-wider uppercase relative group transition-colors duration-300 ${
                  isActive(link.path)
                    ? "text-[#D94F74]"
                    : "text-[#1E0A14] hover:text-[#D94F74]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] transition-all duration-300 ${
                    isActive(link.path) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
            <Link
              to="/contact"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="px-6 py-2.5 bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] text-white text-sm tracking-wider uppercase hover:opacity-90 transition-opacity duration-300"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-[#1E0A14] z-50 relative"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={link.path}
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className={`text-4xl transition-colors ${
                    isActive(link.path) ? "text-[#D94F74]" : "text-[#1E0A14] hover:text-[#D94F74]"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
            >
              <Link
                to="/contact"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="mt-4 px-8 py-3.5 bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] text-white tracking-wider uppercase"
              >
                Book Now
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
