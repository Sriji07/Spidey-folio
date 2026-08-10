"use client";

import { motion } from "framer-motion";
import {
    Mail,
    FileText,
    MapPin,
    Circle,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export default function ContactInfo() {
    return (
        <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-cyan-400/20
                bg-slate-950/60
                p-5
                sm:p-8
                backdrop-blur-xl
            "
        >

            {/* Glow */}

            <div className="absolute -top-16 -right-16 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />

            {/* Profile */}

            <div className="relative z-10 flex flex-col items-center">

                <div className="
                    relative
                    h-28
                    w-28
                    overflow-hidden
                    rounded-full
                    border-2
                    border-cyan-400/40
                    sm:h-40
                    sm:w-40
                ">
                    <Image
                        src="/images/profile.jpg"
                        alt="Srijita Mallick"
                        fill
                        className="object-cover"
                    />
                </div>

                <h3 className="mt-4 text-2xl font-bold text-white sm:mt-6 sm:text-3xl">
                    Srijita Mallick
                </h3>

                <p className="mt-1 text-sm text-cyan-300 sm:mt-2 sm:text-base">
                    Software Engineer
                </p>

            </div>

            {/* Divider */}

            <div className="my-5 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent sm:my-8" />

            {/* Contact */}

            <div className="space-y-3 sm:space-y-5">

                <ContactRow
                    icon={<Mail size={16} />}
                    title="EMAIL"
                    value="srijitakook@gmail.com"
                    href="mailto:srijitakook@gmail.com"
                />

                <ContactRow
                    icon={<FaLinkedin size={16} />}
                    title="LINKEDIN"
                    value="Open LinkedIn Profile"
                    href="https://www.linkedin.com/in/srijita-mallick-10391a250/"
                />

                <ContactRow
                    icon={<FaGithub size={16} />}
                    title="GITHUB"
                    value="Open Github Profile"
                    href="https://github.com/Sriji07"
                />

                <ContactRow
                    icon={<FileText size={16} />}
                    title="RESUME"
                    value="Download CV"
                    href="/images/Srijita_Resume_SWE.pdf"
                />

                <div className="flex items-start gap-3">

                    <MapPin
                        size={16}
                        className="mt-0.5 shrink-0 text-cyan-300"
                    />

                    <div>
                        <p className="font-mono text-[10px] tracking-[0.25em] text-slate-500 sm:text-xs sm:tracking-[0.3em]">
                            LOCATION
                        </p>

                        <p className="mt-0.5 text-sm text-slate-300 sm:mt-1">
                            Kolkata, India
                        </p>
                    </div>

                </div>

            </div>

            {/* Divider */}

            <div className="my-5 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent sm:my-8" />

            {/* Status */}

            <div className="
                flex
                items-center
                justify-between
                rounded-xl
                border
                border-cyan-400/20
                bg-slate-900/60
                px-4
                py-3
                sm:px-5
                sm:py-4
            ">

                <div>

                    <p className="font-mono text-[10px] tracking-[0.25em] text-slate-500 sm:text-xs sm:tracking-[0.3em]">
                        STATUS
                    </p>

                    <p className="mt-1 text-sm text-white sm:mt-2 sm:text-base">
                        Available for Opportunities
                    </p>

                </div>

                <Circle
                    size={10}
                    fill="#22c55e"
                    className="animate-pulse text-green-500 sm:h-3 sm:w-3"
                />

            </div>

        </motion.div>
    );
}

function ContactRow({
    icon,
    title,
    value,
    href,
}: {
    icon: React.ReactNode;
    title: string;
    value: string;
    href: string;
}) {
    return (
        <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="
                group
                flex
                items-center
                gap-3
                sm:gap-4
            "
        >

            <span className="shrink-0 text-cyan-300">
                {icon}
            </span>

            <div className="min-w-0">

                <p className="
                    font-mono
                    text-[10px]
                    tracking-[0.25em]
                    text-slate-500
                    sm:text-xs
                    sm:tracking-[0.3em]
                ">
                    {title}
                </p>

                <p className="
                    mt-0.5
                    truncate
                    text-sm
                    text-slate-300
                    transition
                    group-hover:text-cyan-300
                    sm:mt-1
                ">
                    {value}
                </p>

            </div>

        </a>
    );
}