"use client";

import { motion } from "framer-motion";
import SkillBar from "./SkillBar";
import { profile } from "@/constants/profile";

export default function PrimaryAbilities() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="pt-2"
        >
            <div className="mb-8 flex items-center gap-3">

                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />

                <h3 className="heading text-3xl text-white">
                    PRIMARY ABILITIES
                </h3>

            </div>

            {profile.abilities.map((ability) => (
                <SkillBar
                    key={ability.title}
                    title={ability.title}
                    level={ability.level}
                    tech={ability.tech}
                />
            ))}
        </motion.div>
    );
}