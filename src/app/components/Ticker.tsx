import { motion } from "motion/react";

const items = [
  "Graphic Design",
  "✦",
  "Illustration",
  "✦",
  "Photography",
  "✦",
  "Tattoo Artistry",
  "✦",
  "Brand Identity",
  "✦",
  "Creative Direction",
  "✦",
  "Visual Storytelling",
  "✦",
  "Art Prints",
  "✦",
];

export function Ticker() {
  return (
    <div
      className="py-4 overflow-hidden border-y"
      style={{ borderColor: "#FFD6E6", backgroundColor: "#FFF5F8" }}
    >
      <div className="flex">
        <motion.div
          className="flex items-center gap-10 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          {[...items, ...items].map((item, i) => (
            <span
              key={i}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className={`text-sm tracking-widest uppercase ${
                item === "✦"
                  ? "text-[#FFB5C8] text-xs"
                  : "text-[#D94F74]"
              }`}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
