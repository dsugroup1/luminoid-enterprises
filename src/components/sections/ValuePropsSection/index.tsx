"use client";

import { motion } from "framer-motion";
import { Layers, Receipt, ShieldCheck } from "lucide-react";
import { ValuePropCard } from "./types";

const VALUE_PROPS: ValuePropCard[] = [
    {
        icon: Layers,
        title: "One Platform, Every Freight Mode",
        description:
            "No more juggling brokers, emails, and spreadsheets. Book air, ocean, and ground shipments — and track them all from a single dashboard.",
    },
    {
        icon: Receipt,
        title: "Transparent, Hassle-Free Pricing",
        description:
            "Clear freight quotes and instant booking confirmations — because getting your cargo moving shouldn't be a guessing game.",
    },
    {
        icon: ShieldCheck,
        title: "A Network You Can Trust",
        description:
            "Every carrier is vetted, every shipment is insured. Focus on your business, not on worrying about who's handling your cargo.",
    },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.5,
            ease: EASE_OUT_EXPO,
        },
    }),
};

export default function ValuePropsSection() {
    return (
        <section
            id="services"
            className="relative py-20 lg:py-28"
            style={{ background: "var(--ivory-pure)" }}
        >
            <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
                {/* ── Header Row: Headline left, supporting text right ── */}
                <div className="mb-14 grid grid-cols-1 items-start gap-6 lg:mb-20 lg:grid-cols-2 lg:gap-16">
                    {/* Headline */}
                    <motion.h2
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        custom={0}
                        className="font-display text-[clamp(30px,4vw,44px)] leading-[1.2] tracking-[-0.018em]"
                        style={{ color: "var(--gray-900)", fontWeight: 600 }}
                    >
                        Because moving cargo across borders shouldn&apos;t be{" "}
                        <em style={{ fontStyle: "italic" }}>this</em> complicated
                    </motion.h2>

                    {/* Supporting text */}
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        custom={1}
                        className="max-w-[440px] text-[16px] leading-[1.75] lg:pt-3"
                        style={{ color: "var(--gray-500)" }}
                    >
                        We&apos;ve navigated the complexities of global freight ourselves
                        — so we built a simpler way to ship, clear customs, and deliver.
                    </motion.p>
                </div>

                {/* ── Cards Grid ── */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {VALUE_PROPS.map((card, idx) => (
                        <motion.div
                            key={card.title}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-60px" }}
                            custom={idx + 2}
                            className="group flex flex-col rounded-[var(--radius-xl)] p-7 transition-shadow duration-300 hover:shadow-[var(--shadow-md)]"
                            style={{
                                background: "var(--white-pure)",
                                border: "1px solid var(--linen)",
                            }}
                        >
                            {/* Icon */}
                            <div
                                className="mb-5 flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)]"
                                style={{
                                    background: "var(--ivory-cool)",
                                    border: "1px solid var(--linen)",
                                }}
                            >
                                <card.icon
                                    size={20}
                                    strokeWidth={1.8}
                                    style={{ color: "var(--gray-700)" }}
                                />
                            </div>

                            {/* Title */}
                            <h3
                                className="mb-2.5 text-[17px] font-semibold leading-snug"
                                style={{ color: "var(--gray-900)" }}
                            >
                                {card.title}
                            </h3>

                            {/* Description */}
                            <p
                                className="text-[14px] leading-[1.7]"
                                style={{ color: "var(--gray-500)" }}
                            >
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
