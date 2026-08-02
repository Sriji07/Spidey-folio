"use client";

import { motion } from "framer-motion";

interface StatusChipProps {
    status?: string;
    color?: string;
}

export default function StatusChip({
    status = "ONLINE",
    color = "bg-green-400",
}: StatusChipProps) {
    return (
        <div className="flex items-center gap-3">
            <motion.div
                animate={{
                    scale: [1, 1.35, 1],
                    opacity: [0.5, 1, 0.5],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                }}
                className={`h-3 w-3 rounded-full ${color}`}
            />

            <span className="font-mono text-sm uppercase tracking-[0.35em] text-green-300">
                {status}
            </span>
        </div>
    );
}