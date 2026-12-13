"use client"
import React, { useState } from 'react'
import Input from '../components/Input'
import { motion } from 'framer-motion'
import SmoothScroll from '../components/SmoothScroll'

const PROCESS_STEPS = [
    {
        step: "01",
        title: "Initial Discovery Call",
        description:
            "We understand your requirements, trace your current manual flow step by step, and quantify the real time and cost it takes today.",
    },
    {
        step: "02",
        title: "Honest Architecture Proposal",
        description:
            "We design an AI-based system around your data and ROI. If we genuinely believe your workflow is better solved without AI, we will tell you.",
    },
    {
        step: "03",
        title: "Forward-Deployed Build",
        description:
            "Our engineers build, validate, and integrate the solution directly into your existing stack—ERP, CRM, Tally, Zoho, or internal databases.",
    },
    {
        step: "04",
        title: "Production & Reliability",
        description:
            "We ship with human-in-the-loop safeguards, monitor live edge cases, and maintain the system as your volume grows.",
    },
];

export default function ApplyClient() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        company: "",
        stack: "",
        workflow: "",
    });
    const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
    const [message, setMessage] = useState("");
    const [reference, setReference] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");
        setMessage("");

        try {
            const res = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();

            if (!res.ok) {
                setStatus("error");
                setMessage(data.error || "Please check your details and try again.");
                return;
            }

            setStatus("sent");
            setReference(data.reference || "");
            setForm({ name: "", email: "", company: "", stack: "", workflow: "" });
        } catch {
            setStatus("error");
            setMessage("Network error. You can also reach us directly below.");
        }
    };

    return (
        <SmoothScroll>
            <main className='w-full min-h-screen flex flex-col items-center justify-center relative pt-36 pb-24 px-6'>

                {/* Background ambient effect */}
                <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,var(--foreground)_0%,transparent_50%)] opacity-[0.03] pointer-events-none" />

                <div className='z-10 w-full max-w-4xl flex flex-col items-center'>

                    {/* How does it work? */}
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full mb-24"
                    >
                        <div className="text-center mb-14">
                            <p className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/45 mb-4">
                                How Does It Work
                            </p>
                            <h1 className='font-sans text-3xl md:text-5xl font-bold tracking-tight text-foreground/90'>
                                From current flow to production.
                            </h1>
                            <p className='font-sans text-foreground/60 text-sm md:text-base mt-4 max-w-xl mx-auto leading-relaxed font-light'>
                                No bloated retainers before understanding your operations. Four clear steps from first call to deployed system.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 border-t border-foreground/10 pt-10">
                            {PROCESS_STEPS.map((item) => (
                                <div key={item.step} className="flex flex-col gap-3 border-b border-foreground/10 pb-8">
                                    <span className="font-mono text-xs tracking-[0.2em] text-foreground/40">
                                        {item.step}
                                    </span>
                                    <h2 className="font-sans font-semibold text-lg md:text-xl tracking-tight text-foreground/90">
                                        {item.title}
                                    </h2>
                                    <p className="text-sm text-foreground/60 leading-relaxed font-light">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Contact Form */}
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        className='w-full max-w-lg flex flex-col items-center'
                    >
                        <div className="text-center mb-10">
                            <p className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/45 mb-3">
                                Contact Us
                            </p>
                            <h2 className='font-sans text-2xl md:text-4xl font-bold tracking-tight text-foreground/90'>
                                Bring us your last mile.
                            </h2>
                            <p className='font-sans text-foreground/60 text-sm md:text-base mt-3 leading-relaxed font-light'>
                                Five fields. An engineer reads every request and replies with an honest assessment.
                            </p>
                        </div>

                        {status === "sent" ? (
                            <div className='w-full flex flex-col items-center text-center gap-4 bg-background/50 backdrop-blur-xl border border-foreground/10 p-10 rounded-3xl shadow-2xl'>
                                <span className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/50">
                                    Inquiry Logged {reference ? `· ${reference}` : ""}
                                </span>
                                <h3 className="font-sans text-2xl font-semibold tracking-tight text-foreground">
                                    We have your workflow details.
                                </h3>
                                <p className="text-sm text-foreground/60 leading-relaxed font-light max-w-sm">
                                    An engineer will review your current flow and reach out within 48 hours to schedule the initial discovery call.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setStatus("idle")}
                                    className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-foreground/60 hover:text-foreground transition-colors cursor-pointer"
                                >
                                    Submit another workflow →
                                </button>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className='w-full flex flex-col gap-6 bg-background/50 backdrop-blur-xl border border-foreground/10 p-8 rounded-3xl shadow-2xl'
                            >
                                <div className='flex flex-col md:flex-row items-center gap-6 w-full'>
                                    <Input
                                        name="name"
                                        required
                                        placeholder='Your Name'
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className="w-full"
                                    />
                                    <Input
                                        name="email"
                                        type="email"
                                        required
                                        placeholder='Work Email'
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        className="w-full"
                                    />
                                </div>
                                <Input
                                    name="company"
                                    placeholder='Company Name & Role'
                                    value={form.company}
                                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                                    className="w-full"
                                />
                                <Input
                                    name="stack"
                                    placeholder='Current Tools (e.g., Tally, Zoho, SAP, HubSpot, Excel)'
                                    value={form.stack}
                                    onChange={(e) => setForm({ ...form, stack: e.target.value })}
                                    className="w-full"
                                />
                                <div className="relative inp border-b border-foreground/30">
                                    <textarea
                                        name="workflow"
                                        required
                                        rows={3}
                                        placeholder='Describe the workflow & bottleneck (e.g., manual RFQ quoting, PO entry, internal search)'
                                        value={form.workflow}
                                        onChange={(e) => setForm({ ...form, workflow: e.target.value })}
                                        className='outline-none w-full bg-transparent px-2 py-2 text-sm md:text-base placeholder:text-foreground/40 resize-none'
                                    />
                                </div>

                                {status === "error" && (
                                    <p className="font-mono text-xs text-red-400">
                                        {message}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === "submitting"}
                                    className='mt-2 bg-foreground text-background font-semibold text-sm md:text-base px-6 py-4 rounded-xl cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md disabled:opacity-60'
                                >
                                    {status === "submitting" ? "Sending..." : "Book Discovery Call"}
                                </button>
                            </form>
                        )}

                        <div className="mt-12 flex flex-col items-center text-center gap-3 font-mono text-xs text-foreground/50">
                            <span className="uppercase tracking-[0.1em]">Or reach out directly</span>
                            <div className="flex flex-row items-center gap-4">
                                <a href="tel:+919561894119" className="hover:text-foreground transition-colors font-bold">+91 9561894119</a>
                                <span className="text-foreground/20">|</span>
                                <a href="mailto:info@arogyai.tech" className="hover:text-foreground transition-colors font-bold">info@arogyai.tech</a>
                            </div>
                        </div>
                    </motion.section>
                </div>
            </main>
        </SmoothScroll>
    )
}
