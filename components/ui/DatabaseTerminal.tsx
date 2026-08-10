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
        <div className="flex flex-col gap-1.5 py-3 sm:gap-2 sm:py-4">
            <p
                className="
                    font-mono
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    text-slate-500
                    sm:text-xs
                    sm:tracking-[0.3em]
                "
            >
                {label}
            </p>

            <div className="text-sm text-white sm:text-base">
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
                rounded-2xl
                border
                border-cyan-400/20
                bg-slate-950/55
                backdrop-blur-xl
                shadow-[0_0_60px_rgba(34,211,238,.08)]
                sm:rounded-3xl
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

            <div
                className="
                    p-5
                    sm:p-7
                    md:p-10
                "
            >
                <InfoRow label="STATUS">
                    <StatusChip status={profile.status} />
                </InfoRow>

                <InfoRow label="SPECIALIZATION">
                    <span
                        className="
                            heading
                            text-2xl
                            leading-tight
                            sm:text-3xl
                        "
                    >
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
                    <span className="font-semibold text-pink-300">
                        {profile.graduation}
                    </span>
                </InfoRow>

                <div
                    className="
                        my-6
                        h-px
                        bg-gradient-to-r
                        from-transparent
                        via-cyan-400/30
                        to-transparent
                        sm:my-8
                        md:my-10
                    "
                />

                <PrimaryAbilities />
            </div>
        </motion.div>
    );
}