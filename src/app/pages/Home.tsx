import { useRef } from "react";
import { Link } from "react-router";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Ticker } from "../components/Ticker";

/* ── Images ──────────────────────────────────────── */
const hibiscusImg =
  "https://images.unsplash.com/photo-1769257353875-4c8a9fea5d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGZsb3dlcnMlMjBwaW5rJTIwaGliaXNjdXMlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3MTQ4Nzg0NHww&ixlib=rb-4.1.0&q=80&w=1080";
const barbaraImg =
  "https://images.unsplash.com/photo-1636581563760-3d8e2fd6e3ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNyZWF0aXZlJTIwZGlyZWN0b3IlMjBzdHVkaW8lMjBwb3J0cmFpdCUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NzE0ODQ2OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const brandImg =
  "https://images.unsplash.com/photo-1706067003252-f379efcea0f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGRlc2lnbiUyMHBhY2thZ2luZyUyMHBhc3RlbCUyMHBpbmslMjBtaW5pbWFsfGVufDF8fHx8MTc3MTQ4NzkyOXww&ixlib=rb-4.1.0&q=80&w=600";
const tattooImg =
  "https://images.unsplash.com/photo-1564671819646-49ea17a16a53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjBhcnQlMjBmbGFzaCUyMHNoZWV0JTIwYm90YW5pY2FsJTIwZmxvcmFsfGVufDF8fHx8MTc3MTQ4NDY5M3ww&ixlib=rb-4.1.0&q=80&w=600";
const photoImg =
  "https://images.unsplash.com/photo-1647969577935-78d24f255530?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBwaG90b2dyYXBoeSUyMHNldHVwJTIwc29mdCUyMHBpbmslMjBiYWNrZHJvcCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MTQ4Nzg0OHww&ixlib=rb-4.1.0&q=80&w=600";

const featuredWork = [
  { id: 1, title: "Bloom Brand Identity", category: "Design", image: brandImg, span: "tall" },
  { id: 2, title: "Floral Flash Sheet", category: "Tattoo", image: tattooImg, span: "normal" },
  { id: 3, title: "Pink Studio Portrait", category: "Photography", image: photoImg, span: "normal" },
];

const serviceCards = [
  {
    num: "01",
    title: "Graphic Design",
    desc: "Brand identities, print, and digital assets that make you unforgettable.",
    color: "#D94F74",
  },
  {
    num: "02",
    title: "Illustration",
    desc: "Lush botanical artworks, custom prints and editorial illustrations.",
    color: "#E8708F",
  },
  {
    num: "03",
    title: "Photography",
    desc: "Warm, golden imagery for brands, portraits and lifestyle campaigns.",
    color: "#F5A3B8",
  },
  {
    num: "04",
    title: "Tattoo Artistry",
    desc: "Fine line and botanical skin art that feels personal and timeless.",
    color: "#FFB5C8",
  },
];

