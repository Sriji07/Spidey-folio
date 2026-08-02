"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck } from "lucide-react";

interface Achievement {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    status: string;
    category: string;
    link: string;
}

interface Props {
    achievement: Achievement;
}

export default function AchievementDetails({
    achievement,
}: Props) {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-slate-950/60 backdrop-blur-xl p-8"
            >
                {/* Background Glow */}

                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

                {/* Scan Line */}

                <motion.div
                    animate={{ y: ["-100%", "450%"] }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="pointer-events-none absolute left-0 top-0 h-24 w-full bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent"
                />

                {/* Spider Watermark */}

                <div className="pointer-events-none absolute right-8 top-6 opacity-5">
                    <span className="text-[180px]">🕷</span>
                </div>

                {/* Header */}

                <div className="relative z-10">
                    <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan-300">
                        Spider Society Archive
                    </p>

                    <h2 className="heading mt-4 text-5xl">
                        {achievement.title}
                    </h2>

                    <p className="mt-3 text-xl text-cyan-300">
                        {achievement.subtitle}
                    </p>
                </div>

                {/* Divider */}

                <div className="my-10 h-px bg-gradient-to-r from-cyan-400/40 via-cyan-400/10 to-transparent" />

                {/* Status */}

                <div className="flex flex-wrap gap-16">

                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
                            STATUS
                        </p>

                        <div className="mt-3 flex items-center gap-2 text-emerald-400">
                            <BadgeCheck size={18} />
                            <span>{achievement.status}</span>
                        </div>
                    </div>

                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
                            CATEGORY
                        </p>

                        <p className="mt-3 text-white">
                            {achievement.category}
                        </p>
                    </div>

                </div>

                {/* Divider */}

                <div className="my-10 h-px bg-gradient-to-r from-cyan-400/40 via-cyan-400/10 to-transparent" />

                {/* Description */}

                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-300">
                        Archive Notes
                    </p>

                    <p className="mt-5 max-w-3xl leading-8 text-slate-300">
                        {achievement.description}
                    </p>
                </div>

                {/* Button */}

                {achievement.link !== "#" && (
                    <a
                        href={achievement.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-10 inline-flex items-center gap-3 rounded-full border border-cyan-400/30 px-6 py-3 text-cyan-300 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(34,211,238,.35)]"
                    >
                        Access Credential

                        <ArrowUpRight size={18} />
                    </a>
                )}
            </motion.div>
        </AnimatePresence>
    );
}