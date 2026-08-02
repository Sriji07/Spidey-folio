"use client";

import { useEffect, useState } from "react";
import NavItem from "../ui/NavItem";
import Image from "next/image";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`
                fixed
                inset-x-0
                top-0
                z-50
                transition-all
                duration-500

                ${scrolled
                    ? "bg-[#08111fcc]/70 backdrop-blur-xl border-b border-white/10"
                    : "bg-transparent"
                }
            `}
        >
            <nav
                className="
                    mx-auto
                    flex
                    h-20
                    max-w-7xl
                    items-center
                    justify-center
                    gap-14
                    px-8
                "
            >

                <NavItem href="#home">Story</NavItem>

                <NavItem href="#powers">
                    Abilities
                </NavItem>

                <NavItem href="#experience">
                    Suit Labs
                </NavItem>

                <NavItem href="#missions">
                    Missions
                </NavItem>

                <NavItem href="#achievements">
                    Accolades
                </NavItem>

                <NavItem href="#contact">
                    Signal
                </NavItem>
            </nav>
        </header>
    );
}