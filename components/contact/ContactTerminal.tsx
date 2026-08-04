"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const TITLE = "COMMUNICATION TERMINAL";

export default function ContactTerminal() {
    const [text, setText] = useState("");

    const headerRef = useRef<HTMLDivElement>(null);

    const isInView = useInView(headerRef, {
        once: true,
        amount: 0.5,
    });

    useEffect(() => {
        if (!isInView) return;

        let index = 0;

        const interval = setInterval(() => {
            setText(TITLE.slice(0, index + 1));
            index++;

            if (index >= TITLE.length) {
                clearInterval(interval);
            }
        }, 60);

        return () => clearInterval(interval);
    }, [isInView]);

    return (
        <section
            id="contact"
            className="relative min-h-screen overflow-hidden px-6 py-24"
        >
            {/* Background */}

            <div className="absolute inset-0 -z-10 overflow-hidden">

                <div className="absolute left-10 top-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[170px]" />

                <div className="absolute right-10 bottom-10 h-[450px] w-[450px] rounded-full bg-pink-500/10 blur-[170px]" />

                <div
                    className="
                        absolute
                        inset-0
                        opacity-[0.04]
                        [background-image:linear-gradient(to_right,#22d3ee_1px,transparent_1px),linear-gradient(to_bottom,#22d3ee_1px,transparent_1px)]
                        [background-size:70px_70px]
                    "
                />

                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">

                    <span className="text-[28rem]">
                        🕷
                    </span>

                </div>

            </div>

            <div className="mx-auto max-w-7xl">

                {/* Header */}

                <div
                    ref={headerRef}
                    className="mb-20 text-center"
                >

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="mb-3 font-mono uppercase tracking-[0.5em] text-cyan-300"
                    >
                        Spider Society Network
                    </motion.p>

                    <h2
                        className="
                            heading
                            text-5xl
                            md:text-8xl
                            uppercase
                            tracking-[0.15em]
                            text-white
                        "
                    >
                        {text}

                        <span className="animate-pulse text-cyan-400">
                            |
                        </span>

                    </h2>

                    <motion.div
                        initial={{ width: 0 }}
                        animate={
                            isInView
                                ? { width: 220 }
                                : { width: 0 }
                        }
                        transition={{
                            delay: TITLE.length * 0.06 + 0.2,
                            duration: 0.8,
                        }}
                        className="mx-auto mt-6 h-[2px] bg-cyan-400"
                    />

                </div>

                {/* Main Layout */}

                <div className="grid gap-8 lg:grid-cols-[380px_1fr]">

                    <ContactInfo />

                    <ContactForm />

                </div>

            </div>

        </section>
    );
}