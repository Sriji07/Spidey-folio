"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section
            id="about"
            className="relative overflow-hidden py-32"
        >
            <div className="mx-auto max-w-7xl px-6">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-20 text-center"
                >
                    <p className="mb-3 tracking-[0.3em] uppercase text-[var(--secondary)]">
                        About Me
                    </p>

                    <h2 className="heading text-5xl md:text-6xl">
                        Friendly Neighborhood
                        <br />
                        Software Engineer
                    </h2>
                </motion.div>

                {/* Main Content */}
                <div className="grid items-center gap-16 lg:grid-cols-2">

                    {/* Left */}

                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        TODO Profile Card
                    </motion.div>

                    {/* Right */}

                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="mb-6 text-lg leading-8 text-[var(--text-secondary)]">
                            I'm Srijita Mallick, an Information Technology graduate
                            passionate about building modern web applications,
                            AI-powered solutions, and clean user experiences.
                        </p>

                        <p className="text-lg leading-8 text-[var(--text-secondary)]">
                            I enjoy transforming ideas into products using
                            Next.js, React, Java, Python, and modern cloud
                            technologies while continuously exploring artificial
                            intelligence and software engineering.
                        </p>
                    </motion.div>

                </div>

            </div>
        </section>
    );
}