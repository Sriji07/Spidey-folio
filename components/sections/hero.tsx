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
                px-4
                sm:px-6
            "
        >
            <SpiderSwing />

            {/* Hero Content */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="
                    relative
                    z-20
                    mx-auto
                    flex
                    min-h-screen
                    w-full
                    flex-col
                    items-center
                    justify-center
                    px-2
                    text-center
                    sm:px-6
                "
            >
                <div
                    className="
                        relative
                        z-10
                        mx-auto
                        flex
                        w-full
                        max-w-5xl
                        flex-col
                        items-center
                        text-center
                    "
                >
                    {/* Greeting */}
                    <motion.p
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="
                            mb-3
                            text-base
                            tracking-wide
                            text-[var(--secondary)]
                            sm:mb-4
                            sm:text-lg
                        "
                    >
                        Hi, I'm
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: 0.2,
                            duration: 0.6,
                        }}
                        className="
                            heading
                            text-4xl
                            font-bold
                            leading-tight
                            sm:text-6xl
                            md:text-8xl
                        "
                    >
                        Srijita Mallick
                    </motion.h1>

                    {/* Role */}
                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            delay: 0.5,
                            duration: 0.6,
                        }}
                        className="
                            mt-4
                            text-lg
                            font-medium
                            leading-relaxed
                            text-[var(--text-secondary)]
                            sm:mt-5
                            sm:text-2xl
                            md:text-3xl
                        "
                    >
                        Software Engineer • AI Enthusiast
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            delay: 0.8,
                            duration: 0.6,
                        }}
                        className="
                            mt-6
                            max-w-[340px]
                            text-sm
                            leading-6
                            text-slate-300
                            sm:mt-8
                            sm:max-w-2xl
                            sm:text-base
                            sm:leading-7
                            md:text-lg
                            md:leading-8
                        "
                    >
                        I'm an Information Technology graduate with internship
                        experience in backend development using Java, Spring Boot,
                        and AWS. I've built scalable REST APIs and AI-powered
                        full-stack applications, with a strong foundation in data
                        structures, algorithms, cloud technologies, and
                        problem-solving. I'm passionate about building impactful
                        software and continuously learning new technologies.
                    </motion.p>

                    {/* Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: 1.1,
                            duration: 0.6,
                        }}
                        className="mt-8 sm:mt-12"
                    >
                        <PrimaryButton
                            text="Contact Me"
                            href="#contact"
                        />
                    </motion.div>
                </div>
            </motion.div>

            <ScrollIndicator />
        </section>
    );
}