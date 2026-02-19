"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { NavLink } from "./types";

const NAV_LINKS: NavLink[] = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Why Luminoid", href: "#why-luminoid" },
    { label: "Contact", href: "#contact" },
];

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleMobile = useCallback(() => {
        setMobileOpen((prev) => !prev);
    }, []);

    const closeMobile = useCallback(() => {
        setMobileOpen(false);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-blue-950/98 backdrop-blur-md shadow-lg"
                : "bg-blue-950"
                }`}
            role="banner"
        >
            <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 lg:px-8">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-baseline gap-1 no-underline"
                    aria-label="Luminoid Enterprises — Home"
                >
                    <span className="font-display text-[22px] font-semibold tracking-tight text-white">
                        Luminoid
                    </span>
                    <span className="font-display text-[22px] font-medium italic text-coral-400">
                        Enterprises
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav
                    className="hidden items-center gap-8 lg:flex"
                    aria-label="Primary navigation"
                >
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="relative text-[14px] font-medium tracking-wide text-blue-300 no-underline transition-colors duration-200 hover:text-white"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Desktop CTA */}
                <a
                    href="#contact"
                    className="hidden items-center gap-2 rounded-[var(--radius-md)] bg-coral-500 px-5 py-2.5 text-[14px] font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral-600 hover:shadow-[var(--shadow-coral)] lg:inline-flex"
                >
                    Get a Quote
                    <ArrowRight size={15} strokeWidth={2.5} />
                </a>

                {/* Mobile Hamburger */}
                <button
                    onClick={toggleMobile}
                    className="inline-flex items-center justify-center rounded-[var(--radius-sm)] p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 top-0 z-40 bg-blue-950/60 backdrop-blur-sm lg:hidden"
                    onClick={closeMobile}
                    aria-hidden="true"
                />
            )}

            {/* Mobile Menu Panel */}
            <nav
                className={`fixed right-0 top-0 z-50 flex h-full w-[280px] flex-col bg-blue-950 px-6 pt-6 shadow-xl transition-transform duration-300 ease-out lg:hidden ${mobileOpen ? "translate-x-0" : "translate-x-full"
                    }`}
                aria-label="Mobile navigation"
            >
                {/* Close button */}
                <div className="mb-8 flex justify-end">
                    <button
                        onClick={closeMobile}
                        className="rounded-[var(--radius-sm)] p-2 text-white transition-colors hover:bg-white/10"
                        aria-label="Close menu"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Mobile Links */}
                <div className="flex flex-col gap-2">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={closeMobile}
                            className="rounded-[var(--radius-md)] px-4 py-3 text-[16px] font-medium text-blue-200 no-underline transition-colors duration-200 hover:bg-white/5 hover:text-white"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Mobile CTA */}
                <div className="mt-8 border-t border-blue-800 pt-6">
                    <a
                        href="#contact"
                        onClick={closeMobile}
                        className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-coral-500 px-5 py-3 text-[15px] font-semibold text-white no-underline transition-all duration-200 hover:bg-coral-600"
                    >
                        Get a Quote
                        <ArrowRight size={16} strokeWidth={2.5} />
                    </a>
                </div>
            </nav>
        </header>
    );
}
