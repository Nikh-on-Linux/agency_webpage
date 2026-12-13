"use client"
import React, { useState } from 'react'
import Input from '../components/Input'
import BrandCrop from '../components/BrandCrop'
import TopScrollFade from '../components/TopScrollFade'
import { motion, AnimatePresence } from 'framer-motion'

const COLLABORATION_STEPS = [
    {
        step: "01",
        title: "Initial Call",
        description:
            "We understand your requirements, trace your current flow, and measure what it costs today.",
    },
    {
        step: "02",
        title: "Honest Architecture",
        description:
            "We propose an AI-based system—and if it works better without AI, we tell you straight.",
    },
    {
        step: "03",
        title: "Forward-Deployed Build",
        description:
            "Our engineers build and wire the solution directly into your live ERP, CRM, and databases.",
    },
    {
        step: "04",
        title: "Production & Support",
        description:
            "We deploy with human validation and maintain reliability as your volume scales.",
    },
];

export default function ApplyClient() {
    const [contact, setContact] = useState("");
    const [email, setEmail] = useState("");
    const [activeStep, setActiveStep] = useState<number>(0);
    const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (status === "submitting" || status === "sent") return;

        setStatus("submitting");
        setErrorMessage("");

        try {
            const res = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ contact, email }),
            });
            const data = await res.json();

            if (!res.ok) {
                setStatus("error");
                setErrorMessage(data.error || "Please check your contact and email.");
                return;
            }

            setStatus("sent");
            setContact("");
            setEmail("");
        } catch {
            setStatus("error");
            setErrorMessage("Network error. Please reach us directly below.");
        }
    };

    return (
        <main className='flex-1 w-full flex items-center justify-center relative pt-24 pb-12 lg:pt-20 lg:pb-6 px-5 sm:px-8 md:px-12 lg:px-20 bg-background text-foreground overflow-x-clip'>

            <TopScrollFade surface="background" />
            {/* Subtle cropped dark-blue visual with hero overlay stack */}
            <BrandCrop
                variant="beams"
                className="fixed inset-0 w-full h-full z-0"
            />

            <div className='z-10 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center'>

                {/* LEFT: Minimal Contact Us (Contact + Email only -> morphs to Tick + Sent) */}
                <motion.section
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className='lg:col-span-5 flex flex-col'
                >
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/45 mb-3">
                        Contact Us
                    </p>
                    <h1 className='font-sans text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tighter text-foreground/95 leading-[1.08]'>
                        Bring us your last mile.
                    </h1>
                    <p className='font-sans text-foreground/55 text-sm md:text-base mt-3 mb-8 leading-relaxed font-light max-w-sm'>
                        Share your contact and email. An engineer replies directly.
                    </p>

                    <div className="w-full max-w-sm min-h-[196px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            {status === "sent" ? (
                                <motion.div
                                    key="sent-state"
                                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex flex-col items-start gap-4 py-4"
                                >
                                    <div className="flex items-center gap-3.5">
                                        <div className="w-11 h-11 rounded-full border border-blue-500/40 bg-blue-500/10 flex items-center justify-center">
                                            <svg
                                                viewBox="0 0 24 24"
                                                className="w-5 h-5 text-blue-400"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <motion.circle
                                                    cx="12"
                                                    cy="12"
                                                    r="9.5"
                                                    initial={{ pathLength: 0, opacity: 0 }}
                                                    animate={{ pathLength: 1, opacity: 0.35 }}
                                                    transition={{ duration: 0.45, ease: "easeOut" }}
                                                />
                                                <motion.path
                                                    d="M7.5 12.5l3 3 6-6.5"
                                                    initial={{ pathLength: 0 }}
                                                    animate={{ pathLength: 1 }}
                                                    transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                                                />
                                            </svg>
                                        </div>
                                        <span className="font-sans text-2xl font-semibold tracking-tight text-foreground">
                                            Sent
                                        </span>
                                    </div>

                                    <motion.p
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.35, delay: 0.25 }}
                                        className="font-sans text-sm md:text-base text-foreground/65 font-light leading-relaxed"
                                    >
                                        Our team will reach out shortly.
                                    </motion.p>

                                    <motion.button
                                        type="button"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.45 }}
                                        onClick={() => setStatus("idle")}
                                        className="pt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/40 hover:text-foreground transition-colors cursor-pointer"
                                    >
                                        Send another →
                                    </motion.button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form-state"
                                    onSubmit={handleSubmit}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                    className='w-full flex flex-col gap-6'
                                >
                                    <Input
                                        name="contact"
                                        type="tel"
                                        required
                                        placeholder='Contact Number'
                                        value={contact}
                                        onChange={(e) => {
                                            setContact(e.target.value);
                                            if (status === "error") setStatus("idle");
                                        }}
                                        className="w-full"
                                    />
                                    <Input
                                        name="email"
                                        type="email"
                                        required
                                        placeholder='Email Address'
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            if (status === "error") setStatus("idle");
                                        }}
                                        className="w-full"
                                    />

                                    {status === "error" && (
                                        <p className="font-mono text-xs text-red-400">
                                            {errorMessage}
                                        </p>
                                    )}

                                    <div className="pt-2">
                                        <motion.button
                                            type="submit"
                                            disabled={status === "submitting"}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 28 }}
                                            className='h-11 px-7 rounded-full bg-foreground text-background font-sans font-semibold text-sm inline-flex items-center gap-2.5 shadow-md cursor-pointer disabled:opacity-60'
                                        >
                                            <span>{status === "submitting" ? "Sending..." : "Submit"}</span>
                                            <span className="text-xs opacity-70">→</span>
                                        </motion.button>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-foreground/45">
                        <a href="tel:+919561894119" className="hover:text-foreground transition-colors font-bold text-foreground/65">
                            +91 9561894119
                        </a>
                        <span className="text-foreground/20">|</span>
                        <a href="mailto:info@arogyai.tech" className="hover:text-foreground transition-colors font-bold text-foreground/65">
                            info@arogyai.tech
                        </a>
                    </div>
                </motion.section>

                {/* RIGHT: How We Collaborate (Borderless Apple-minimal vertical list) */}
                <motion.section
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className='lg:col-span-7 lg:pl-12 flex flex-col justify-center'
                >
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/45 mb-6">
                        How We Collaborate
                    </p>

                    <div className="flex flex-col divide-y divide-foreground/10 border-t border-b border-foreground/10">
                        {COLLABORATION_STEPS.map((item, idx) => {
                            const isActive = activeStep === idx;
                            return (
                                <button
                                    key={item.step}
                                    type="button"
                                    onMouseEnter={() => setActiveStep(idx)}
                                    onFocus={() => setActiveStep(idx)}
                                    onClick={() => setActiveStep(idx)}
                                    className="relative py-4 sm:py-5 text-left cursor-pointer focus:outline-none"
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="collab-indicator"
                                            transition={{ type: "spring", stiffness: 420, damping: 36 }}
                                            className="absolute -left-3 sm:-left-4 top-4 bottom-4 w-[2px] bg-blue-400/80 rounded-full"
                                        />
                                    )}

                                    <motion.div
                                        animate={{
                                            x: isActive ? 6 : 0,
                                            opacity: isActive ? 1 : 0.45,
                                        }}
                                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                        className="grid grid-cols-12 gap-3 items-baseline"
                                    >
                                        <span className="col-span-2 sm:col-span-1 font-mono text-xs tracking-[0.2em] text-foreground/55">
                                            {item.step}
                                        </span>
                                        <div className="col-span-10 sm:col-span-11 flex flex-col gap-1">
                                            <h2 className="font-sans font-medium text-base sm:text-lg tracking-tight text-foreground">
                                                {item.title}
                                            </h2>
                                            <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed font-light">
                                                {item.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                </button>
                            );
                        })}
                    </div>
                </motion.section>

            </div>
        </main>
    )
}
