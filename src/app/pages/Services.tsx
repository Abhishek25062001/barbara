import { useRef } from "react";
import { Link } from "react-router";
import { motion, useInView } from "motion/react";
import { ArrowUpRight, Lightbulb, Brush, Sparkles } from "lucide-react";

const brandImg =
  "https://images.unsplash.com/photo-1706067003252-f379efcea0f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGRlc2lnbiUyMHBhY2thZ2luZyUyMHBhc3RlbCUyMHBpbmslMjBtaW5pbWFsfGVufDF8fHx8MTc3MTQ4NzkyOXww&ixlib=rb-4.1.0&q=80&w=600";
const illustrationImg =
  "https://images.unsplash.com/photo-1710068695039-be5ef32f4aa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbGx1c3RyYXRpb24lMjBhcnQlMjBjb2xvcmZ1bCUyMGJvdGFuaWNhbCUyMGRyYXdpbmd8ZW58MXx8fHwxNzcxNDg0Njg5fDA&ixlib=rb-4.1.0&q=80&w=600";
const photographyImg =
  "https://images.unsplash.com/photo-1635420720266-31ccd876b501?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBwaG90b2dyYXBoZXIlMjBsaWZlc3R5bGUlMjBzaG9vdCUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfHx8fDE3NzE0ODc5Mjl8MA&ixlib=rb-4.1.0&q=80&w=600";
const tattooImg =
  "https://images.unsplash.com/photo-1748048317685-b7e2dc391c7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjB0YXR0b28lMjBhcnRpc3QlMjB0YXR0b29pbmclMjBjbGllbnR8ZW58MXx8fHwxNzcxNDg0Njg3fDA&ixlib=rb-4.1.0&q=80&w=600";

const services = [
  {
    num: "01",
    title: "Graphic Design",
    subtitle: "& Brand Identity",
    description:
      "Bold, purposeful design that tells your story. From logos and visual identities to print collateral, packaging, and digital assets that make brands unforgettable. We bring cohesion, character, and clarity to everything we create.",
    tags: ["Logo Design", "Brand Identity", "Print", "Digital", "Packaging", "Typography"],
    image: brandImg,
    gradient: "from-[#D94F74] to-[#FF8FAB]",
    light: "#FFF0F7",
  },
  {
    num: "02",
    title: "Illustration",
    subtitle: "& Original Art",
    description:
      "Lush, hand-crafted illustrations inspired by the botanical world. Custom artwork for print, branding, editorial, and wall art. Each piece is entirely unique — drawn with love, detail, and the warmth of Queensland sunlight.",
    tags: ["Botanical Art", "Custom Prints", "Editorial", "Surface Pattern", "Wall Art", "Commission"],
    image: illustrationImg,
    gradient: "from-[#E8708F] to-[#FFB5C8]",
    light: "#FFF5F8",
  },
  {
    num: "03",
    title: "Photography",
    subtitle: "& Visual Content",
    description:
      "Warm, golden-hour imagery that captures the essence of your brand and your most precious moments. Portrait, lifestyle, product, and campaign photography with an unmistakably tropical soul.",
    tags: ["Portrait", "Lifestyle", "Product", "Campaign", "Branding Shoots", "Editorial"],
    image: photographyImg,
    gradient: "from-[#F5A3B8] to-[#FFD6E6]",
    light: "#FFF8FB",
  },
  {
    num: "04",
    title: "Tattoo Artistry",
    subtitle: "& Skin Art",
    description:
      "Wearable art crafted for your skin and your story. Specialising in fine line, botanical, and illustrative tattoo styles that feel personal, timeless, and deeply intentional. Custom designs only — no flash unless it's yours.",
    tags: ["Fine Line", "Botanical", "Custom Design", "Flash Art", "Illustrative", "Consultation"],
    image: tattooImg,
    gradient: "from-[#D94F74] to-[#F5A3B8]",
    light: "#FFF0F7",
  },
];

