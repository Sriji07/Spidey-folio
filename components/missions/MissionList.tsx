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
                p-4
                backdrop-blur-xl
                sm:p-6
            "
        >

            {/* Header */}

            <div className="mb-3 sm:mb-6">

                <p
                    className="
                        font-mono
                        text-[8px]
                        uppercase
                        tracking-[0.28em]
                        text-cyan-300
                        sm:text-xs
                        sm:tracking-[0.35em]
                    "
                >
                    Spider Database
                </p>

                <h3
                    className="
                        heading
                        mt-1
                        text-xl
                        sm:mt-2
                        sm:text-3xl
                    "
                >
                    Mission Board
                </h3>

            </div>

            {/* Mission List */}

            <div className="space-y-1.5 sm:space-y-4">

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
                                rounded-xl
                                border
                                p-2.5
                                text-left
                                transition-all
                                duration-300
                                sm:rounded-2xl
                                sm:p-5

                                ${active
                                    ? "border-cyan-400 bg-cyan-500/10 shadow-[0_0_20px_rgba(34,211,238,.2)]"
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
                                    w-[2px]
                                    bg-cyan-400
                                    sm:w-1
                                "
                            />

                            {/* Mission Code */}

                            <p
                                className="
                                    font-mono
                                    text-[8px]
                                    uppercase
                                    tracking-[0.25em]
                                    text-cyan-300
                                    sm:text-xs
                                    sm:tracking-[0.35em]
                                "
                            >
                                {mission.code}
                            </p>

                            {/* Mission Title */}

                            <h4
                                className="
                                    mt-0.5
                                    text-base
                                    font-bold
                                    text-white
                                    sm:mt-2
                                    sm:text-xl
                                "
                            >
                                {mission.title}
                            </h4>

                            {/* Classification */}

                            <p
                                className="
                                    mt-0.5
                                    text-[10px]
                                    text-slate-400
                                    sm:mt-2
                                    sm:text-sm
                                "
                            >
                                {mission.classification}
                            </p>

                            {/* Status */}

                            <div
                                className="
                                    mt-2
                                    flex
                                    items-center
                                    justify-between
                                    sm:mt-5
                                "
                            >

                                <div
                                    className="
                                        flex
                                        items-center
                                        gap-1
                                        text-green-400
                                        sm:gap-2
                                    "
                                >

                                    <CheckCircle2
                                        size={11}
                                        className="sm:h-4 sm:w-4"
                                    />

                                    <span className="text-[9px] sm:text-sm">
                                        {mission.status}
                                    </span>

                                </div>

                                {active && (
                                    <motion.div
                                        layoutId="activeMission"
                                        className="
                                            rounded-full
                                            bg-cyan-400
                                            px-2
                                            py-0.5
                                            text-[8px]
                                            font-semibold
                                            text-slate-950
                                            sm:px-3
                                            sm:py-1
                                            sm:text-xs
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