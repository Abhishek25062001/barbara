import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { Instagram, Mail, Heart, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Work", path: "/work" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const services = [
  "Graphic Design",
  "Illustration",
  "Photography",
  "Tattoo Artistry",
];

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#FDFAFB" }} className="text-[#1E0A14] overflow-hidden">
      {/* <footer className="text-white overflow-hidden bg-gradient-to-r from-[#faf9f7] to-[#f6f4f0]"> */}
      {/* CTA Banner */}
      <div
        className="relative py-20 md:py-28 text-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #FFD6E6 0%, #FFB5C8 40%, #F5A3B8 70%, #E8708F 100%)",
        }}
      >
        {/* Decorative blobs */}
        <div
          className="absolute -top-16 -left-16 w-64 h-64 rounded-full opacity-40"
          style={{ background: "radial-gradient(circle, #FFFFFF 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-20 -right-10 w-80 h-80 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, #D94F74 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-white/80 text-xs tracking-[0.3em] uppercase mb-4"
          >
            Ready to create something beautiful?
          </p>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[clamp(2.2rem,5vw,3.8rem)] text-white leading-tight mb-8"
          >
            Let's bring your vision
            <br />
            <span className="italic">to life.</span>
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#D94F74] text-sm tracking-wider uppercase hover:bg-[#1E0A14] hover:text-white transition-all duration-300"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Start a Project
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-10">
        <div className="grid md:grid-cols-12 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="block mb-6">
              <span
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="block text-2xl tracking-widest uppercase text-[#1E0A14]"
              >
                Ruby
              </span>
              <span
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="block text-2xl italic tracking-widest uppercase bg-gradient-to-r from-[#F5A3B8] to-[#FFD6E6] bg-clip-text text-transparent -mt-1"
              >
                Tropical
              </span>
            </Link>
            <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-[#1E0A14]/55 leading-relaxed text-sm max-w-xs mb-7">
              Full-service creative studio in Gold Coast, Australia. Where wild tropical beauty meets refined artistic craft.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Mail, href: "mailto:hello@rubytropical.studio", label: "Email" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 border border-[#1E0A14]/15 flex items-center justify-center text-[#1E0A14]/40 hover:border-[#F5A3B8] hover:text-[#F5A3B8] transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <p style={{ fontFamily: "'DM Sans', sans-serif" }} className="text-xs text-[#F5A3B8] tracking-[0.2em] uppercase mb-6">
              Navigate
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-sm text-[#1E0A14]/60 hover:text-[#1E0A14] transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-4">
            <p
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-xs text-[#F5A3B8] tracking-[0.2em] uppercase mb-6"
            >
              Services
            </p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-sm text-[#1E0A14]/60 hover:text-[#1E0A14] transition-colors duration-300"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1E0A14]/25 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-xs text-[#1E0A14]"
          >
            © {new Date().getFullYear()} Ruby Tropical Creative Studio. All rights reserved.
          </p>
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-xs text-[#1E0A14] flex items-center gap-1.5"
          >
            Made with{" "}
            <Heart size={10} className="fill-[#F5A3B8] text-[#F5A3B8]" />
            {" "}by <Link to="https://abhishekjaiswal.net" target="_blank">Abhishek Jaiswal</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
