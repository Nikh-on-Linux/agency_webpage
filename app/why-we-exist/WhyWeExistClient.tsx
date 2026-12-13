"use client";

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SmoothScroll from '../components/SmoothScroll';
import BrandCrop from '../components/BrandCrop';
import TopScrollFade from '../components/TopScrollFade';
import SpecularButton from '../components/button';
import { useRouter } from 'next/navigation';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const paragraphs = [
    {
        title: "The Noise",
        content: (
            <p className="text-white/70">
                Everyone is talking &ldquo;AI this, AI that.&rdquo;<br /><br />
                Teams buy copilots, bolt on chatbots, and automate surface-level tasks — yet margins, turnaround times, and daily bottlenecks barely move.{' '}
                <strong className="text-white font-bold">Using AI for normal busywork does not create business value.</strong>{' '}
                Intelligence is no longer scarce. Operational results are.
            </p>
        )
    },
    {
        title: "The Reality",
        content: (
            <p className="text-white/70">
                Real value rarely sits in a chat window.<br /><br />
                It lives inside 10,000-SKU quotation sheets, incoming purchase orders, fragmented ERPs, and internal databases nobody can query in time.{' '}
                <strong className="text-white font-bold">The distance between a flashy demo and a business result</strong>{' '}
                is the last mile — and most AI agencies never cross it.
            </p>
        )
    },
    {
        title: "Our Approach",
        content: (
            <p className="text-white/70">
                That is where we come in.<br /><br />
                We operate as a team of{' '}
                <strong className="text-white font-bold">forward-deployed engineers</strong>{' '}
                backed by live commercial deployments and national AI recognition. We step inside your actual workflow, wire systems directly into your ERP, CRM, and databases, and ship production code that lands with the people doing the work.
            </p>
        )
    },
    {
        title: "Our Principle",
        content: (
            <p className="text-white/70">
                One rule guides every engagement:<br /><br />
                <strong className="text-white font-bold">AI is a tool, not an obligation.</strong>{' '}
                We inspect your flow and its real cost first. Where AI delivers measurable ROI, we engineer it to last.{' '}
                <strong className="text-white font-bold">Where a problem is better solved without AI, we tell you straight.</strong>
            </p>
        )
    }
];

export default function WhyWeExistClient() {
    const router = useRouter();
    const containerRef = useRef<HTMLDivElement>(null);
    const paraRefs = useRef<(HTMLDivElement | null)[]>([]);

    useGSAP(() => {
        const q = gsap.utils.selector(containerRef);

        const ourText = q('.title-our');
        const philosophyText = q('.title-philosophy');
        const scrollInd = q('.scroll-indicator');

        const isMobile = window.innerWidth < 768;

        // --- Responsive title split ---
        const splitTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=600",
                scrub: 1,
            }
        });

        splitTl.to(ourText, {
            x: isMobile ? 0 : '-40vw',
            y: isMobile ? '-30vh' : '-45vh',
            scale: 0.75,
            opacity: 0,
            ease: "power3.inOut",
        }, 0);

        splitTl.to(philosophyText, {
            x: isMobile ? 0 : '40vw',
            y: isMobile ? '30vh' : '45vh',
            scale: 0.75,
            opacity: 0,
            ease: "power3.inOut",
        }, 0);

        // Fade out scroll indicator on scroll
        splitTl.to(scrollInd, { opacity: 0, duration: 0.5 }, 0);

        // --- Paragraph opacity animations ---
        paraRefs.current.forEach((para) => {
            if (!para) return;

            gsap.set(para, { opacity: 0 });

            gsap.to(para, {
                opacity: 1,
                duration: 0.8,
                scrollTrigger: {
                    trigger: para,
                    start: "top 75%",
                    end: "bottom 25%",
                    toggleActions: "play reverse play reverse",
                }
            });
        });

    }, { scope: containerRef });

    return (
        <SmoothScroll>
            <main ref={containerRef} className="w-full min-h-screen bg-black text-white selection:bg-white selection:text-black relative overflow-x-clip">

                <TopScrollFade surface="black" />
                <BrandCrop
                    variant="grid-edge"
                    className="fixed inset-0 w-full h-full z-0"
                />

                {/* Fixed Titles - Centered perfectly with flexbox */}
                <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center gap-4 pointer-events-none w-full">
                    <div className="title-our text-white uppercase tracking-[0.3em] text-base md:text-xl font-bold font-mono">
                        Our
                    </div>
                    <div className="title-philosophy text-white uppercase tracking-[0.3em] text-base md:text-xl font-bold font-mono z-0">
                        Philosophy
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="scroll-indicator fixed bottom-12 left-1/2 -translate-x-1/2 text-white/40 uppercase tracking-[0.2em] text-xs font-mono z-30 flex flex-col items-center gap-3">
                    <span>Scroll</span>
                    <div className="w-[1px] h-8 bg-white/20 relative overflow-hidden">
                        <div className="w-full h-1/2 bg-white absolute top-0 left-0 animate-[bounce_2s_infinite]" />
                    </div>
                </div>

                {/* Spacer for initial split animation - keeps gap between text and letter */}
                <div className="h-[130vh] w-full"></div>

                {/* The Letter */}
                <div className="w-full max-w-2xl mx-auto px-8 lg:px-0 flex flex-col gap-28 pb-[30vh]">
                    {paragraphs.map((para, i) => (
                        <div
                            key={i}
                            ref={(el) => { paraRefs.current[i] = el; }}
                            className="w-full flex flex-col relative"
                        >
                            {/* Desktop side label — alternating margins */}
                            <div className={`hidden xl:block absolute top-0 w-44 text-white/40 uppercase tracking-[0.2em] text-xs md:text-sm font-bold font-mono ${i % 2 === 0 ? '-left-52 text-right' : '-right-52 text-left'}`}>
                                {para.title}
                            </div>

                            {/* Mobile & Tablet label (above content) */}
                            <div className="xl:hidden text-white/40 uppercase tracking-[0.2em] text-xs font-bold font-mono mb-4">
                                {para.title}
                            </div>

                            {/* Body copy */}
                            <div className="text-base sm:text-lg md:text-[19px] leading-[1.9] font-mono font-light">
                                {para.content}
                            </div>
                        </div>
                    ))}

                    {/* Next Action -> Contact Us Button */}
                    <div className="w-full flex justify-center mt-12">
                        <SpecularButton
                            size="md"
                            radius={60}
                            tint="#ffffff"
                            tintOpacity={0}
                            blur={10}
                            textColor="#f5f5f5"
                            lineColor="#ffffff"
                            baseColor="#525252"
                            intensity={0.8}
                            shineSize={5}
                            shineFade={40}
                            thickness={1.2}
                            speed={0.8}
                            followMouse
                            proximity={190}
                            autoAnimate
                            onClick={() => router.push('/apply')}
                        >
                            Contact us
                        </SpecularButton>
                    </div>
                </div>

            </main>
        </SmoothScroll>
    );
}
