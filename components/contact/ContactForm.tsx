"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Loader2,
    SendHorizontal,
    CheckCircle2,
    AlertCircle,
    Paperclip,
    X,
} from "lucide-react";

export default function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [file, setFile] = useState<File | null>(null);

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        setLoading(true);
        setStatus("idle");

        const form = e.currentTarget;

        const formData = new FormData();

        formData.append(
            "name",
            (form.elements.namedItem("name") as HTMLInputElement).value
        );

        formData.append(
            "email",
            (form.elements.namedItem("email") as HTMLInputElement).value
        );

        formData.append(
            "subject",
            (form.elements.namedItem("subject") as HTMLInputElement).value
        );

        formData.append(
            "message",
            (form.elements.namedItem("message") as HTMLTextAreaElement).value
        );

        if (file) {
            formData.append("attachment", file);
        }

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) throw new Error();

            setStatus("success");
            form.reset();
            setFile(null);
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
            className="
                rounded-3xl
                border
                border-cyan-400/20
                bg-slate-950/60
                p-5
                backdrop-blur-xl
                sm:p-8
            "
        >

            {/* Header */}

            <p className="
                font-mono
                text-[10px]
                uppercase
                tracking-[0.3em]
                text-cyan-300
                sm:text-xs
                sm:tracking-[0.4em]
            ">
                Transmission Console
            </p>

            <h2 className="
                mt-2
                text-2xl
                font-bold
                text-white
                sm:mt-4
                sm:text-4xl
            ">
                Send a Transmission
            </h2>

            <p className="
                mt-2
                text-sm
                leading-6
                text-slate-400
                sm:mt-3
                sm:text-base
                sm:leading-normal
            ">
                Interested in collaborating or have an opportunity?
                Send your message directly to Spider HQ.
            </p>

            {/* Form */}

            <form
                onSubmit={handleSubmit}
                className="
                    mt-6
                    space-y-4
                    sm:mt-10
                    sm:space-y-6
                "
            >

                <Input
                    label="Agent Name"
                    name="name"
                    placeholder="Full Name"
                    type="text"
                />

                <Input
                    label="Communication Email"
                    name="email"
                    placeholder="Professional email address"
                    type="email"
                />

                <Input
                    label="Mission Subject"
                    name="subject"
                    placeholder="Subject of your message"
                    type="text"
                />

                {/* Message */}

                <div>
                    <label className="
                        mb-1.5
                        block
                        font-mono
                        text-[10px]
                        uppercase
                        tracking-[0.25em]
                        text-slate-400
                        sm:mb-2
                        sm:text-xs
                        sm:tracking-[0.3em]
                    ">
                        Mission Brief
                    </label>

                    <textarea
                        required
                        name="message"
                        rows={4}
                        placeholder="Tell me about your opportunity..."
                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-900/60
                            px-4
                            py-3
                            text-sm
                            text-slate-200
                            placeholder:text-slate-500
                            outline-none
                            transition
                            focus:border-cyan-400
                            sm:rounded-2xl
                            sm:px-5
                            sm:py-4
                            sm:text-base
                        "
                    />
                </div>

                {/* Attachment */}

                <div>
                    <label className="
                        mb-1.5
                        block
                        font-mono
                        text-[10px]
                        uppercase
                        tracking-[0.25em]
                        text-slate-400
                        sm:mb-2
                        sm:text-xs
                        sm:tracking-[0.3em]
                    ">
                        Mission File (Optional)
                    </label>

                    <label
                        className="
                            flex
                            cursor-pointer
                            items-center
                            justify-between
                            rounded-xl
                            border
                            border-dashed
                            border-cyan-400/30
                            bg-slate-900/60
                            p-3
                            transition
                            hover:border-cyan-400
                            hover:bg-cyan-500/5
                            sm:rounded-2xl
                            sm:p-5
                        "
                    >

                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

                            <Paperclip
                                size={18}
                                className="shrink-0 text-cyan-300 sm:h-6 sm:w-6"
                            />

                            <div className="min-w-0">

                                <p className="truncate text-sm text-white sm:text-base">
                                    {file
                                        ? file.name
                                        : "Attach PDF / DOC / DOCX"}
                                </p>

                                <p className="text-[10px] text-slate-500 sm:text-xs">
                                    Maximum size: 100 MB
                                </p>

                            </div>

                        </div>

                        <input
                            hidden
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => {
                                const selected = e.target.files?.[0];

                                if (!selected) return;

                                if (selected.size > 100 * 1024 * 1024) {
                                    alert("Maximum file size is 100 MB.");
                                    return;
                                }

                                setFile(selected);
                            }}
                        />

                    </label>

                    {file && (
                        <button
                            type="button"
                            onClick={() => setFile(null)}
                            className="
                                mt-2
                                flex
                                items-center
                                gap-1.5
                                text-xs
                                text-red-400
                                hover:text-red-300
                                sm:mt-3
                                sm:gap-2
                                sm:text-sm
                            "
                        >
                            <X size={14} />
                            Remove Attachment
                        </button>
                    )}

                </div>

                {/* Submit */}

                <button
                    disabled={loading}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-cyan-400
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-slate-950
                        transition
                        hover:bg-cyan-300
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                        sm:gap-3
                        sm:px-7
                        sm:py-4
                        sm:text-base
                    "
                >
                    {loading ? (
                        <>
                            <Loader2
                                className="animate-spin"
                                size={17}
                            />
                            Transmitting...
                        </>
                    ) : (
                        <>
                            Send Transmission
                            <SendHorizontal size={17} />
                        </>
                    )}
                </button>

                {/* Status */}

                <AnimatePresence mode="wait">

                    {status === "success" && (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="
                                flex
                                items-start
                                gap-2
                                rounded-xl
                                border
                                border-green-500/30
                                bg-green-500/10
                                p-3
                                text-sm
                                text-green-400
                                sm:items-center
                                sm:gap-3
                                sm:p-4
                            "
                        >
                            <CheckCircle2
                                size={18}
                                className="mt-0.5 shrink-0 sm:mt-0 sm:h-[22px] sm:w-[22px]"
                            />

                            Transmission sent successfully.
                            I'll get back to you soon.
                        </motion.div>
                    )}

                    {status === "error" && (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="
                                flex
                                items-start
                                gap-2
                                rounded-xl
                                border
                                border-red-500/30
                                bg-red-500/10
                                p-3
                                text-sm
                                text-red-400
                                sm:items-center
                                sm:gap-3
                                sm:p-4
                            "
                        >
                            <AlertCircle
                                size={18}
                                className="mt-0.5 shrink-0 sm:mt-0 sm:h-[22px] sm:w-[22px]"
                            />

                            Transmission failed.
                            Please try again later.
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

            <label className="
                mb-1.5
                block
                font-mono
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-slate-400
                sm:mb-2
                sm:text-xs
                sm:tracking-[0.3em]
            ">
                {label}
            </label>

            <input
                required
                name={name}
                type={type}
                placeholder={placeholder}
                className="
                    w-full
                    rounded-xl
                    border
                    border-slate-700
                    bg-slate-900/60
                    px-4
                    py-3
                    text-sm
                    text-slate-200
                    placeholder:text-slate-500
                    outline-none
                    transition
                    focus:border-cyan-400
                    sm:rounded-2xl
                    sm:px-5
                    sm:py-4
                    sm:text-base
                "
            />

        </div>
    );
}