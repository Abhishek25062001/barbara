import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { MapPin, Mail, Instagram, Clock, ArrowUpRight, Star } from "lucide-react";

const goldCoastImg =
  "https://images.unsplash.com/photo-1625184749221-af3a0ad2aa57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHb2xkJTIwQ29hc3QlMjBBdXN0cmFsaWElMjBiZWFjaCUyMHN1bnNldCUyMHRyb3BpY2FsfGVufDF8fHx8MTc3MTQ4NDY5Mnww&ixlib=rb-4.1.0&q=80&w=800";

const services = [
  "Graphic Design & Branding",
  "Illustration & Original Art",
  "Photography",
  "Tattoo Artistry",
  "Multiple Services",
];

const faqs = [
  {
    q: "How long does a project take?",
    a: "Timelines vary by scope — brand identities typically take 2–4 weeks, illustrations 1–2 weeks, shoots 1 week from booking, and tattoo consultations are booked separately.",
  },
  {
    q: "Do you work with clients outside Gold Coast?",
    a: "Absolutely. Design and illustration work is fully remote. Photography and tattoo sessions are available in Gold Coast and by arrangement on the Sunshine Coast.",
  },
  {
    q: "What's your pricing like?",
    a: "Every project is quoted individually to reflect its unique scope. Enquire via the form and I'll send a tailored proposal within 2 business days.",
  },
  {
    q: "Can I commission a tattoo design only?",
    a: "Yes! Custom tattoo design (without the tattooing) is available as a standalone service. You'll receive a digital file to take to any tattoo artist.",
  },
];

