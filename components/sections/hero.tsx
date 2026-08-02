"use client";
import { motion } from "framer-motion";

import PrimaryButton from "../ui/primaryButton";
import ScrollIndicator from "../effects/ScrollIndicator";
import GradientOverlay from "../effects/GradientOverlay";
import Vignette from "../effects/Vignette";
import { containerVariants } from "@/animations/hero";
import SpiderSwing from "../effects/SpiderSwing";
import HeroBackground from "../effects/HeroBackground";

export default function Hero() {
    return (
        <section
            className="
      relative
      flex
      min-h-screen
      items-center
      justify-center
    overflow-hidden
      px-6
      "
        >

            <SpiderSwing />


            {/* Hero Content */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="relative z-20 mx-auto flex min-h-screen flex-col items-center justify-center px-6 text-center"
            >
                <div
                    className="
        relative
        z-10
        mx-auto
        flex
        max-w-5xl
        flex-col
        items-center
        text-center
        "
                >
                    <motion.p
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="
          mb-4
          text-lg
          tracking-wide
          text-[var(--secondary)]
          "
                    >
                        Hi, I'm
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: 0.2,
                            duration: 0.6,
                        }}
                        className="
          heading
          text-6xl
          font-bold
          md:text-8xl
          "
                    >
                        Srijita Mallick
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            delay: 0.5,
                            duration: 0.6,
                        }}
                        className="
          mt-5
          text-2xl
          font-medium
          text-[var(--text-secondary)]
          md:text-3xl
          "
                    >
                        Software Engineer • AI Enthusiast
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            delay: 0.8,
                            duration: 0.6,
                        }}
                        className="
          mt-8
          max-w-2xl
          text-lg
          leading-8
          text-[var(--text-secondary)]
          "
                    >
                        Building intelligent applications with modern web technologies,
                        thoughtful design, and a passion for solving real-world problems.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: 1.1,
                            duration: 0.6,
                        }}
                        className="mt-12"
                    >
                        <PrimaryButton text="Download Resume" />
                    </motion.div>
                </div>
            </motion.div>

            <ScrollIndicator />

        </section>
    );
}