"use client";

import { motion } from "framer-motion";
import { profile } from "@/constants/profile";
import StatusChip from "./StatusChip";
import PrimaryAbilities from "./PrimaryAbilities";

function InfoRow({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="grid grid-cols-[180px_1fr] gap-6 py-4 border-b border-cyan-400/10 last:border-none">
            <span className="font-mono uppercase tracking-[0.35em] text-cyan-300 text-sm">
                {label}
            </span>

            <div className="text-white">
                {children}
            </div>
        </div>
    );
}

export default function DatabaseTerminal() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-cyan-400/20
                bg-slate-950/55
                backdrop-blur-xl
                shadow-[0_0_60px_rgba(34,211,238,.08)]
            "
        >
            {/* Animated scan line */}
            <motion.div
                animate={{
                    y: ["-100%", "110%"],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "linear",
                }}
                className="
                    absolute
                    inset-x-0
                    h-[2px]
                    bg-cyan-300/40
                    blur-sm
                "
            />

            <div className="p-10">

                <InfoRow label="STATUS">
                    <StatusChip status={profile.status} />
                </InfoRow>

                <InfoRow label="SPECIALIZATION">
                    <span className="heading text-3xl">
                        {profile.specialization}
                    </span>
                </InfoRow>

                <InfoRow label="DEGREE">
                    {profile.degree}
                </InfoRow>

                <InfoRow label="ACADEMY">
                    {profile.base}
                </InfoRow>

                <InfoRow label="GRADUATION">
                    <span className="text-pink-300 font-semibold">
                        {profile.graduation}
                    </span>
                </InfoRow>

                <div className="my-10 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                <PrimaryAbilities />


            </div>

        </motion.div>
    );
}