/* ── Hero ─────────────────────────────────────── */
function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, #FFF5F8 0%, #FFE8F1 35%, #FFD6E6 65%, #FFCCE0 100%)",
      }}
    >
      {/* Floating gradient blobs */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 md:w-96 md:h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(245,163,184,0.45) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ scale: [1, 1.1, 1], x: [0, 15, 0], y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(217,79,116,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{ scale: [1, 1.15, 1], x: [0, -10, 0], y: [0, 15, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Hibiscus image */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block"
        style={{ y: imgY }}
      >
        <img
          src={hibiscusImg}
          alt="Tropical flower"
          className="w-full h-full object-cover"
          style={{ maskImage: "linear-gradient(to left, rgba(0,0,0,0.7), transparent)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #FFF5F8 5%, rgba(255,245,248,0.6) 40%, transparent 80%)",
          }}
        />
      </motion.div>

      {/* Text content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pt-24 pb-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-8 h-px bg-[#D94F74]" />
          <span
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-xs text-[#D94F74] tracking-[0.25em] uppercase"
          >
            Creative Studio · Gold Coast, Australia
          </span>
        </motion.div>

        <div className="overflow-hidden mb-1">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[clamp(3.5rem,11vw,8.5rem)] text-[#1E0A14] leading-none tracking-tight"
          >
            Ruby
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[clamp(3.5rem,11vw,8.5rem)] italic leading-none tracking-tight bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent"
          >
            Tropical
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-[#7A4D62] max-w-md text-base md:text-lg mb-10 leading-relaxed"
        >
          Design. Illustration. Photography. Tattoo Artistry.
          <br />
          Art rooted in nature, driven by soul.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            to="/work"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] text-white text-sm tracking-wider uppercase hover:opacity-90 transition-opacity"
          >
            View Our Work
            <ArrowUpRight size={15} />
          </Link>
          <Link
            to="/contact"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-[#D94F74]/50 text-[#D94F74] text-sm tracking-wider uppercase hover:bg-[#D94F74] hover:text-white transition-all duration-300"
          >
            Book a Session
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-[10px] tracking-[0.25em] uppercase text-[#D94F74]/60"
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="text-[#D94F74]/60"
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── Featured Work ────────────────────────────── */
function FeaturedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32" style={{ backgroundColor: "#FDFAFB" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div ref={ref} className="flex items-end justify-between mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55 }}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-xs text-[#D94F74] tracking-[0.25em] uppercase block mb-3"
            >
              Selected Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.08 }}
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-[clamp(2.2rem,5vw,3.5rem)] text-[#1E0A14] leading-tight"
            >
              Our latest{" "}
              <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
                creations
              </span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block"
          >
            <Link
              to="/work"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="inline-flex items-center gap-2 text-sm text-[#D94F74] tracking-wider uppercase group"
            >
              View All Work
              <span className="w-8 h-px bg-[#D94F74] transition-all group-hover:w-14" />
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {featuredWork.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden ${item.span === "tall" ? "md:row-span-1" : ""}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    item.span === "tall" ? "h-80 md:h-[420px]" : "h-64 md:h-72"
                  }`}
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(217,79,116,0.8) 0%, rgba(217,79,116,0.3) 50%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-white/80 text-xs tracking-widest uppercase mb-1"
                  >
                    {item.category}
                  </p>
                  <p
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-white text-xl"
                  >
                    {item.title}
                  </p>
                </div>
              </div>
              <div className="pt-4">
                <span
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-xs text-[#D94F74] tracking-widest uppercase"
                >
                  {item.category}
                </span>
                <p
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-lg text-[#1E0A14] mt-1"
                >
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <Link
            to="/work"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="inline-flex items-center gap-2 text-sm text-[#D94F74] tracking-wider uppercase"
          >
            View All Work
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Services Overview ─────────────────────────── */
function ServicesOverview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="py-24 md:py-32"
      style={{
        background:
          "linear-gradient(180deg, #FFF5F8 0%, #FFE8F1 50%, #FFF5F8 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-xs text-[#D94F74] tracking-[0.25em] uppercase"
          >
            What We Create
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.08 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[clamp(2.2rem,5vw,3.5rem)] text-[#1E0A14] mt-3 leading-tight"
          >
            Our Services
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {serviceCards.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group bg-white p-8 relative overflow-hidden"
              style={{ boxShadow: "0 2px 24px rgba(217,79,116,0.06)" }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{
                  background: `linear-gradient(to right, ${s.color}, #FFB5C8)`,
                }}
              />
              <span
                style={{ fontFamily: "'Playfair Display', serif", color: s.color }}
                className="text-4xl opacity-20 block mb-8"
              >
                {s.num}
              </span>
              <h3
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-xl text-[#1E0A14] mb-4"
              >
                {s.title}
              </h3>
              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-sm text-[#7A4D62] leading-relaxed"
              >
                {s.desc}
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 mt-6 group/link"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <span className="text-xs tracking-wider uppercase" style={{ color: s.color }}>
                  Learn more
                </span>
                <span
                  className="w-5 h-px transition-all duration-300 group-hover/link:w-10"
                  style={{ backgroundColor: s.color }}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── About Preview ─────────────────────────────── */
function AboutPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              className="absolute -inset-4 rounded-full opacity-20 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, #FFB5C8 0%, transparent 70%)",
                filter: "blur(30px)",
              }}
            />
            <div className="relative">
              <div
                className="absolute -top-3 -right-3 w-full h-full"
                style={{ border: "1.5px solid #FFD6E6" }}
              />
              <img
                src={barbaraImg}
                alt="Barbara – Creative Director"
                className="relative z-10 w-full h-[480px] object-cover object-top"
              />
              <div
                className="absolute bottom-6 left-0 z-20 px-6 py-4"
                style={{
                  background:
                    "linear-gradient(135deg, #D94F74, #FF8FAB)",
                }}
              >
                <p
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-white text-lg italic"
                >
                  Barbara
                </p>
                <p
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-white/80 text-xs tracking-widest uppercase"
                >
                  Creative Director
                </p>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-xs text-[#D94F74] tracking-[0.25em] uppercase"
            >
              Meet the Artist
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-[clamp(2rem,4.5vw,3.2rem)] text-[#1E0A14] mt-3 mb-6 leading-tight"
            >
              Art rooted in{" "}
              <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
                nature,
              </span>
              <br />
              driven by soul.
            </h2>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-[#7A4D62] leading-relaxed mb-5"
            >
              Hi, I'm Barbara — the heart and hands behind Ruby Tropical. Born from a love of lush tropical landscapes and bold, expressive creativity, this studio blends the wild beauty of Gold Coast with refined artistic craft.
            </p>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-[#7A4D62] leading-relaxed mb-10"
            >
              Every project — from brand identities to skin-worn tattoos — is approached with deep intention, warmth, and a tropical spirit that can't be tamed.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-10 pt-8 border-t border-[#FFD6E6]">
              {[
                { num: "8+", label: "Years" },
                { num: "300+", label: "Clients" },
                { num: "4", label: "Disciplines" },
              ].map((s) => (
                <div key={s.label}>
                  <p
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-3xl bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent"
                  >
                    {s.num}
                  </p>
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-xs text-[#B08090] tracking-wider uppercase mt-1"
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="inline-flex items-center gap-3 group"
            >
              <span className="text-sm tracking-wider uppercase text-[#D94F74]">
                More About Barbara
              </span>
              <span className="w-8 h-px bg-[#D94F74] transition-all duration-300 group-hover:w-16" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Testimonial ───────────────────────────────── */
function TestimonialHighlight() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="py-24 md:py-32 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #FFD6E6 0%, #FFB5C8 40%, #F5A3B8 70%, #E8708F 100%)",
      }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, white 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div ref={ref} className="max-w-4xl mx-auto px-6 md:px-10 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-7xl text-white/30 block -mb-6"
          >
            "
          </span>
          <blockquote
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-white text-xl md:text-3xl italic leading-relaxed mb-10"
          >
            Barbara completely transformed our brand. The warmth and tropical energy she brought to our identity has been commented on by every single customer.
          </blockquote>
          <div className="w-10 h-px bg-white/50 mx-auto mb-5" />
          <p
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-white text-lg"
          >
            Mia Laurent
          </p>
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-white/70 text-sm mt-1"
          >
            Founder, Soleil Café — Brand Identity Client
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Page ─────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <FeaturedWork />
      <ServicesOverview />
      <AboutPreview />
      <TestimonialHighlight />
    </>
  );
}
