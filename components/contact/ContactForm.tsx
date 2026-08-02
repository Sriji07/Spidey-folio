"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Loader2,
    SendHorizontal,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

export default function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        setLoading(true);
        setStatus("idle");

        const form = e.currentTarget;

        const formData = {
            name: (form.elements.namedItem("name") as HTMLInputElement).value,
            email: (form.elements.namedItem("email") as HTMLInputElement).value,
            subject: (form.elements.namedItem("subject") as HTMLInputElement).value,
            message: (
                form.elements.namedItem("message") as HTMLTextAreaElement
            ).value,
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error();

            setStatus("success");
            form.reset();
        } catch {
            setStatus("error");
        }

        setLoading(false);
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-cyan-400/20 bg-slate-950/60 backdrop-blur-xl p-8"
        >
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan-300">
                Transmission Console
            </p>

            <h2 className="mt-4 text-4xl font-bold text-white">
                Send a Transmission
            </h2>

            <p className="mt-3 text-slate-400">
                Interested in collaborating or have an opportunity? Send your message
                directly to Spider HQ.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-6"
            >
                <Input
                    label="Agent Name"
                    name="name"
                    placeholder="John Doe"
                    type="text"
                />

                <Input
                    label="Communication Email"
                    name="email"
                    placeholder="john@example.com"
                    type="email"
                />

                <Input
                    label="Mission Subject"
                    name="subject"
                    placeholder="Software Engineering Opportunity"
                    type="text"
                />

                <div>
                    <label className="mb-2 block font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
                        Mission Brief
                    </label>

                    <textarea
                        required
                        name="message"
                        rows={6}
                        placeholder="Tell me about your opportunity..."
                        className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-5 py-4 text-slate-200 placeholder:text-slate-500 outline-none transition focus:border-cyan-400"
                    />
                </div>

                <button
                    disabled={loading}
                    className="inline-flex items-center gap-3 rounded-xl bg-cyan-400 px-7 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? (
                        <>
                            <Loader2
                                className="animate-spin"
                                size={20}
                            />
                            Transmitting...
                        </>
                    ) : (
                        <>
                            Send Transmission
                            <SendHorizontal size={20} />
                        </>
                    )}
                </button>

                <AnimatePresence mode="wait">
                    {status === "success" && (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-green-400"
                        >
                            <CheckCircle2 size={22} />
                            Transmission sent successfully. I'll get back to you soon.
                        </motion.div>
                    )}

                    {status === "error" && (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
                        >
                            <AlertCircle size={22} />
                            Transmission failed. Please try again later.
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </motion.div>
    );
}

interface InputProps {
    label: string;
    name: string;
    type: string;
    placeholder: string;
}

function Input({
    label,
    name,
    type,
    placeholder,
}: InputProps) {
    return (
        <div>
            <label className="mb-2 block font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
                {label}
            </label>

            <input
                required
                name={name}
                type={type}
                placeholder={placeholder}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-5 py-4 text-slate-200 placeholder:text-slate-500 outline-none transition focus:border-cyan-400"
            />
        </div>
    );
}