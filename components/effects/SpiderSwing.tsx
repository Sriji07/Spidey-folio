"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function SpiderSwing() {
    return (
        <motion.div
            initial={{
                x: "120vw",
                y: "-20vh",
                rotate: 40,
                opacity: 0,
            }}
            animate={{
                x: "-25vw",
                y: "75vh",   // Ends around 3/4 down the screen
                rotate: -45,
                opacity: 1,
            }}
            transition={{
                duration: 5.5, // Slower, more cinematic
                ease: [0.25, 0.8, 0.25, 1],
                delay: 1,
            }}
            className="
                fixed
                top-0
                left-0
                z-30
                pointer-events-none
            "
        >
            {/* Web */}
            <div
                className="
                    absolute
                    -top-[75vh]
                    left-1/2
                    h-[75vh]
                    w-[2px]
                    -translate-x-1/2
                    bg-gradient-to-b
                    from-white
                    via-white/80
                    to-transparent
                "
            />

            {/* Spider */}
            <motion.div
                animate={{
                    rotate: [8, -8, 6, -4, 0], // Slight body sway
                }}
                transition={{
                    duration: 5.5,
                    ease: "easeInOut",
                }}
            >
                <Image
                    src="/images/spider/spider-swing.png"
                    alt="Spider Swing"
                    width={170}
                    height={170}
                    priority
                    draggable={false}
                    className="select-none"
                />
            </motion.div>
        </motion.div>
    );
}