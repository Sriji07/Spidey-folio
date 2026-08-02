// components/layout/BackgroundBase.jsx

"use client";

import HeroBackground from "@/components/effects/HeroBackground";
import GradientOverlay from "@/components/effects/GradientOverlay";
import Vignette from "@/components/effects/Vignette";

export default function BackgroundBase() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            <HeroBackground />
            <GradientOverlay />
            <Vignette />
        </div>
    );
}