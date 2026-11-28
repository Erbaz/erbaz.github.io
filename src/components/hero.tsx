import { motion } from "motion/react";
import GlowingText from "@/components/glowing-text";
import TileHeader from "@/components/tile-header";
import HeroIntro from "@/components/hero-intro";

interface HeroProps {
  visible?: boolean;
}

export default function Hero({ visible = true }: HeroProps) {
  return (
    <div className="flex flex-col items-center">
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-6"
      >
        <GlowingText
          as="span"
          intensity="strong"
          className="font-geist-pixel text-sm tracking-widest text-amber-300/70 sm:text-base md:text-xl lg:text-2xl"
        >
          Hi! I am,
        </GlowingText>
      </motion.p>
      <TileHeader text={"Erbaz\nKamran"} visible={visible} />
      <HeroIntro visible={visible} />
    </div>
  );
}
