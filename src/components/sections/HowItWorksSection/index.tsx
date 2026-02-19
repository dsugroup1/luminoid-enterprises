"use client";

import { motion } from "framer-motion";
import {
    MapPin,
    Calendar,
    Clock,
    Ship,
    Star,
    Heart,
    CheckCircle,
    Bell,
} from "lucide-react";

type BezierDefinition = [number, number, number, number];
const EASE_OUT_EXPO: BezierDefinition = [0.23, 1, 0.32, 1];

/* ─────────────────── Phone Frame ─────────────────── */
function PhoneFrame({ children }: { children: React.ReactNode }) {
    return (
        <div
            className="mx-auto w-[220px] overflow-hidden rounded-[28px] border shadow-lg"
            style={{
                borderColor: "var(--gray-200)",
                background: "var(--white-pure)",
            }}
        >
            {/* Status bar */}
            <div
                className="flex items-center justify-between px-5 pb-1 pt-2 text-[10px] font-semibold"
                style={{ color: "var(--gray-900)" }}
            >
                <span>9:41</span>
                <div
                    className="h-6 w-20 rounded-full"
                    style={{ background: "var(--gray-900)" }}
                />
                <div className="flex items-center gap-1">
                    <div className="flex gap-[2px]">
                        {[12, 10, 8, 6].map((h, i) => (
                            <div
                                key={i}
                                className="w-[3px] rounded-sm"
                                style={{ height: `${h}px`, background: "var(--gray-900)" }}
                            />
                        ))}
                    </div>
                </div>
            </div>
            {children}
        </div>
    );
}

/* ─── Mockup 1: Book a Shipment (Create Project analog) ─── */
function ShipmentMockup() {
    return (
        <div className="relative mt-4 flex items-end justify-center">
            {/* Settings card on left */}
            <div
                className="absolute -left-2 bottom-4 z-10 w-[160px] rounded-xl p-3 shadow-md"
                style={{
                    background: "var(--white-pure)",
                    border: "1px solid var(--gray-100)",
                }}
            >
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                        <MapPin size={13} style={{ color: "var(--blue-500)" }} />
                        <div>
                            <p
                                className="text-[11px] font-medium"
                                style={{ color: "var(--gray-900)" }}
                            >
                                Mumbai, India
                            </p>
                            <p className="text-[9px]" style={{ color: "var(--gray-400)" }}>
                                Origin Port
                            </p>
                        </div>
                    </div>
                    <div
                        className="h-px"
                        style={{ background: "var(--gray-100)" }}
                    />
                    <div className="flex items-center gap-2">
                        <Calendar size={13} style={{ color: "var(--blue-500)" }} />
                        <div>
                            <p
                                className="text-[11px] font-medium"
                                style={{ color: "var(--gray-900)" }}
                            >
                                Monday, 14 Apr
                            </p>
                        </div>
                    </div>
                    <div
                        className="h-px"
                        style={{ background: "var(--gray-100)" }}
                    />
                    <div className="flex items-center gap-2">
                        <Clock size={13} style={{ color: "var(--blue-500)" }} />
                        <div>
                            <p
                                className="text-[11px] font-medium"
                                style={{ color: "var(--gray-900)" }}
                            >
                                FCL · 20ft Container
                            </p>
                            <p className="text-[9px]" style={{ color: "var(--gray-400)" }}>
                                Estimated: 18 days
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Phone */}
            <PhoneFrame>
                <div className="px-4 pb-3 pt-1">
                    <div className="mb-3 flex items-center justify-between">
                        <span
                            className="text-[10px]"
                            style={{ color: "var(--gray-400)" }}
                        >
                            ✕
                        </span>
                        <span
                            className="text-[12px] font-semibold"
                            style={{ color: "var(--gray-900)" }}
                        >
                            New Shipment
                        </span>
                        <span className="w-3" />
                    </div>
                    <p
                        className="mb-2 text-[10px]"
                        style={{ color: "var(--gray-500)" }}
                    >
                        Documents (3)
                    </p>
                    {/* Document thumbnails */}
                    <div className="flex gap-2">
                        <div
                            className="h-16 w-14 rounded-lg"
                            style={{ background: "var(--sand)" }}
                        />
                        <div
                            className="relative h-16 w-14 rounded-lg"
                            style={{ background: "var(--linen)" }}
                        >
                            <div
                                className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full text-[8px]"
                                style={{
                                    background: "var(--gray-600)",
                                    color: "var(--white-pure)",
                                }}
                            >
                                ✕
                            </div>
                        </div>
                        <div
                            className="h-16 w-14 rounded-lg"
                            style={{ background: "var(--ivory-warm)" }}
                        />
                    </div>
                    <button
                        className="mt-3 flex items-center gap-1 text-[10px] font-medium"
                        style={{ color: "var(--gray-500)" }}
                    >
                        + Add more
                    </button>
                </div>
            </PhoneFrame>
        </div>
    );
}

