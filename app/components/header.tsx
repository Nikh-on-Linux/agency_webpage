"use client"
import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const emptySubscribe = () => () => {};

function Header({ className = "" }: { className?: string }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
    const pathname = usePathname();

    const navLinkClass = (href: string) =>
        `hover:text-foreground tracking-wide ${
            pathname === href ? 'text-foreground' : ''
        } ${mounted ? 'transition-colors' : ''}`;

    return (
        <header className={`fixed top-0 left-0 w-full z-50 flex flex-col items-center justify-center px-6 md:px-12 ${className}`}>
            <div className='flex flex-row w-full items-center justify-between py-6 relative z-50'>
                
                {/* Logo */}
                <div className='flex flex-row items-center gap-8'>
                    <Link href={"/"} onClick={() => setIsMobileMenuOpen(false)} className={`font-sans text-lg md:text-xl font-bold tracking-tight text-foreground/90 hover:text-foreground ${mounted ? 'transition-colors' : ''}`}>
                        Arogya AI
                    </Link>
                    
                    {/* Desktop Nav */}
                    <nav className='hidden md:block'>
                        <ul className='flex flex-row text-xs md:text-sm font-medium items-center gap-8 text-foreground/70'>
                            <li>
                                <Link href={"/projects"} className={navLinkClass("/projects")}>
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link href={"/why-we-exist"} className={navLinkClass("/why-we-exist")}>
                                    Philosophy
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>

                {/* Right Side (CTA & Mobile Menu Toggle) */}
                <div className='flex items-center gap-4'>
                    <Link 
                        href={"/apply"}
                        className={`bg-foreground text-background text-xs md:text-sm font-semibold px-5 py-2 hover:scale-105 active:scale-95 rounded-full ${mounted ? 'transition-all duration-300' : ''}`}
                    >
                        Contact
                    </Link>
                    
                    {/* Mobile Hamburger */}
                    <button 
                        aria-label="Toggle navigation menu"
                        className="md:hidden flex flex-col justify-center items-center w-6 h-6 space-y-1.5 focus:outline-none"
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
                <nav className="flex flex-col items-center gap-8 text-2xl font-semibold">
                    <Link href={"/"} onClick={() => setIsMobileMenuOpen(false)} className={`text-foreground hover:text-foreground/70 ${mounted ? 'transition-colors' : ''}`}>
                        Home
                    </Link>
                    <Link href={"/projects"} onClick={() => setIsMobileMenuOpen(false)} className={`text-foreground hover:text-foreground/70 ${mounted ? 'transition-colors' : ''}`}>
                        Projects
                    </Link>
                    <Link href={"/why-we-exist"} onClick={() => setIsMobileMenuOpen(false)} className={`text-foreground hover:text-foreground/70 ${mounted ? 'transition-colors' : ''}`}>
                        Philosophy
                    </Link>
                    <Link href={"/apply"} onClick={() => setIsMobileMenuOpen(false)} className={`text-foreground hover:text-foreground/70 ${mounted ? 'transition-colors' : ''}`}>
                        Contact
                    </Link>
                </nav>
            </div>
        </header>
    )
}

export default Header
