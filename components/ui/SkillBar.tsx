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
            className="mb-10"
        >
            <div className="mb-3 flex justify-between">

                <span className="font-mono tracking-[0.3em] text-cyan-300">
                    {title}
                </span>

                <span className="font-mono text-cyan-400">
                    {level}%
                </span>

            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">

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

            <div className="mt-4 flex flex-wrap gap-2">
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