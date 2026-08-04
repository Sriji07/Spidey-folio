"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences } from "@/constants/experience";
import {
    Shield,
    Calendar,
    MapPin,
    Building2,
    Cpu,
    CheckCircle2,
} from "lucide-react";

const TITLE = "SUIT LABS";

export default function SuitLabs() {
    const [active, setActive] = useState(0);
    const [text, setText] = useState("");

    const exp = experiences[active];

    useEffect(() => {
        let index = 0;

        const interval = setInterval(() => {
            setText(TITLE.slice(0, index + 1));
            index++;

            if (index >= TITLE.length) {
                clearInterval(interval);
            }
        }, 60);

        return () => clearInterval(interval);
    }, []);

    return (
        <section
            id="experience"
            className="relative py-32 px-3 overflow-hidden"
        >
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />
                <div className="absolute right-20 bottom-0 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="mb-20 text-center">

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="mb-3 font-mono uppercase tracking-[0.5em] text-cyan-300"
                    >
                        Prototype Experience Center
                    </motion.p>

                    <h2
                        className="
                            heading
                            text-5xl
                            md:text-8xl
                            uppercase
                            tracking-[0.15em]
                            text-white
                        "
                    >
                        {text}

                        <span className="animate-pulse text-cyan-400">
                            |
                        </span>

                    </h2>

                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 220 }}
                        transition={{
                            delay: 1.7,
                            duration: 0.8,
                        }}
                        className="mx-auto mt-6 h-[2px] bg-cyan-400"
                    />

                </div>

                {/* Main Layout */}

                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* LEFT */}

                    <AnimatePresence mode="wait">

                        <motion.div
                            key={exp.id}
                            initial={{
                                opacity: 0,
                                rotate: -10,
                                scale: 0.8,
                            }}
                            animate={{
                                opacity: 1,
                                rotate: 0,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                rotate: 10,
                                scale: 0.8,
                            }}
                            transition={{
                                duration: 0.6,
                            }}
                            className="relative flex justify-center"
                        >

                            <div className="absolute h-80 w-80 rounded-full bg-cyan-400/20 blur-[120px]" />

                            <motion.div
                                animate={{
                                    y: [0, -12, 0],
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 4,
                                    ease: "easeInOut",
                                }}
                                className="
                                    relative
                                    h-[450px]
                                    w-[320px]
                                    rounded-[40px]
                                    border
                                    border-cyan-400/20
                                    bg-gradient-to-b
                                    from-slate-900
                                    to-slate-950
                                    backdrop-blur-xl
                                    shadow-[0_0_60px_rgba(34,211,238,.15)]
                                "
                            >

                                <div className="absolute inset-0 rounded-[40px] bg-[radial-gradient(circle_at_top,#22d3ee15,transparent_60%)]" />

                                <div className="flex h-full flex-col justify-center items-center">

                                    <Shield
                                        size={150}
                                        className="text-cyan-300"
                                    />

                                    <h3 className="heading text-4xl mt-6">
                                        {exp.suit}
                                    </h3>

                                    <span className="mt-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300 text-sm uppercase tracking-widest">
                                        ACTIVE SUIT
                                    </span>

                                </div>

                            </motion.div>

                        </motion.div>

                    </AnimatePresence>

                    {/* RIGHT */}

                    <AnimatePresence mode="wait">

                        <motion.div
                            key={exp.id}
                            initial={{
                                opacity: 0,
                                x: 60,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                            }}
                            exit={{
                                opacity: 0,
                                x: -60,
                            }}
                            transition={{
                                duration: 0.5,
                            }}
                            className="
                                rounded-3xl
                                border
                                border-cyan-400/20
                                bg-slate-950/60
                                backdrop-blur-xl
                                p-10
                            "
                        >

                            <h3 className="heading text-4xl">
                                {exp.role}
                            </h3>

                            <div className="mt-8 space-y-4">

                                <Info icon={<Building2 size={18} />}>
                                    {exp.company}
                                </Info>

                                <Info icon={<MapPin size={18} />}>
                                    {exp.location}
                                </Info>

                                <Info icon={<Calendar size={18} />}>
                                    {exp.duration}
                                </Info>

                            </div>

                            <div className="my-10 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                            <h4 className="font-mono text-cyan-300 tracking-[0.3em] uppercase text-sm">
                                Mission Log
                            </h4>

                            <div className="mt-6 space-y-4">

                                {exp.mission.map((item, i) => (

                                    <motion.div
                                        key={item}
                                        initial={{
                                            opacity: 0,
                                            x: 30,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            x: 0,
                                        }}
                                        transition={{
                                            delay: i * 0.15,
                                        }}
                                        className="flex gap-4"
                                    >

                                        <CheckCircle2
                                            className="text-cyan-400 mt-1"
                                            size={20}
                                        />

                                        <p className="text-slate-300">
                                            {item}
                                        </p>

                                    </motion.div>

                                ))}

                            </div>

                            <div className="mt-12">

                                <h4 className="font-mono text-cyan-300 tracking-[0.3em] uppercase text-sm flex items-center gap-2">
                                    <Cpu size={16} />
                                    Tech Modules
                                </h4>

                                <div className="mt-6 flex flex-wrap gap-3">

                                    {exp.technologies.map((tech) => (

                                        <motion.span
                                            key={tech}
                                            whileHover={{
                                                scale: 1.08,
                                                y: -3,
                                            }}
                                            className="
                                                rounded-full
                                                border
                                                border-cyan-400/20
                                                bg-cyan-500/10
                                                px-4
                                                py-2
                                                text-sm
                                                text-cyan-200
                                            "
                                        >
                                            {tech}
                                        </motion.span>

                                    ))}

                                </div>

                            </div>

                        </motion.div>

                    </AnimatePresence>

                </div>

                {/* Selector */}

                <div className="mt-16 flex justify-center gap-6">

                    {experiences.map((item, index) => (

                        <motion.button
                            key={item.id}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActive(index)}
                            className={`
                                px-8
                                py-3
                                rounded-full
                                border
                                transition-all
                                duration-300
                                ${active === index
                                    ? "border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,.35)]"
                                    : "border-slate-700 text-slate-400 hover:border-cyan-400/40"
                                }
                            `}
                        >
                            {item.suit}
                        </motion.button>

                    ))}

                </div>

            </div>

        </section>
    );
}

function Info({
    icon,
    children,
}: {
    icon: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center gap-3 text-slate-300">
            <span className="text-cyan-400">{icon}</span>
            {children}
        </div>
    );
}