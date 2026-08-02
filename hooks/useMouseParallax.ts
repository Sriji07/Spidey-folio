"use client";

import { useEffect, useState } from "react";

export function useMouseParallax(multiplier = 15) {
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth - 0.5) * multiplier;
            const y = (e.clientY / window.innerHeight - 0.5) * multiplier;

            setOffset({
                x: -x,
                y: -y,
            });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () =>
            window.removeEventListener("mousemove", handleMouseMove);
    }, [multiplier]);

    return offset;
}