/* ─── Mockup 2: Compare Carriers (Hire Talent analog) ─── */
function CarrierMockup() {
    return (
        <div className="relative mt-4 flex justify-center">
            {/* Main profile card */}
            <div
                className="w-[200px] overflow-hidden rounded-xl shadow-lg"
                style={{
                    background: "var(--white-pure)",
                    border: "1px solid var(--gray-100)",
                }}
            >
                {/* Carrier image area */}
                <div
                    className="flex h-24 items-end p-3"
                    style={{
                        background:
                            "linear-gradient(135deg, var(--blue-100), var(--blue-200))",
                    }}
                >
                    <div
                        className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold"
                        style={{
                            background: "var(--white-pure)",
                            color: "var(--blue-500)",
                        }}
                    >
                        <Star
                            size={10}
                            fill="var(--coral-500)"
                            style={{ color: "var(--coral-500)" }}
                        />
                        4.8
                    </div>
                </div>
                <div className="p-3">
                    <p
                        className="text-[13px] font-semibold"
                        style={{ color: "var(--gray-900)" }}
                    >
                        Maersk Line
                    </p>
                    <p className="text-[10px]" style={{ color: "var(--gray-400)" }}>
                        · Ocean Freight
                    </p>
                    {/* Gallery row */}
                    <div className="mt-2 flex gap-1">
                        <div
                            className="h-10 w-10 rounded-md"
                            style={{ background: "var(--blue-50)" }}
                        />
                        <div
                            className="h-10 w-10 rounded-md"
                            style={{ background: "var(--sand)" }}
                        />
                        <div
                            className="h-10 w-10 rounded-md"
                            style={{ background: "var(--linen)" }}
                        />
                    </div>
                    {/* Quote bubble */}
                    <div
                        className="mt-2 rounded-lg p-2 text-[10px]"
                        style={{
                            background: "var(--coral-50)",
                            color: "var(--gray-700)",
                        }}
                    >
                        Mumbai → Rotterdam, 20ft FCL for $1,850
                    </div>
                    <div
                        className="mt-1 flex items-center gap-1 text-[9px]"
                        style={{ color: "var(--gray-400)" }}
                    >
                        <Ship size={10} />
                        $1,850
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─── Mockup 3: Track & Communicate (Communication analog) ─── */
function TrackingMockup() {
    return (
        <div className="relative mt-4 flex justify-center">
            <PhoneFrame>
                <div className="px-4 pb-3 pt-1">
                    <div className="mb-2 flex items-center justify-between">
                        <p
                            className="text-[13px] font-semibold"
                            style={{ color: "var(--gray-900)" }}
                        >
                            Shipments
                        </p>
                        <Bell size={14} style={{ color: "var(--gray-400)" }} />
                    </div>

                    {/* Tab bar */}
                    <div className="mb-3 flex gap-2">
                        {["Active", "Delivered", "Drafts"].map((tab, i) => (
                            <span
                                key={tab}
                                className="rounded-full px-2 py-0.5 text-[9px] font-medium"
                                style={{
                                    background:
                                        i === 0 ? "var(--blue-950)" : "var(--gray-100)",
                                    color:
                                        i === 0 ? "var(--white-pure)" : "var(--gray-500)",
                                }}
                            >
                                {tab}
                            </span>
                        ))}
                    </div>

                    {/* Shipment items */}
                    {[
                        {
                            carrier: "Maersk Line",
                            route: "Mumbai → Rotterdam · FCL",
                            time: "ETA: 12 Apr",
                            unread: true,
                        },
                        {
                            carrier: "Maersk Line",
                            route: "Mumbai → Rotterdam · FCL",
                            time: "ETA: 12 Apr",
                            unread: false,
                        },
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="mb-2 flex items-start gap-2 rounded-lg p-2"
                            style={{
                                background: item.unread
                                    ? "var(--blue-50)"
                                    : "transparent",
                            }}
                        >
                            <div
                                className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                                style={{ background: "var(--blue-100)" }}
                            >
                                <Ship size={12} style={{ color: "var(--blue-500)" }} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between">
                                    <p
                                        className="text-[11px] font-semibold"
                                        style={{ color: "var(--gray-900)" }}
                                    >
                                        {item.carrier}
                                    </p>
                                    <span
                                        className="text-[9px]"
                                        style={{ color: "var(--gray-400)" }}
                                    >
                                        {item.time}
                                    </span>
                                </div>
                                <p
                                    className="truncate text-[9px]"
                                    style={{ color: "var(--gray-500)" }}
                                >
                                    {item.route}
                                </p>
                                {item.unread && (
                                    <p
                                        className="mt-0.5 text-[9px]"
                                        style={{ color: "var(--gray-400)" }}
                                    >
                                        Vessel departed — on schedule
                                    </p>
                                )}
                            </div>
                            {item.unread && (
                                <div
                                    className="mt-2 h-2 w-2 shrink-0 rounded-full"
                                    style={{ background: "var(--blue-500)" }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </PhoneFrame>
        </div>
    );
}

/* ─── Mockup 4: Ship with Confidence (Freely Trust analog) ─── */
function TrustMockup() {
    return (
        <div className="relative mt-4 flex justify-center">
            {/* Portfolio/review cards */}
            <div className="relative w-[220px]">
                {/* Background card — shipment details */}
                <div
                    className="rounded-xl p-3 shadow-md"
                    style={{
                        background: "var(--white-pure)",
                        border: "1px solid var(--gray-100)",
                    }}
                >
                    <p
                        className="text-[12px] font-semibold"
                        style={{ color: "var(--gray-900)" }}
                    >
                        FCL Ocean Freight
                    </p>
                    <p className="text-[10px]" style={{ color: "var(--blue-500)" }}>
                        28 Mar
                    </p>
                    <div className="mt-2 flex gap-3">
                        <div className="flex items-center gap-1">
                            <Heart
                                size={10}
                                fill="var(--coral-500)"
                                style={{ color: "var(--coral-500)" }}
                            />
                            <span
                                className="text-[9px]"
                                style={{ color: "var(--gray-500)" }}
                            >
                                123
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            <CheckCircle size={10} style={{ color: "var(--blue-500)" }} />
                            <span
                                className="text-[9px]"
                                style={{ color: "var(--gray-500)" }}
                            >
                                13
                            </span>
                        </div>
                    </div>
                    <p
                        className="mt-2 text-[9px] leading-relaxed"
                        style={{ color: "var(--gray-600)" }}
                    >
                        Shipment handled with care. Customs clearance was faster than
                        expected. Highly recommended.
                    </p>
                    <p className="mt-1 text-[9px]" style={{ color: "var(--gray-400)" }}>
                        $2,500 · Mumbai → Rotterdam · 28 Mar
                    </p>
                </div>

                {/* Review overlay card */}
                <div
                    className="absolute -bottom-3 -right-4 w-[180px] rounded-xl p-3 shadow-lg"
                    style={{
                        background: "var(--white-pure)",
                        border: "1px solid var(--gray-100)",
                    }}
                >
                    <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                                key={s}
                                size={12}
                                fill={s <= 4 ? "var(--coral-500)" : "var(--gray-200)"}
                                style={{
                                    color: s <= 4 ? "var(--coral-500)" : "var(--gray-200)",
                                }}
                            />
                        ))}
                    </div>
                    <p
                        className="mt-1 text-[10px] leading-relaxed"
                        style={{ color: "var(--gray-700)" }}
                    >
                        Shipment arrived on time — cargo in perfect condition!
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                        <div
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-bold"
                            style={{
                                background: "var(--blue-100)",
                                color: "var(--blue-500)",
                            }}
                        >
                            AK
                        </div>
                        <div>
                            <p
                                className="text-[10px] font-semibold"
                                style={{ color: "var(--gray-900)" }}
                            >
                                Ankit Kumar
                            </p>
                            <p
                                className="flex items-center gap-1 text-[8px]"
                                style={{ color: "var(--gray-400)" }}
                            >
                                <Star
                                    size={8}
                                    fill="var(--coral-500)"
                                    style={{ color: "var(--coral-500)" }}
                                />
                                5.0 · Verified Shipper
                            </p>
                        </div>
                    </div>
                </div>

                {/* Floating heart badge */}
                <div
                    className="absolute -right-2 bottom-12 flex items-center gap-1 rounded-full px-2 py-1 shadow-md"
                    style={{
                        background: "var(--white-pure)",
                        border: "1px solid var(--gray-100)",
                    }}
                >
                    <Heart
                        size={12}
                        fill="var(--coral-500)"
                        style={{ color: "var(--coral-500)" }}
                    />
                    <span
                        className="text-[10px] font-semibold"
                        style={{ color: "var(--coral-500)" }}
                    >
                        123
                    </span>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════ MAIN SECTION ═══════════════════ */

const FEATURE_CARDS = [
    {
        title: "Book a Shipment",
        subtitle: "Add cargo details, upload documents.",
        bgColor: "var(--gray-50)",
        mockup: <ShipmentMockup />,
    },
    {
        title: "Compare Carriers",
        subtitle: "Find the best rate and route.",
        bgColor: "hsl(252, 40%, 96%)",
        mockup: <CarrierMockup />,
    },
    {
        title: "Track & Communicate",
        subtitle: "All updates in one dashboard.",
        bgColor: "hsl(150, 30%, 95%)",
        mockup: <TrackingMockup />,
    },
    {
        title: "Ship with Confidence",
        subtitle: "Vetted carriers, verified reviews.",
        bgColor: "var(--ivory-warm)",
        mockup: <TrustMockup />,
    },
];

export default function HowItWorksSection() {
    return (
        <section
            id="why-luminoid"
            className="relative py-20 lg:py-28"
            style={{ background: "var(--ivory-pure)" }}
        >
            <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
                {/* ── Headline ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    className="mx-auto mb-16 max-w-2xl text-center lg:mb-20"
                >
                    <h2
                        className="font-display text-[clamp(28px,4vw,44px)] leading-[1.15] tracking-[-0.015em]"
                        style={{ color: "var(--gray-900)", fontWeight: 600 }}
                    >
                        We&rsquo;ve handled the complexity,{" "}
                        <br className="hidden sm:block" />
                        now it&rsquo;s your turn to <em>grow</em>
                    </h2>
                    <p
                        className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed lg:text-base"
                        style={{ color: "var(--gray-500)" }}
                    >
                        Whether you&rsquo;re shipping raw materials or finished goods,
                        everything is designed to move effortlessly.
                    </p>
                </motion.div>

                {/* ── 2×2 Card Grid ── */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
                    {FEATURE_CARDS.map((card, idx) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{
                                duration: 0.5,
                                delay: idx * 0.1,
                                ease: EASE_OUT_EXPO,
                            }}
                            className="group overflow-hidden rounded-[var(--radius-xl)] p-6 pb-0 lg:p-8 lg:pb-0"
                            style={{ background: card.bgColor }}
                        >
                            {/* Text */}
                            <h3
                                className="font-display text-[22px] leading-snug tracking-[-0.01em] lg:text-[26px]"
                                style={{
                                    color: "var(--gray-900)",
                                    fontWeight: 600,
                                    fontStyle: "italic",
                                }}
                            >
                                {card.title}
                            </h3>
                            <p
                                className="mt-2 text-[14px] leading-relaxed"
                                style={{ color: "var(--gray-500)" }}
                            >
                                {card.subtitle}
                            </p>

                            {/* Mockup visual */}
                            <div className="relative mt-6 min-h-[260px] overflow-hidden lg:mt-8 lg:min-h-[300px]">
                                {card.mockup}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
