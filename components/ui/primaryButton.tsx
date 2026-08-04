"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PrimaryButtonProps {
    text: string;
    href: string;
}

export default function PrimaryButton({
    text,
    href,
}: PrimaryButtonProps) {
    const isExternal =
        href.startsWith("http") || href.startsWith("mailto:");

    const className = `
        group
        inline-flex
        items-center
        gap-2
        rounded-full
        bg-[var(--primary)]
        px-7
        py-3
        font-semibold
        text-white
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-[0_0_30px_rgba(230,57,70,0.45)]
        active:scale-95
    `;

    if (isExternal) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
            >
                {text}

                <ArrowRight
                    size={18}
                    className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                    "
                />
            </a>
        );
    }

    return (
        <Link href={href} className={className}>
            {text}

            <ArrowRight
                size={18}
                className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                "
            />
        </Link>
    );
}