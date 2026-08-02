"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { missions } from "@/constants/missions";
import MissionList from "./MissionList";
import MissionDossier from "./MissionDossier";

export default function MissionControl() {
    const [activeMission, setActiveMission] = useState(0);

    const mission = missions[activeMission];

    return (
        <section
            id="missions"
            className="relative min-h-screen overflow-hidden px-6 py-20"
        >
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10 overflow-hidden">

                <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[180px]" />

                <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-pink-500/10 blur-[180px]" />

                {/* Grid */}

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

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center"
                >
                    <p className="font-mono text-cyan-300 uppercase tracking-[0.45em] text-sm">
                        Spider Projects Center
                    </p>

                    <h2 className="heading mt-4 text-8xl">
                        MISSION CONTROL
                    </h2>


                </motion.div>

                {/* Main Layout */}

                <div className="grid gap-8 lg:grid-cols-[330px_1fr]">

                    <MissionList
                        missions={missions}
                        activeMission={activeMission}
                        setActiveMission={setActiveMission}
                    />

                    <MissionDossier mission={mission} />

                </div>

            </div>
        </section>
    );
}