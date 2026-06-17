import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: "coral" | "gold" | "rose" | "lavender";
  onClick?: () => void;
}

const glowStyles = {
  coral: "shadow-[0_18px_45px_rgba(230,111,73,0.18)]",
  gold: "shadow-[0_18px_45px_rgba(220,169,73,0.18)]",
  rose: "shadow-[0_18px_45px_rgba(225,105,132,0.16)]",
  lavender: "shadow-[0_18px_45px_rgba(142,111,220,0.16)]",
};

export default function GlassCard({
  children,
  className = "",
  glow = "coral",
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      whileTap={onClick ? { scale: 0.99 } : undefined}
      onClick={onClick}
      className={[
        "rounded-[20px] border border-white/70 bg-white/65 p-4 backdrop-blur-xl transition duration-200",
        "shadow-[0_14px_35px_rgba(137,77,52,0.10)]",
        glowStyles[glow],
        onClick
          ? "cursor-pointer hover:-translate-y-0.5 hover:bg-white/75"
          : "",
        className,
      ].join(" ")}
    >
      {children}
    </motion.div>
  );
}
