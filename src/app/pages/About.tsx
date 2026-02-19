import { useRef } from "react";
import { Link } from "react-router";
import { motion, useInView } from "motion/react";
import { ArrowUpRight, Brush, Camera, Pen, Sparkles } from "lucide-react";

const barbaraImg =
  "https://images.unsplash.com/photo-1636581563760-3d8e2fd6e3ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNyZWF0aXZlJTIwZGlyZWN0b3IlMjBzdHVkaW8lMjBwb3J0cmFpdCUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NzE0ODQ2OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const artistImg =
  "https://images.unsplash.com/photo-1744854184780-945a995f00d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvbWFuJTIwYXJ0aXN0JTIwc3R1ZGlvJTIwcGluayUyMGxpZ2h0fGVufDF8fHx8MTc3MTQ4Nzg0NHww&ixlib=rb-4.1.0&q=80&w=1080";
const photoStudiosImg =
  "https://images.unsplash.com/photo-1770650776158-c019e6d440be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwZmxvcmFsJTIwYm90YW5pY2FsJTIwYXJ0JTIwc3R1ZGlvJTIwYWVzdGhldGljfGVufDF8fHx8MTc3MTQ4Nzg0NHww&ixlib=rb-4.1.0&q=80&w=1080";

const values = [
  {
    Icon: Sparkles,
    title: "Intentional Craft",
    desc: "Every element is considered. We don't do accidental — we do purposeful, layered, alive.",
  },
  {
    Icon: Brush,
    title: "Rooted in Nature",
    desc: "The tropical world is our muse. Lush, wild, and endlessly generous with its beauty.",
  },
  {
    Icon: Pen,
    title: "Deep Collaboration",
    desc: "Your vision matters. We listen first, then translate it into something that exceeds expectations.",
  },
  {
    Icon: Camera,
    title: "Timeless Over Trendy",
    desc: "We create work that holds up. Lasting beauty over fleeting aesthetics, always.",
  },
];

const disciplines = [
  { name: "Brand Identity & Graphic Design", years: "8 years" },
  { name: "Botanical Illustration", years: "6 years" },
  { name: "Portrait & Lifestyle Photography", years: "5 years" },
  { name: "Fine Line Tattoo Artistry", years: "4 years" },
];

/* ── Page Hero ────────────────────────────────── */
function PageHero() {
  return (
    <section
      className="pt-36 pb-20 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, #FFF5F8 0%, #FFE8F1 40%, #FFD6E6 100%)",
      }}
    >
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none hidden md:block"
        style={{
          background:
            "radial-gradient(circle at 80% 50%, rgba(245,163,184,0.35) 0%, transparent 70%)",
        }}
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
            Our Story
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
            About{" "}
            <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
              Barbara
            </span>
          </motion.h1>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-[#7A4D62] max-w-xl mt-6 text-base md:text-lg leading-relaxed"
        >
          Creative Director, artist, and the soul behind Ruby Tropical Studio — based in Gold Coast, Australia.
        </motion.p>
      </div>
    </section>
  );
}

