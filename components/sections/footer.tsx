"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer
            className="
                border-t
                border-cyan-400/10
                bg-slate-950/60
                px-6
                py-8
                text-center
            "
        >
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                {/* Thank You */}

                <p className="mt-3 text-sm text-slate-400">
                    Thank you for visiting my portfolio.
                </p>

                {/* Credits */}

                <p className="mt-2 text-sm text-slate-500">
                    Designed & Built by{" "}
                    <span className="text-cyan-300">
                        Srijita {"\u{2B50}"}
                    </span>
                </p>

                {/* Copyright */}

                <p className="mt-4 font-mono text-[10px] tracking-[0.25em] text-slate-600">
                    © {new Date().getFullYear()} SRIJITA MALLICK • SPIDER SOCIETY ARCHIVE
                </p>
            </motion.div>
        </footer>
    );
}