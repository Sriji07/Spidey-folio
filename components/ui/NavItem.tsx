"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface NavItemProps {
    href: string;
    children: React.ReactNode;
}

export default function NavItem({
    href,
    children,
}: NavItemProps) {
    return (
        <Link
            href={href}
            className="group relative"
        >
            <motion.span
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="
                    relative
                    z-10

                    text-[9px]
                    sm:text-[11px]
                    md:text-sm

                    font-medium
                    uppercase

                    tracking-[0.12em]
                    sm:tracking-[0.18em]
                    md:tracking-[0.25em]

                    text-white/80
                    transition-colors
                    duration-300
                    group-hover:text-cyan-300
                "
            >
                {children}
            </motion.span>

            {/* Spider Web */}
            <motion.svg
                className="
                    absolute
                    left-1/2
                    top-full
                    mt-2
                    -translate-x-1/2
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                "
                width="48"
                height="24"
                viewBox="0 0 48 24"
                initial={{ scale: 0.4 }}
                whileHover={{ scale: 1 }}
                transition={{
                    duration: 0.25,
                    ease: "easeOut",
                }}
            >
                <circle
                    cx="24"
                    cy="12"
                    r="1.8"
                    fill="#7DD3FC"
                />

                <line
                    x1="24"
                    y1="12"
                    x2="24"
                    y2="0"
                    stroke="#7DD3FC"
                    strokeWidth="1"
                />

                <line
                    x1="24"
                    y1="12"
                    x2="10"
                    y2="6"
                    stroke="#7DD3FC"
                    strokeWidth="1"
                />

                <line
                    x1="24"
                    y1="12"
                    x2="38"
                    y2="6"
                    stroke="#7DD3FC"
                    strokeWidth="1"
                />

                <line
                    x1="24"
                    y1="12"
                    x2="0"
                    y2="22"
                    stroke="#7DD3FC"
                    strokeWidth="1"
                />

                <line
                    x1="24"
                    y1="12"
                    x2="48"
                    y2="22"
                    stroke="#7DD3FC"
                    strokeWidth="1"
                />

                <path
                    d="M10 6 Q24 -2 38 6"
                    stroke="#7DD3FC"
                    strokeWidth="1"
                    fill="none"
                />

                <path
                    d="M4 18 Q24 8 44 18"
                    stroke="#7DD3FC"
                    strokeWidth="1"
                    fill="none"
                />
            </motion.svg>
        </Link>
    );
}