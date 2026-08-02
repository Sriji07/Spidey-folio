"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const TITLE = "SPIDER ABILITIES ARCHIVE";

export default function DatabaseHeader() {
    const [text, setText] = useState("");

    useEffect(() => {
        let index = 0;

        const interval = setInterval(() => {
            setText(TITLE.slice(0, index + 1));
            index++;

            if (index >= TITLE.length) {
                clearInterval(interval);
            }
        }, 60);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="mb-20 text-center">

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: .5 }}
                className="mb-3 font-mono uppercase tracking-[0.5em] text-cyan-300"
            >
                Authorized Access Only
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
                whileInView={{ width: 220 }}
                transition={{
                    delay: 1.7,
                    duration: .8
                }}
                className="mx-auto mt-6 h-[2px] bg-cyan-400"
            />

        </div>
    );
}