"use client";
import DatabaseHeader from "@/components/ui/DatabaseHeader";
import DatabaseTerminal from "@/components/ui/DatabaseTerminal";

export default function Powers() {
    return (
        <section
            id="powers"
            className="relative flex min-h-screen items-center px-6 py-24"
        >
            <div className="relative z-20 mx-auto w-full max-w-6xl">

                <DatabaseHeader />

                <DatabaseTerminal />

            </div>
        </section>
    );
}