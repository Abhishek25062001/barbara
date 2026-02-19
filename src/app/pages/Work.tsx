import { useRef, useState } from "react";
import { Link } from "react-router";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    category: "Design",
    title: "Bloom Brand Identity",
    image:
      "https://images.unsplash.com/photo-1706067003252-f379efcea0f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGRlc2lnbiUyMHBhY2thZ2luZyUyMHBhc3RlbCUyMHBpbmslMjBtaW5pbWFsfGVufDF8fHx8MTc3MTQ4NzkyOXww&ixlib=rb-4.1.0&q=80&w=600",
    tall: true,
  },
  {
    id: 2,
    category: "Illustration",
    title: "Botanical Series",
    image:
      "https://images.unsplash.com/photo-1710068695039-be5ef32f4aa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbGx1c3RyYXRpb24lMjBhcnQlMjBjb2xvcmZ1bCUyMGJvdGFuaWNhbCUyMGRyYXdpbmd8ZW58MXx8fHwxNzcxNDg0Njg5fDA&ixlib=rb-4.1.0&q=80&w=600",
    tall: false,
  },
  {
    id: 3,
    category: "Photography",
    title: "Golden Studio Session",
    image:
      "https://images.unsplash.com/photo-1647969577935-78d24f255530?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBwaG90b2dyYXBoeSUyMHNldHVwJTIwc29mdCUyMHBpbmslMjBiYWNrZHJvcCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MTQ4Nzg0OHww&ixlib=rb-4.1.0&q=80&w=600",
    tall: false,
  },
  {
    id: 4,
    category: "Tattoo",
    title: "Floral Flash Sheet",
    image:
      "https://images.unsplash.com/photo-1564671819646-49ea17a16a53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjBhcnQlMjBmbGFzaCUyMHNoZWV0JTIwYm90YW5pY2FsJTIwZmxvcmFsfGVufDF8fHx8MTc3MTQ4NDY5M3ww&ixlib=rb-4.1.0&q=80&w=600",
    tall: true,
  },
  {
    id: 5,
    category: "Photography",
    title: "Lifestyle Campaign",
    image:
      "https://images.unsplash.com/photo-1635420720266-31ccd876b501?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBwaG90b2dyYXBoZXIlMjBsaWZlc3R5bGUlMjBzaG9vdCUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfHx8fDE3NzE0ODc5Mjl8MA&ixlib=rb-4.1.0&q=80&w=600",
    tall: false,
  },
  {
    id: 6,
    category: "Tattoo",
    title: "Custom Tattoo Art",
    image:
      "https://images.unsplash.com/photo-1748048317685-b7e2dc391c7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjB0YXR0b28lMjBhcnRpc3QlMjB0YXR0b29pbmclMjBjbGllbnR8ZW58MXx8fHwxNzcxNDg0Njg3fDA&ixlib=rb-4.1.0&q=80&w=600",
    tall: false,
  },
  {
    id: 7,
    category: "Illustration",
    title: "Tropical Hibiscus Print",
    image:
      "https://images.unsplash.com/photo-1769257353875-4c8a9fea5d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGZsb3dlcnMlMjBwaW5rJTIwaGliaXNjdXMlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3MTQ4Nzg0NHww&ixlib=rb-4.1.0&q=80&w=600",
    tall: true,
  },
  {
    id: 8,
    category: "Design",
    title: "Pink Studio Aesthetic",
    image:
      "https://images.unsplash.com/photo-1770650776158-c019e6d440be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwZmxvcmFsJTIwYm90YW5pY2FsJTIwYXJ0JTIwc3R1ZGlvJTIwYWVzdGhldGljfGVufDF8fHx8MTc3MTQ4Nzg0NHww&ixlib=rb-4.1.0&q=80&w=600",
    tall: false,
  },
  {
    id: 9,
    category: "Illustration",
    title: "Watercolour Study",
    image:
      "https://images.unsplash.com/photo-1584441111350-e077037377be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGluayUyMHBhaW50aW5nJTIwYXJ0JTIwaWxsdXN0cmF0aW9uJTIwc29mdHxlbnwxfHx8fDE3NzE0ODc4NDd8MA&ixlib=rb-4.1.0&q=80&w=600",
    tall: false,
  },
  {
    id: 10,
    category: "Photography",
    title: "Artist Portrait Series",
    image:
      "https://images.unsplash.com/photo-1744854184780-945a995f00d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvbWFuJTIwYXJ0aXN0JTIwc3R1ZGlvJTIwcGluayUyMGxpZ2h0fGVufDF8fHx8MTc3MTQ4Nzg0NHww&ixlib=rb-4.1.0&q=80&w=600",
    tall: true,
  },
];

const categories = ["All", "Design", "Illustration", "Photography", "Tattoo"];

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === active);

  return (
    <>
      {/* Page Hero */}
      <section
        className="pt-36 pb-20 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(155deg, #FFF5F8 0%, #FFE8F1 40%, #FFD6E6 100%)",
        }}
      >
        <motion.div
          className="absolute -right-20 top-10 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(245,163,184,0.5) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-[#D94F74]" />
            <span
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-xs text-[#D94F74] tracking-[0.25em] uppercase"
            >
              Portfolio
            </span>
          </motion.div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-[clamp(3rem,8vw,6.5rem)] text-[#1E0A14] leading-tight tracking-tight"
            >
              Our{" "}
              <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
                Work
              </span>
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-[#7A4D62] max-w-lg mt-6 text-base md:text-lg leading-relaxed"
          >
            A selection of projects across design, illustration, photography, and tattoo artistry.
          </motion.p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24 bg-[#FDFAFB]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {/* Filters */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap gap-3 mb-12"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className={`px-5 py-2.5 text-xs tracking-wider uppercase transition-all duration-300 ${
                    active === cat
                      ? "bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] text-white"
                      : "border border-[#FFB5C8] text-[#D94F74] hover:bg-[#FFF0F7]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, delay: i * 0.04 }}
                  className="group relative overflow-hidden break-inside-avoid"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        item.tall ? "h-80 md:h-[400px]" : "h-56 md:h-72"
                      }`}
                    />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(217,79,116,0.85) 0%, rgba(217,79,116,0.3) 50%, transparent 100%)",
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                      <span
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="text-white/80 text-xs tracking-widest uppercase block mb-1"
                      >
                        {item.category}
                      </span>
                      <span
                        style={{ fontFamily: "'Playfair Display', serif" }}
                        className="text-white text-lg"
                      >
                        {item.title}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-20 pt-16 border-t border-[#FFD6E6]"
          >
            <p
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-[clamp(1.5rem,3vw,2.2rem)] text-[#1E0A14] mb-3"
            >
              Love what you see?
            </p>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-[#7A4D62] mb-8"
            >
              Let's create something beautiful together.
            </p>
            <Link
              to="/contact"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] text-white text-sm tracking-wider uppercase hover:opacity-90 transition-opacity"
            >
              Start a Project
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
