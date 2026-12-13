"use client"
import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const emptySubscribe = () => () => {};

const NAV_ITEMS = [
    { label: "Projects", href: "/projects" },
    { label: "Philosophy", href: "/why-we-exist" },
    { label: "Manufacturing", href: "/solutions/manufacturing-quotation-automation" },
    { label: "Enterprise RAG", href: "/solutions/enterprise-rag" },
    { label: "Walkthrough", href: "/how-it-works" },
];

function Header({ className = "" }: { className?: string }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
    const pathname = usePathname();

    const navLinkClass = (href: string) =>
        `hover:text-foreground tracking-wide whitespace-nowrap ${
            pathname === href ? 'text-foreground' : ''
        } ${mounted ? 'transition-colors' : ''}`;

    return (
        <header className={`fixed top-0 left-0 w-full z-50 flex flex-col items-center justify-center px-6 md:px-12 ${className}`}>
            <div className='flex flex-row w-full items-center justify-between py-6 relative z-50'>

                {/* Logo + Nav */}
                <div className='flex flex-row items-center gap-8 lg:gap-10'>
                    <Link href={"/"} onClick={() => setIsMobileMenuOpen(false)} className={`font-sans text-lg md:text-xl font-bold tracking-tight text-foreground/90 hover:text-foreground whitespace-nowrap ${mounted ? 'transition-colors' : ''}`}>
                        Arogya AI
                    </Link>

                    {/* Desktop Nav */}
                    <nav className='hidden lg:block'>
                        <ul className='flex flex-row text-xs md:text-sm font-medium items-center gap-6 xl:gap-8 text-foreground/65'>
                            {NAV_ITEMS.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className={navLinkClass(item.href)}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* Right Side (CTA & Mobile/Tablet Menu Toggle) */}
                <div className='flex items-center gap-4'>
                    <Link
                        href={"/apply"}
                        className={`bg-foreground text-background text-xs md:text-sm font-semibold px-5 py-2 hover:scale-105 active:scale-95 rounded-full whitespace-nowrap ${mounted ? 'transition-all duration-300' : ''}`}
                    >
                        Contact
                    </Link>

                    {/* Mobile / Tablet Hamburger */}
                    <button
                        aria-label="Toggle navigation menu"
                        className="lg:hidden flex flex-col justify-center items-center w-6 h-6 space-y-1.5 focus:outline-none"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <span className={`block w-5 h-0.5 bg-foreground ${mounted ? 'transition-transform duration-300' : ''} ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-5 h-0.5 bg-foreground ${mounted ? 'transition-opacity duration-300' : ''} ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                        <span className={`block w-5 h-0.5 bg-foreground ${mounted ? 'transition-transform duration-300' : ''} ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-background/95 backdrop-blur-2xl flex flex-col items-center justify-center z-40 ${mounted ? 'transition-opacity duration-500' : ''} ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            >
                <nav className="flex flex-col items-center gap-7 text-xl sm:text-2xl font-semibold">
                    <Link href={"/"} onClick={() => setIsMobileMenuOpen(false)} className={`text-foreground hover:text-foreground/70 ${mounted ? 'transition-colors' : ''}`}>
                        Home
                    </Link>
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`text-foreground hover:text-foreground/70 ${mounted ? 'transition-colors' : ''}`}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link href={"/apply"} onClick={() => setIsMobileMenuOpen(false)} className={`text-foreground hover:text-foreground/70 ${mounted ? 'transition-colors' : ''}`}>
                        Contact
                    </Link>
                </nav>
            </div>
        </header>
    )
}

export default Header
