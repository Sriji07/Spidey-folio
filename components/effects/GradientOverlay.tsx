export default function GradientOverlay() {
    return (
        <>
            {/* Top */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/80 via-transparent to-transparent" />

            {/* Bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent" />

            {/* Spider-Gwen ambient glow */}
            <div
                className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_50%_35%,rgba(96,165,250,0.12),transparent_40%)]
        "
            />

            {/* Purple atmosphere */}
            <div
                className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_bottom,rgba(168,85,247,0.12),transparent_55%)]
        "
            />
        </>
    );
}