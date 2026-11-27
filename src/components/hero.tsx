"use client";

import { motion } from "motion/react";
import TileHeader from "@/components/tile-header";

export default function Hero() {
    return (
        // Section tray wrapper: ready to animate independently while <Background /> stays fixed
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative flex min-h-screen w-full items-center justify-center px-4"
        >
            <TileHeader text={"Erbaz\nKamran"} />
        </motion.section>
    );
}