/* ── FAQ Item ─────────────────────────────────── */
function FAQItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: i * 0.08 }}
      className="border-b border-[#FFD6E6] overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-[#1E0A14] group-hover:text-[#D94F74] transition-colors pr-4"
        >
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-[#D94F74] text-xl flex-shrink-0"
        >
          +
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          className="text-[#7A4D62] text-sm leading-relaxed pb-5"
        >
          {a}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Contact() {
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const formInView = useInView(formRef, { once: true, margin: "-80px" });
  const infoInView = useInView(infoRef, { once: true, margin: "-80px" });
  const faqInView = useInView(faqRef, { once: true, margin: "-80px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", service: "", message: "" });
  };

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
          className="absolute right-0 bottom-0 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(245,163,184,0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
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
              Let's Create Together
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
              Get in{" "}
              <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
                Touch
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
            Have a project in mind? Reach out and Barbara will personally respond within 2 business days.
          </motion.p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            {/* Info Column */}
            <div ref={infoRef} className="lg:col-span-2 space-y-10">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={infoInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7 }}
              >
                <div className="relative overflow-hidden mb-8">
                  <img
                    src={goldCoastImg}
                    alt="Gold Coast"
                    className="w-full h-52 object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(217,79,116,0.7) 0%, transparent 60%)",
                    }}
                  />
                  <div className="absolute bottom-5 left-5">
                    <p
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-white/80 text-xs tracking-widest uppercase"
                    >
                      Based in
                    </p>
                    <p
                      style={{ fontFamily: "'Playfair Display', serif" }}
                      className="text-white text-2xl italic"
                    >
                      Gold Coast, Australia
                    </p>
                  </div>
                </div>

                {[
                  { Icon: MapPin, label: "Location", value: "Gold Coast, QLD, Australia" },
                  { Icon: Mail, label: "Email", value: "hello@rubytropical.studio" },
                  { Icon: Instagram, label: "Instagram", value: "@rubytropical.studio" },
                  { Icon: Clock, label: "Studio Hours", value: "Mon–Sat, 9am–6pm AEST" },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                      style={{ background: "linear-gradient(135deg, #FFD6E6, #F5A3B8)" }}
                    >
                      <Icon size={16} className="text-[#D94F74]" />
                    </div>
                    <div>
                      <p
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="text-xs text-[#B08090] tracking-wider uppercase mb-0.5"
                      >
                        {label}
                      </p>
                      <p
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="text-[#1E0A14] text-sm"
                      >
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Testimonial mini */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={infoInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="p-6"
                style={{
                  background: "linear-gradient(135deg, #FFF0F7, #FFE4EF)",
                  border: "1px solid #FFD6E6",
                }}
              >
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-[#D94F74] text-[#D94F74]" />
                  ))}
                </div>
                <p
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-[#1E0A14] italic text-sm leading-relaxed mb-3"
                >
                  "Barbara listened to everything I wanted and the whole experience was so calm and beautiful."
                </p>
                <p
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  className="text-xs text-[#D94F74]"
                >
                  Cassie N. · Tattoo Client
                </p>
              </motion.div>
            </div>

            {/* Form */}
            <div ref={formRef} className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={formInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="p-8 md:p-12"
                style={{
                  background:
                    "linear-gradient(145deg, #FFF5F8, white)",
                  border: "1px solid #FFD6E6",
                }}
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center min-h-[400px] text-center gap-4"
                  >
                    <div
                      className="w-16 h-16 flex items-center justify-center text-white text-2xl"
                      style={{
                        background: "linear-gradient(135deg, #D94F74, #FF8FAB)",
                      }}
                    >
                      ✓
                    </div>
                    <h3
                      style={{ fontFamily: "'Playfair Display', serif" }}
                      className="text-2xl text-[#1E0A14]"
                    >
                      Message Sent!
                    </h3>
                    <p
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-[#7A4D62] max-w-xs"
                    >
                      Barbara will be in touch within 2 business days. Can't wait to create with you!
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div>
                      <label
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="block text-xs tracking-wider uppercase text-[#B08090] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Mia Laurent"
                        className="w-full bg-transparent border-b border-[#FFD6E6] pb-3 text-[#1E0A14] placeholder-[#D4B0BC] outline-none focus:border-[#D94F74] transition-colors"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      />
                    </div>

                    <div>
                      <label
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="block text-xs tracking-wider uppercase text-[#B08090] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="hello@youremail.com"
                        className="w-full bg-transparent border-b border-[#FFD6E6] pb-3 text-[#1E0A14] placeholder-[#D4B0BC] outline-none focus:border-[#D94F74] transition-colors"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      />
                    </div>

                    <div>
                      <label
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="block text-xs tracking-wider uppercase text-[#B08090] mb-2"
                      >
                        Service Interested In
                      </label>
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-transparent border-b border-[#FFD6E6] pb-3 text-[#1E0A14] outline-none focus:border-[#D94F74] transition-colors appearance-none"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                        className="block text-xs tracking-wider uppercase text-[#B08090] mb-2"
                      >
                        Tell Us About Your Project
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share your vision, ideas, and any details that feel important..."
                        className="w-full bg-transparent border-b border-[#FFD6E6] pb-3 text-[#1E0A14] placeholder-[#D4B0BC] outline-none focus:border-[#D94F74] transition-colors resize-none"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 text-white text-sm tracking-wider uppercase flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                      style={{
                        background: "linear-gradient(135deg, #D94F74, #FF8FAB)",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      Send Enquiry
                      <ArrowUpRight size={15} />
                    </motion.button>

                    <p
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      className="text-center text-xs text-[#B08090]"
                    >
                      Usually responds within 2 business days
                    </p>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="py-20 md:py-28"
        style={{ background: "linear-gradient(180deg, #FFF5F8, #FDFAFB)" }}
      >
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <div ref={faqRef} className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={faqInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55 }}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="text-xs text-[#D94F74] tracking-[0.25em] uppercase"
            >
              Common Questions
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={faqInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 }}
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-[clamp(2rem,4vw,3rem)] text-[#1E0A14] mt-3 leading-tight"
            >
              Frequently Asked{" "}
              <span className="italic bg-gradient-to-r from-[#D94F74] to-[#FF8FAB] bg-clip-text text-transparent">
                Questions
              </span>
            </motion.h2>
          </div>

          <div>
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} i={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
