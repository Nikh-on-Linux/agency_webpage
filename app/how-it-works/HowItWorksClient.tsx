"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SmoothScroll from '../components/SmoothScroll';
import BrandCrop from '../components/BrandCrop';
import TopScrollFade from '../components/TopScrollFade';
import VideoPlayer from '../components/VideoPlayer';

export default function HowItWorksClient() {
    return (
        <SmoothScroll>
            <main className="w-full min-h-screen bg-black text-white flex flex-col items-center justify-center pt-28 md:pt-32 pb-20 px-5 sm:px-6 relative overflow-x-clip">

                <TopScrollFade surface="black" />
                <BrandCrop
                    variant="grid-edge"
                    className="fixed inset-0 w-full h-full z-0"
                />

                {/* Background ambient effect */}
                <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,var(--foreground)_0%,transparent_50%)] opacity-[0.03] pointer-events-none" />

                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="z-10 flex flex-col items-center w-full max-w-4xl"
                >
                    <div className="text-center mb-16">
                        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/40 mb-4">
                            System Walkthrough
                        </p>
                        <h1 className="font-sans text-3xl md:text-5xl font-bold tracking-tight text-white/90">
                            How Our Systems Work
                        </h1>
                    </div>

                    {/* Video Player */}
                    <div className="w-full mb-12">
                        <VideoPlayer
                            src="https://ik.imagekit.io/assetstreamer/video.mp4"
                        />
                    </div>

                    {/* Small Paragraph */}
                    <p className="font-mono text-white/70 text-sm md:text-base leading-relaxed text-center max-w-2xl mb-12">
                        From incoming RFQ emails and 10,000-product catalogues to permissioned enterprise RAG and Text-to-SQL—we wire automation directly into your existing databases, ERP, and CRM with human-in-the-loop validation.
                    </p>

                    {/* Next Link */}
                    <Link
                        href="/apply"
                        className="group flex flex-col items-center gap-2"
                    >
                        <span className="bg-white text-black px-8 py-3 rounded-full font-sans font-semibold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg">
                            Book Discovery Call
                        </span>
                    </Link>

                </motion.section>
            </main>
        </SmoothScroll>
    );
}