const processSteps = [
  {
    Icon: Lightbulb,
    num: "01",
    title: "Discovery",
    desc: "A deep conversation about your vision, goals, and the feeling you want to create. Every great project starts with listening.",
  },
  {
    Icon: Brush,
    num: "02",
    title: "Creation",
    desc: "Concepts explored, refined, and crafted with hands-on attention — digital or physical, we pour care into every detail.",
  },
  {
    Icon: Sparkles,
    num: "03",
    title: "Delivery",
    desc: "Your work lands with intention. We ensure every piece feels complete, correct, and ready to make its mark in the world.",
  },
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
      <motion.div
        className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(245,163,184,0.4) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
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
            What We Offer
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
              Services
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
          Four creative disciplines. One unified vision. All rooted in tropical beauty and driven by craft.
        </motion.p>
      </div>
    </section>
  );
}

/* ── Service Card ─────────────────────────────── */
function ServiceItem({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const flip = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="grid md:grid-cols-2 gap-0 overflow-hidden"
      style={{ backgroundColor: service.light }}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden h-72 md:h-auto group ${flip ? "md:order-last" : ""}`}
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 min-h-[320px]"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(to bottom, transparent 40%, rgba(217,79,116,0.6) 100%)`,
          }}
        />
        <div
          className="absolute top-6 left-6 text-[#D94F74]/15"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "6rem",
            lineHeight: 1,
          }}
        >
          {service.num}
        </div>
      </div>

      {/* Content */}
      <div className="p-10 md:p-14 flex flex-col justify-center">
        <div
          className={`w-12 h-1 mb-8 bg-gradient-to-r ${service.gradient}`}
        />
        <span
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-xs text-[#D94F74] tracking-[0.2em] uppercase mb-4"
        >
          {service.num}
        </span>
        <h2
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-[clamp(1.8rem,3vw,2.6rem)] text-[#1E0A14] leading-tight"
        >
          {service.title}
        </h2>
        <h2
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-[clamp(1.8rem,3vw,2.6rem)] italic text-[#D94F74] leading-tight mb-6"
        >
          {service.subtitle}
        </h2>
        <p
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-[#7A4D62] leading-relaxed mb-8 text-sm"
        >
          {service.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-8">
          {service.tags.map((tag) => (
            <span
              key={tag}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-xs px-3 py-1 border border-[#FFB5C8] text-[#D94F74] tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          to="/contact"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="inline-flex items-center gap-3 group/btn"
        >
          <span className="text-sm tracking-wider uppercase text-[#D94F74]">
            Enquire Now
          </span>
          <span className="w-8 h-px bg-[#D94F74] transition-all duration-300 group-hover/btn:w-14" />
        </Link>
      </div>
    </motion.div>
  );
}

/* ── Process ──────────────────────────────────── */
function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="py-24 md:py-32"
      style={{
        background:
          "linear-gradient(180deg, #FFF5F8 0%, #FDFAFB 100%)",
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
            How We Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[clamp(2rem,4vw,3rem)] text-[#1E0A14] mt-3 leading-tight"
          >
            The Creative{" "}
            <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
              Process
            </span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div
            className="hidden md:block absolute top-12 left-[16.67%] right-[16.67%] h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, #FFB5C8, transparent)",
            }}
          />

          {processSteps.map((step, i) => {
            const Icon = step.Icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center relative"
              >
                <div
                  className="relative mb-8 z-10 w-24 h-24 flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #FFD6E6, #F5A3B8)",
                  }}
                >
                  <Icon size={28} className="text-[#D94F74]" />
                </div>
                <span
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-xs text-[#D94F74] tracking-[0.2em] uppercase mb-3"
                >
                  {step.num}
                </span>
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-2xl text-[#1E0A14] mb-4"
                >
                  {step.title}
                </h3>
                <p
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-sm text-[#7A4D62] leading-relaxed max-w-xs"
                >
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-center mt-16"
        >
          <Link
            to="/contact"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] text-white text-sm tracking-wider uppercase hover:opacity-90 transition-opacity"
          >
            Start Your Project
            <ArrowUpRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <PageHero />
      <div className="flex flex-col gap-6 bg-[#FDFAFB] px-0">
        {services.map((s, i) => (
          <ServiceItem key={s.num} service={s} index={i} />
        ))}
      </div>
      <Process />
    </>
  );
}
