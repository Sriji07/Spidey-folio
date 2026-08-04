"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroBackground() {
    return (
        <motion.div
            animate={{
                scale: [1.02, 1.06, 1.02],
                opacity: [0.96, 1, 0.96],
            }}
            transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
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