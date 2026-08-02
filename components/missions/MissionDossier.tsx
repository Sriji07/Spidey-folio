"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    GitBranch,
    ExternalLink,
    CheckCircle2,
    Cpu,
    Target,
} from "lucide-react";
import Image from "next/image";

interface Mission {
    id: number;
    title: string;
    objective: string;
    image: string;
    missionLog: string[];
    technologies: string[];
    github: string;
    live: string;
    threatLevel: string;
    classification: string;
    status: string;
}

interface Props {
    mission: Mission;
}

export default function MissionDossier({ mission }: Props) {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={mission.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.45 }}
                className="
          rounded-3xl
          border
          border-cyan-400/20
          bg-slate-950/60
          backdrop-blur-xl
          p-7
        "
            >
                {/* Header */}

                <div className="flex items-center justify-between">

                    <div>

                        <p className="font-mono uppercase tracking-[0.35em] text-cyan-300 text-xs">
                            Mission Dossier
                        </p>

                        <h2 className="heading text-4xl mt-2">
                            {mission.title}
                        </h2>

                    </div>

                    <div className="text-right">

                        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                            Threat Level
                        </p>

                        <p className="text-pink-400 font-semibold">
                            {mission.threatLevel}
                        </p>

                    </div>

                </div>

                {/* Screenshot */}

                <motion.div
                    whileHover={{
                        scale: 1.02,
                    }}
                    className="
            relative
            mt-8
            h-[260px]
            overflow-hidden
            rounded-2xl
            border
            border-cyan-400/20
          "
                >
                    <Image
                        src={mission.image}
                        alt={mission.title}
                        fill
                        className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                </motion.div>

                {/* Objective */}

                <div className="mt-8">

                    <div className="flex items-center gap-2 text-cyan-300">

                        <Target size={18} />

                        <h3 className="font-mono uppercase tracking-[0.35em] text-sm">
                            Mission Objective
                        </h3>

                    </div>

                    <p className="mt-3 text-slate-300 leading-7">
                        {mission.objective}
                    </p>

                </div>

                {/* Mission Log */}

                <div className="mt-8">

                    <h3 className="font-mono uppercase tracking-[0.35em] text-sm text-cyan-300">
                        Mission Log
                    </h3>

                    <div className="mt-5 space-y-4">

                        {mission.missionLog.map((item, index) => (

                            <motion.div
                                key={item}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.12 }}
                                className="flex gap-3"
                            >

                                <CheckCircle2
                                    size={18}
                                    className="mt-1 text-cyan-400"
                                />

                                <p className="text-slate-300">
                                    {item}
                                </p>

                            </motion.div>

                        ))}

                    </div>

                </div>

                {/* Technologies */}

                <div className="mt-8">

                    <div className="flex items-center gap-2">

                        <Cpu
                            size={18}
                            className="text-cyan-300"
                        />

                        <h3 className="font-mono uppercase tracking-[0.35em] text-sm text-cyan-300">
                            Web Modules
                        </h3>

                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">

                        {mission.technologies.map((tech) => (

                            <motion.span
                                key={tech}
                                whileHover={{
                                    y: -3,
                                    scale: 1.05,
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

                {/* Mission Controls */}

                <div className="mt-10 flex flex-wrap gap-4">

                    <a
                        href={mission.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
              group
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-cyan-400/30
              bg-cyan-500/10
              px-5
              py-3
              transition-all
              duration-300
              hover:scale-105
              hover:border-cyan-300
              hover:shadow-[0_0_25px_rgba(34,211,238,.35)]
            "
                    >

                        <ExternalLink size={18} />

                        <div>

                            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                                Web Portal
                            </p>

                            <p className="font-semibold">
                                Launch Mission
                            </p>

                        </div>

                    </a>

                    <a
                        href={mission.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
              group
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-pink-400/30
              bg-pink-500/10
              px-5
              py-3
              transition-all
              duration-300
              hover:scale-105
              hover:border-pink-300
              hover:shadow-[0_0_25px_rgba(236,72,153,.35)]
            "
                    >

                        <GitBranch size={18} />
                        <div>

                            <p className="text-xs uppercase tracking-[0.3em] text-pink-300">
                                Spider Archive
                            </p>

                            <p className="font-semibold">
                                Open Source
                            </p>

                        </div>

                    </a>

                </div>

            </motion.div>
        </AnimatePresence>
    );
}