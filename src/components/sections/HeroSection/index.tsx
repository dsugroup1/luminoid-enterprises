"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe, Shield, Clock } from "lucide-react";
import Image from "next/image";
import { HeroStat } from "./types";

const HERO_STATS: HeroStat[] = [
    { value: "4,200+", label: "Shipments Cleared" },
    { value: "40+", label: "Countries Served" },
    { value: "12+", label: "Years of Trust" },
];

const TRUST_BADGES = [
    { icon: Globe, label: "Global Network" },
    { icon: Shield, label: "ISO 9001 Certified" },
    { icon: Clock, label: "24/7 Tracking" },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.12,
            duration: 0.5,
            ease: EASE_OUT_EXPO,
        },
    }),
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            delay: 0.4,
            duration: 0.6,
            ease: EASE_OUT_EXPO,
        },
    },
};

export default function HeroSection() {
    return (
        <section
            id="hero"
            className="relative overflow-hidden pt-[72px]"
            style={{ background: "var(--ivory-pure)" }}
        >
            {/* Subtle gradient orbs */}
            <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
            >
                <div
                    className="absolute -right-[200px] -top-[100px] h-[500px] w-[500px] rounded-full opacity-60"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(74, 132, 188, 0.1) 0%, transparent 65%)",
                    }}
                />
                <div
                    className="absolute -left-[120px] bottom-[10%] h-[400px] w-[400px] rounded-full opacity-50"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(232, 96, 74, 0.07) 0%, transparent 60%)",
                    }}
                />
            </div>

            <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
                {/* ── LEFT: Content ── */}
                <div className="flex flex-col items-start">
                    {/* Eyebrow */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0}
                        className="mb-6 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-1.5"
                        style={{
                            background: "var(--blue-100)",
                            border: "1px solid var(--blue-200)",
                        }}
                    >
                        <span
                            className="text-[11px] font-semibold uppercase tracking-[0.1em]"
                            style={{ color: "var(--blue-600)" }}
                        >
                            Freight Aggregation · India & Global
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={1}
                        className="mb-5 font-display text-[clamp(36px,5vw,58px)] leading-[1.12] tracking-[-0.02em]"
                        style={{ color: "var(--gray-900)", fontWeight: 600 }}
                    >
                        Move Cargo.{" "}
                        <em
                            className="not-italic"
                            style={{ color: "var(--coral-500)", fontStyle: "italic" }}
                        >
                            Trust
                        </em>{" "}
                        the Network.
                    </motion.h1>

                    {/* Body */}
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={2}
                        className="mb-8 max-w-[460px] text-[17px] leading-[1.75]"
                        style={{ color: "var(--gray-600)" }}
                    >
                        Your freight, cleared and delivered across 40+ countries. One
                        platform for air, ocean, and ground — with real-time tracking and a
                        dedicated account manager from booking to delivery.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={3}
                        className="mb-10 flex flex-wrap items-center gap-4"
                    >
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-[var(--radius-lg)] px-7 py-3.5 text-[15px] font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-0.5"
                            style={{
                                background: "var(--coral-500)",
                                boxShadow: "var(--shadow-sm)",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "var(--coral-600)";
                                e.currentTarget.style.boxShadow = "var(--shadow-coral)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "var(--coral-500)";
                                e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                            }}
                        >
                            Get a Freight Quote
                            <ArrowRight size={16} strokeWidth={2.5} />
                        </a>
                        <a
                            href="#services"
                            className="inline-flex items-center gap-2 rounded-[var(--radius-lg)] border px-7 py-3.5 text-[15px] font-medium no-underline transition-all duration-200 hover:-translate-y-0.5"
                            style={{
                                background: "var(--white-pure)",
                                color: "var(--gray-900)",
                                borderColor: "var(--gray-300)",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = "var(--blue-500)";
                                e.currentTarget.style.color = "var(--blue-500)";
                                e.currentTarget.style.background = "var(--blue-50)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = "var(--gray-300)";
                                e.currentTarget.style.color = "var(--gray-900)";
                                e.currentTarget.style.background = "var(--white-pure)";
                            }}
                        >
                            See How It Works
                        </a>
                    </motion.div>

                    {/* Trust Badges */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={4}
                        className="flex flex-wrap items-center gap-6"
                    >
                        {TRUST_BADGES.map((badge) => (
                            <div
                                key={badge.label}
                                className="flex items-center gap-2"
                            >
                                <badge.icon
                                    size={16}
                                    strokeWidth={2}
                                    style={{ color: "var(--blue-500)" }}
                                />
                                <span
                                    className="text-[13px] font-medium"
                                    style={{ color: "var(--gray-500)" }}
                                >
                                    {badge.label}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* ── RIGHT: Image + Floating Card ── */}
                <motion.div
                    variants={scaleIn}
                    initial="hidden"
                    animate="visible"
                    className="relative"
                >
                    {/* Hero Image */}
                    <div
                        className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-2xl)]"
                        style={{ boxShadow: "var(--shadow-xl)" }}
                    >
                        <Image
                            src="/images/hero-cargo.jpg"
                            alt="Aerial view of a major international cargo port with container ships, cranes, and shipping containers — representing Luminoid's global freight network"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        {/* Image overlay for better text contrast */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    "linear-gradient(135deg, rgba(13,27,42,0.15) 0%, transparent 50%)",
                            }}
                        />
                    </div>

                    {/* Floating Stats Card */}
                    <div
                        className="absolute -bottom-6 -left-4 rounded-[var(--radius-xl)] px-6 py-5 lg:-left-8"
                        style={{
                            background: "var(--white-pure)",
                            boxShadow: "var(--shadow-lg)",
                            border: "1px solid var(--linen)",
                        }}
                    >
                        <div className="flex items-center gap-6">
                            {HERO_STATS.map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`flex flex-col ${idx > 0 ? "border-l pl-6" : ""
                                        }`}
                                    style={{
                                        borderColor: idx > 0 ? "var(--linen)" : undefined,
                                    }}
                                >
                                    <span
                                        className="font-display text-[24px] font-semibold tracking-tight"
                                        style={{ color: "var(--blue-950)" }}
                                    >
                                        {stat.value}
                                    </span>
                                    <span
                                        className="text-[12px] font-medium"
                                        style={{ color: "var(--gray-500)" }}
                                    >
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Bottom divider */}
            <div
                className="h-px w-full"
                style={{ background: "var(--linen)" }}
            />
        </section>
    );
}
