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
            className="
                relative
                overflow-hidden
                px-4
                py-24
                sm:px-6
                sm:py-28
                md:py-32
            "
        >
            {/* Background Glow */}

            <div className="absolute inset-0 -z-10">
                <div
                    className="
                        absolute
                        left-1/2
                        top-40
                        h-72
                        w-72
                        -translate-x-1/2
                        rounded-full
                        bg-cyan-500/10
                        blur-[120px]
                        sm:h-96
                        sm:w-96
                        sm:blur-[140px]
                    "
                />

                <div
                    className="
                        absolute
                        right-0
                        bottom-0
                        h-60
                        w-60
                        rounded-full
                        bg-purple-500/10
                        blur-[100px]
                        sm:right-20
                        sm:h-72
                        sm:w-72
                        sm:blur-[120px]
                    "
                />
            </div>

            <div className="mx-auto max-w-7xl">

                {/* Header */}

                <div className="mb-12 text-center sm:mb-20">

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="
                            mb-3
                            font-mono
                            text-xs
                            uppercase
                            tracking-[0.3em]
                            text-cyan-300
                            sm:text-sm
                            sm:tracking-[0.5em]
                        "
                    >
                        Prototype Experience Center
                    </motion.p>

                    <h2
                        className="
                            heading
                            text-5xl
                            uppercase
                            tracking-[0.1em]
                            text-white
                            sm:text-6xl
                            sm:tracking-[0.15em]
                            md:text-8xl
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
                        viewport={{ once: true }}
                        transition={{
                            delay: 1.7,
                            duration: 0.8,
                        }}
                        className="
                            mx-auto
                            mt-5
                            h-[2px]
                            max-w-[180px]
                            bg-cyan-400
                            sm:mt-6
                            sm:max-w-none
                        "
                    />

                </div>

                {/* MOBILE SUIT SELECTOR */}

                <div className="mb-6 flex justify-center gap-3 lg:hidden">

                    {experiences.map((item, index) => (

                        <motion.button
                            key={item.id}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActive(index)}
                            className={`
                                rounded-full
                                border
                                px-5
                                py-2
                                text-xs
                                font-semibold
                                uppercase
                                tracking-[0.15em]
                                transition-all
                                duration-300

                                ${active === index
                                    ? "border-cyan-300 bg-cyan-400/20 text-cyan-200 shadow-[0_0_25px_rgba(34,211,238,.45)]"
                                    : "border-slate-700 bg-slate-900/40 text-slate-400"
                                }
                            `}
                        >
                            {item.suit}
                        </motion.button>

                    ))}

                </div>

                {/* Main Layout */}

                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

                    {/* LEFT — SUIT CARD */}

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
                            className="
                                relative
                                hidden
                                justify-center
                                lg:flex
                            "
                        >

                            <div
                                className="
                                    absolute
                                    h-80
                                    w-80
                                    rounded-full
                                    bg-cyan-400/20
                                    blur-[120px]
                                "
                            />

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

                                <div
                                    className="
                                        absolute
                                        inset-0
                                        rounded-[40px]
                                        bg-[radial-gradient(circle_at_top,#22d3ee15,transparent_60%)]
                                    "
                                />

                                <div className="flex h-full flex-col items-center justify-center">

                                    <Shield
                                        size={150}
                                        className="text-cyan-300"
                                    />

                                    <h3 className="heading mt-6 text-4xl">
                                        {exp.suit}
                                    </h3>

                                    <span
                                        className="
                                            mt-3
                                            rounded-full
                                            border
                                            border-cyan-400/20
                                            bg-cyan-500/10
                                            px-5
                                            py-2
                                            text-sm
                                            uppercase
                                            tracking-widest
                                            text-cyan-300
                                        "
                                    >
                                        ACTIVE SUIT
                                    </span>

                                </div>

                            </motion.div>

                        </motion.div>

                    </AnimatePresence>

                    {/* RIGHT — EXPERIENCE DOSSIER */}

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
                                rounded-2xl
                                border
                                border-cyan-400/20
                                bg-slate-950/60
                                p-5
                                backdrop-blur-xl

                                sm:rounded-3xl
                                sm:p-8

                                md:p-10
                            "
                        >

                            {/* MOBILE ACTIVE SUIT */}

                            <div
                                className="
                                    mb-6
                                    flex
                                    items-center
                                    justify-between
                                    border-b
                                    border-cyan-400/10
                                    pb-5
                                    lg:hidden
                                "
                            >
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-400">
                                        Active Suit
                                    </p>

                                    <h3 className="heading mt-1 text-2xl text-white">
                                        {exp.suit}
                                    </h3>
                                </div>

                                <div
                                    className="
                                        flex
                                        h-10
                                        w-10
                                        items-center
                                        justify-center
                                        rounded-full
                                        border
                                        border-cyan-400/30
                                        bg-cyan-400/10
                                    "
                                >
                                    <Shield
                                        size={19}
                                        className="text-cyan-300"
                                    />
                                </div>
                            </div>

                            {/* Role */}

                            <h3
                                className="
                                    heading
                                    text-3xl
                                    leading-tight
                                    text-white
                                    sm:text-4xl
                                "
                            >
                                {exp.role}
                            </h3>

                            {/* Info */}

                            <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">

                                <Info icon={<Building2 size={17} />}>
                                    {exp.company}
                                </Info>

                                <Info icon={<MapPin size={17} />}>
                                    {exp.location}
                                </Info>

                                <Info icon={<Calendar size={17} />}>
                                    {exp.duration}
                                </Info>

                            </div>

                            <div className="my-7 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent sm:my-10" />

                            {/* Mission Log */}

                            <h4
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    font-mono
                                    text-xs
                                    uppercase
                                    tracking-[0.2em]
                                    text-cyan-300
                                    sm:text-sm
                                    sm:tracking-[0.3em]
                                "
                            >
                                Mission Log
                            </h4>

                            <div className="mt-5 space-y-4 sm:mt-6">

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
                                        className="flex gap-3 sm:gap-4"
                                    >

                                        <CheckCircle2
                                            className="
                                                mt-1
                                                shrink-0
                                                text-cyan-400
                                            "
                                            size={18}
                                        />

                                        <p
                                            className="
                                                text-sm
                                                leading-6
                                                text-slate-300
                                                sm:text-base
                                                sm:leading-7
                                            "
                                        >
                                            {item}
                                        </p>

                                    </motion.div>

                                ))}

                            </div>

                            {/* Tech Modules */}

                            <div className="mt-8 sm:mt-12">

                                <h4
                                    className="
                                        flex
                                        items-center
                                        gap-2
                                        font-mono
                                        text-xs
                                        uppercase
                                        tracking-[0.2em]
                                        text-cyan-300
                                        sm:text-sm
                                        sm:tracking-[0.3em]
                                    "
                                >
                                    <Cpu size={15} />
                                    Tech Modules
                                </h4>

                                <div
                                    className="
                                        mt-4
                                        flex
                                        flex-wrap
                                        gap-2
                                        sm:mt-6
                                        sm:gap-3
                                    "
                                >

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
                                                px-3
                                                py-1.5
                                                text-xs
                                                text-cyan-200
                                                sm:px-4
                                                sm:py-2
                                                sm:text-sm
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

                {/* DESKTOP SELECTOR */}

                <div className="mt-16 hidden justify-center gap-6 lg:flex">

                    {experiences.map((item, index) => (

                        <motion.button
                            key={item.id}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActive(index)}
                            className={`
                                rounded-full
                                border
                                px-8
                                py-3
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
        <div
            className="
                flex
                items-center
                gap-3
                text-sm
                text-slate-300
                sm:text-base
            "
        >
            <span className="shrink-0 text-cyan-400">
                {icon}
            </span>

            <span>{children}</span>
        </div>
    );
}