/* ── Story Section ────────────────────────────── */
function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              className="absolute -inset-6 opacity-30 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, #FFB5C8, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
            <div className="relative">
              <div
                className="absolute -top-4 -left-4 w-full h-full"
                style={{ border: "1.5px solid #FFD6E6" }}
              />
              <img
                src={barbaraImg}
                alt="Barbara"
                className="relative z-10 w-full h-[540px] object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-xs text-[#D94F74] tracking-[0.25em] uppercase"
            >
              My Story
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-[clamp(2rem,4vw,3rem)] text-[#1E0A14] mt-3 mb-8 leading-tight"
            >
              Where tropical beauty
              <br />
              <span className="italic text-[#D94F74]">meets bold creativity</span>
            </h2>
            <div
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-[#7A4D62] leading-relaxed space-y-4"
            >
              <p>
                I've always been drawn to the intersection of the natural world and human expression. Growing up near the lush coastlines of Queensland, I found my artistic language in the vibrant flora, golden light, and wild energy of the tropics.
              </p>
              <p>
                After studying at the Queensland College of Art and spending years honing my craft across design studios in Brisbane and Melbourne, I returned to my roots in Gold Coast to build something truly my own.
              </p>
              <p>
                Ruby Tropical was born from a simple belief: that great creative work should feel alive. Whether I'm crafting a brand identity, sketching a botanical illustration, shooting a campaign, or tattooing a piece of botanical art onto someone's skin — every project gets my full heart.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-[#FFD6E6]">
              {[
                { num: "8+", label: "Years" },
                { num: "300+", label: "Happy Clients" },
                { num: "Gold Coast", label: "Based In" },
              ].map((s) => (
                <div key={s.label}>
                  <p
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-2xl bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Studio Image ─────────────────────────────── */
function StudioImage() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="py-24 md:py-32"
      style={{ backgroundColor: "#FFF5F8" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div ref={ref} className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-xs text-[#D94F74] tracking-[0.25em] uppercase"
            >
              My Disciplines
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-[clamp(2rem,4vw,3rem)] text-[#1E0A14] mt-3 mb-10 leading-tight"
            >
              A multi-faceted{" "}
              <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
                practice
              </span>
            </h2>
            <div className="space-y-5">
              {disciplines.map((d, i) => (
                <motion.div
                  key={d.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="flex items-center justify-between py-4 border-b border-[#FFD6E6] group"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, #D94F74, #FF8FAB)`,
                      }}
                    />
                    <span
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-[#1E0A14] group-hover:text-[#D94F74] transition-colors"
                    >
                      {d.name}
                    </span>
                  </div>
                  <span
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    className="text-xs text-[#D94F74]/60 tracking-wider"
                  >
                    {d.years}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <img
              src={artistImg}
              alt="Barbara at work"
              className="w-full h-[480px] object-cover"
            />
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 -z-0"
              style={{
                background: "linear-gradient(135deg, #FFD6E6, #F5A3B8)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Values ───────────────────────────────────── */
function Values() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-xs text-[#D94F74] tracking-[0.25em] uppercase"
          >
            What I Believe In
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[clamp(2rem,4vw,3rem)] text-[#1E0A14] mt-3 leading-tight"
          >
            My{" "}
            <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
              Values
            </span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const Icon = v.Icon;
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="p-8 text-center"
                style={{
                  background: "linear-gradient(145deg, #FFF5F8, white)",
                  boxShadow: "0 2px 24px rgba(217,79,116,0.06)",
                }}
              >
                <div
                  className="w-14 h-14 mx-auto mb-6 flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #FFD6E6, #F5A3B8)",
                  }}
                >
                  <Icon size={22} className="text-[#D94F74]" />
                </div>
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-xl text-[#1E0A14] mb-3"
                >
                  {v.title}
                </h3>
                <p
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-sm text-[#7A4D62] leading-relaxed"
                >
                  {v.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Studio Photo + CTA ───────────────────────── */
function StudioCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden">
      <img
        src={photoStudiosImg}
        alt="Studio"
        className="w-full h-80 md:h-[420px] object-cover"
      />
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          background:
            "linear-gradient(to top, rgba(217,79,116,0.85) 0%, rgba(217,79,116,0.5) 50%, transparent 100%)",
        }}
      >
        <div ref={ref} className="text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-white text-[clamp(2rem,5vw,3.5rem)] mb-8"
          >
            Ready to create{" "}
            <span className="italic">together?</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#D94F74] text-sm tracking-wider uppercase hover:bg-[#1E0A14] hover:text-white transition-all duration-300"
            >
              Book a Session
              <ArrowUpRight size={15} />
            </Link>
            <Link
              to="/work"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white text-white text-sm tracking-wider uppercase hover:bg-white hover:text-[#D94F74] transition-all duration-300"
            >
              View My Work
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <PageHero />
      <Story />
      <StudioImage />
      <Values />
      <StudioCTA />
    </>
  );
}
