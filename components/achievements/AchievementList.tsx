"use client";

import { motion } from "framer-motion";
import {
    Code2,
    Trophy,
    Flame,
    Cloud,
    GraduationCap,
    ShieldCheck,
} from "lucide-react";

interface Achievement {
    id: number;
    code: string;
    title: string;
    category: string;
    status: string;
}

interface Props {
    achievements: Achievement[];
    selected: number;
    setSelected: (index: number) => void;
}

const categoryColors: Record<string, string> = {
    Coding: "text-cyan-400",
    Certification: "text-amber-400",
    Conference: "text-violet-400",
    Leadership: "text-pink-400",
};

export default function AchievementList({
    achievements,
    selected,
    setSelected,
}: Props) {
    return (
        <div
            className="
        rounded-3xl
        border
        border-cyan-400/20
        bg-slate-950/60
        backdrop-blur-xl
        overflow-hidden
      "
        >
            {/* Header */}

            <div className="border-b border-cyan-400/10 p-6">

                <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan-300">
                    Spider Archivements
                </p>

                <h3 className="heading mt-2 text-3xl">
                    Records
                </h3>

            </div>

            {/* Records */}

            <div className="divide-y divide-slate-800">

                {achievements.map((item, index) => {

                    const active = selected === index;

                    return (
                        <motion.button
                            key={item.id}
                            whileHover={{ x: 6 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelected(index)}
                            className={`
                relative
                flex
                w-full
                items-center
                gap-4
                px-6
                py-5
                text-left
                transition-all
                duration-300
                ${active
                                    ? "bg-cyan-500/10"
                                    : "hover:bg-white/[0.03]"
                                }
              `}
                        >
                            {/* Left Active Bar */}

                            {active && (
                                <motion.div
                                    layoutId="achievement-active"
                                    className="
                    absolute
                    left-0
                    top-0
                    h-full
                    w-1
                    bg-cyan-400
                  "
                                />
                            )}



                            {/* Content */}

                            <div className="flex-1">

                                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-300">
                                    {item.code}
                                </p>

                                <h4 className="mt-1 font-semibold text-white">
                                    {item.title}
                                </h4>

                                <p className="text-sm text-slate-400">
                                    {item.category}
                                </p>

                            </div>

                            {/* Status */}

                            <div
                                className="
                  rounded-full
                  border
                  border-emerald-500/30
                  bg-emerald-500/10
                  px-3
                  py-1
                  text-[10px]
                  uppercase
                  tracking-[0.25em]
                  text-emerald-400
                "
                            >
                                {item.status}
                            </div>

                        </motion.button>
                    );
                })}

            </div>
        </div>
    );
}