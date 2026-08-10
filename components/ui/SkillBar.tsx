"use client";

import { motion } from "framer-motion";
import TerminalBadge from "./TerminalBadge";

interface SkillBarProps {
    title: string;
    level: number;
    tech: string[];
}

export default function SkillBar({
    title,
    level,
    tech,
}: SkillBarProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 sm:mb-10"
        >
            {/* Skill Header */}
            <div className="flex items-center justify-between gap-3">
                <span
                    className="
                        font-mono
                        text-xs
                        tracking-[0.15em]
                        text-cyan-300
                        sm:text-sm
                        sm:tracking-[0.25em]
                        md:tracking-[0.3em]
                    "
                >
                    {title}
                </span>

                <span
                    className="
                        shrink-0
                        font-mono
                        text-xs
                        text-cyan-400
                        sm:text-sm
                    "
                >
                    {level}%
                </span>
            </div>

            {/* Progress Bar */}
            <div
                className="
                    mt-3
                    h-1.5
                    overflow-hidden
                    rounded-full
                    bg-white/10
                    sm:mt-4
                    sm:h-2
                "
            >
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 1.2,
                        ease: "easeOut",
                    }}
                    className="
                        h-full
                        rounded-full
                        bg-gradient-to-r
                        from-cyan-400
                        via-blue-400
                        to-pink-400
                    "
                />
            </div>

            {/* Technologies */}
            <div
                className="
                    mt-3
                    flex
                    flex-wrap
                    gap-1.5
                    sm:mt-4
                    sm:gap-2
                "
            >
                {tech.map((item, index) => (
                    <TerminalBadge
                        key={item}
                        text={item}
                        delay={index * 0.08}
                    />
                ))}
            </div>
        </motion.div>
    );
}