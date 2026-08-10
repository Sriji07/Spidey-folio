"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { achievements } from "@/constants/achievements";
import AchievementList from "./AchievementList";
import AchievementDetails from "./AchievementDetails";

const TITLE = "ACCOLADES";

export default function Achievements() {
    const [selected, setSelected] = useState(0);
    const [text, setText] = useState("");

    const achievement = achievements[selected];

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
        <section
            id="achievements"
            className="relative min-h-screen overflow-hidden px-6 py-24"
        >
            {/* Background */}

            <div className="absolute inset-0 -z-10 overflow-hidden">

                <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[170px]" />

                <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-pink-500/10 blur-[170px]" />

                <div
                    className="
                        absolute
                        inset-0
                        opacity-[0.04]
                        [background-image:linear-gradient(to_right,#22d3ee_1px,transparent_1px),linear-gradient(to_bottom,#22d3ee_1px,transparent_1px)]
                        [background-size:70px_70px]
                    "
                />

            </div>

            <div className="mx-auto max-w-7xl">

                {/* Header */}

                <div className="mb-20 text-center">

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="mb-3 font-mono uppercase tracking-[0.5em] text-cyan-300"
                    >
                        Spider Verse Achievements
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
                            duration: 0.8,
                        }}
                        className="mx-auto mt-6 h-[2px] bg-cyan-400"
                    />

                </div>

                {/* Main Content */}

                {/* Main Content */}

                <div className="grid gap-8 lg:grid-cols-[320px_1fr]">

                    <AchievementList
                        achievements={achievements}
                        selected={selected}
                        setSelected={setSelected}
                    />

                    {/* Hidden on mobile, visible from md onwards */}
                    <div className="hidden md:block">
                        <AchievementDetails
                            achievement={achievement}
                        />
                    </div>

                </div>
            </div>

        </section>
    );
}