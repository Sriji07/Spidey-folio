"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { useMouseParallax } from "@/hooks/useMouseParallax";

export default function HeroBackground() {
    const { x, y } = useMouseParallax(18);

    return (
        <motion.div
            animate={{
                x,
                y,
                scale: 1.05,
            }}
            transition={{
                type: "spring",
                stiffness: 40,
                damping: 20,
            }}
            className="absolute inset-0 -z-20 overflow-hidden"
        >
            {/* Mobile */}
            <div className="absolute inset-0 md:hidden">
                <Image
                    fill
                    priority
                    src="/images/hero/background-mobile.png"
                    alt="Spider-Verse Background"
                    sizes="100vw"
                    quality={75}
                    className="object-cover"
                />
            </div>

            {/* Desktop */}
            <div className="fixed inset-0 hidden md:block">
                <Image
                    fill
                    priority
                    src="/images/hero/background.png"
                    alt="Spider-Verse Background"
                    sizes="100vw"
                    quality={75}
                    className="object-cover brightness-[0.72]"
                />
            </div>
        </motion.div>
    );
}