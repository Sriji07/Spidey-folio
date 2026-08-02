"use client";

import { motion } from "framer-motion";

interface TerminalBadgeProps {
    text: string;
    delay?: number;
}

export default function TerminalBadge({
    text,
    delay = 0,
}: TerminalBadgeProps) {
    return (
        <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                delay,
                duration: 0.35,
            }}
            className="
                rounded-md
                border
                border-cyan-400/20
                bg-cyan-400/5
                px-3
                py-1
                font-mono
                text-xs
                tracking-wide
                text-cyan-300
            "
        >
            [{text}]
        </motion.span>
    );
}