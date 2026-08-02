"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { achievements } from "@/constants/achievements";
import AchievementList from "./AchievementList";
import AchievementDetails from "./AchievementDetails";

export default function Achievements() {
    const [selected, setSelected] = useState(0);

    const achievement = achievements[selected];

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

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-14 text-center"
                >
                    <p className="font-mono uppercase tracking-[0.45em] text-cyan-300 text-sm">
                        Spider Verse Achievements
                    </p>

                    <h2 className="heading mt-4 text-8xl">
                        ACCOLADES
                    </h2>


                </motion.div>

                <div className="grid gap-8 lg:grid-cols-[320px_1fr]">

                    <AchievementList
                        achievements={achievements}
                        selected={selected}
                        setSelected={setSelected}
                    />

                    <AchievementDetails achievement={achievement} />

                </div>

            </div>

        </section>
    );
}