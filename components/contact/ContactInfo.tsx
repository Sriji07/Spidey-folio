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
            className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-slate-950/60 p-8 backdrop-blur-xl"
        >
            {/* Glow */}

            <div className="absolute -top-16 -right-16 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />

            {/* Profile */}

            <div className="relative z-10 flex flex-col items-center">

                <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-cyan-400/40">

                    <Image
                        src="/images/profile.jpg" // replace with your image
                        alt="Srijita Mallick"
                        fill
                        className="object-cover"
                    />

                </div>

                <h3 className="mt-6 text-3xl font-bold text-white">
                    Srijita Mallick
                </h3>

                <p className="mt-2 text-cyan-300">
                    Software Engineer
                </p>

            </div>

            {/* Divider */}

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

            {/* Contact */}

            <div className="space-y-5">

                <ContactRow
                    icon={<Mail size={18} />}
                    title="EMAIL"
                    value="srijitakook@gmail.com"
                    href="mailto:srijitakook@gmail.com"
                />

                <ContactRow
                    icon={<FaLinkedin size={18} />}
                    title="LINKEDIN"
                    value="Open LinkedIn Profile"
                    href="https://www.linkedin.com/in/srijita-mallick-10391a250/"
                />

                <ContactRow
                    icon={<FaGithub size={18} />}
                    title="GITHUB"
                    value="Open Github Profile"
                    href="https://github.com/Sriji07"
                />

                <ContactRow
                    icon={<FileText size={18} />}
                    title="RESUME"
                    value="Download CV"
                    href="/images/Srijita_Resume_SWE.pdf"
                />

                <div className="flex items-start gap-4">

                    <MapPin
                        size={18}
                        className="mt-1 text-cyan-300"
                    />

                    <div>
                        <p className="font-mono text-xs tracking-[0.3em] text-slate-500">
                            LOCATION
                        </p>

                        <p className="mt-1 text-slate-300">
                            Kolkata, India
                        </p>
                    </div>

                </div>

            </div>

            {/* Divider */}

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

            {/* Status */}

            <div className="flex items-center justify-between rounded-xl border border-cyan-400/20 bg-slate-900/60 px-5 py-4">

                <div>
                    <p className="font-mono text-xs tracking-[0.3em] text-slate-500">
                        STATUS
                    </p>

                    <p className="mt-2 text-white">
                        Available for Opportunities
                    </p>
                </div>

                <Circle
                    size={12}
                    fill="#22c55e"
                    className="animate-pulse text-green-500"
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
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 rounded-xl p-3 transition hover:bg-cyan-500/10"
        >
            <div className="mt-1 text-cyan-300">{icon}</div>

            <div>
                <p className="font-mono text-xs tracking-[0.3em] text-slate-500">
                    {title}
                </p>

                <p className="mt-1 text-slate-300 transition group-hover:text-cyan-300">
                    {value}
                </p>
            </div>
        </a>
    );
}