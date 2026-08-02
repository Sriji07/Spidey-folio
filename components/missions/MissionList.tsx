"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface Mission {
    id: number;
    code: string;
    title: string;
    status: string;
    classification: string;
}

interface Props {
    missions: Mission[];
    activeMission: number;
    setActiveMission: (index: number) => void;
}

export default function MissionList({
    missions,
    activeMission,
    setActiveMission,
}: Props) {
    return (
        <div
            className="
        rounded-3xl
        border
        border-cyan-400/20
        bg-slate-950/60
        backdrop-blur-xl
        p-6
        h-fit
      "
        >
            <div className="mb-6">

                <p className="font-mono uppercase tracking-[0.35em] text-cyan-300 text-xs">
                    Spider Database
                </p>

                <h3 className="heading text-3xl mt-2">
                    Mission Board
                </h3>

            </div>

            <div className="space-y-4">

                {missions.map((mission, index) => {

                    const active = activeMission === index;

                    return (
                        <motion.button
                            key={mission.id}
                            whileHover={{
                                scale: 1.02,
                                x: 5,
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            onClick={() => setActiveMission(index)}
                            className={`
                relative
                w-full
                overflow-hidden
                rounded-2xl
                border
                p-5
                text-left
                transition-all
                duration-300
                ${active
                                    ? "border-cyan-400 bg-cyan-500/10 shadow-[0_0_30px_rgba(34,211,238,.25)]"
                                    : "border-slate-800 hover:border-cyan-400/30"
                                }
              `}
                        >
                            {/* Animated left bar */}

                            <motion.div
                                animate={{
                                    opacity: active ? 1 : 0,
                                }}
                                className="
                  absolute
                  left-0
                  top-0
                  h-full
                  w-1
                  bg-cyan-400
                "
                            />

                            <p className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-300">
                                {mission.code}
                            </p>

                            <h4 className="mt-2 text-xl font-bold text-white">
                                {mission.title}
                            </h4>

                            <p className="mt-2 text-sm text-slate-400">
                                {mission.classification}
                            </p>

                            <div className="mt-5 flex items-center justify-between">

                                <div className="flex items-center gap-2 text-green-400">

                                    <CheckCircle2 size={16} />

                                    <span className="text-sm">
                                        {mission.status}
                                    </span>

                                </div>

                                {active && (
                                    <motion.div
                                        layoutId="activeMission"
                                        className="
                      rounded-full
                      bg-cyan-400
                      px-3
                      py-1
                      text-xs
                      font-semibold
                      text-slate-950
                    "
                                    >
                                        ACTIVE
                                    </motion.div>
                                )}

                            </div>

                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}