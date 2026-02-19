"use client";

import { motion } from "framer-motion";
import {
    Factory,
    ShoppingCart,
    Pill,
    Car,
    Shirt,
    Package,
    FlaskConical,
    Wheat,
    Cpu,
    HardHat,
    Armchair,
    Gem,
    UtensilsCrossed,
    Cog,
} from "lucide-react";
import { AudienceChip } from "./types";

const ROW_ONE: AudienceChip[] = [
    {
        icon: Factory,
        label: "Manufacturers",
        gradient: "linear-gradient(135deg, var(--blue-100), var(--blue-200))",
    },
    {
        icon: ShoppingCart,
        label: "E-Commerce Brands",
        gradient: "linear-gradient(135deg, var(--coral-100), var(--coral-200))",
    },
    {
        icon: Pill,
        label: "Pharma Exporters",
        gradient: "linear-gradient(135deg, var(--blue-50), var(--blue-100))",
    },
    {
        icon: Car,
        label: "Auto Parts Suppliers",
        gradient: "linear-gradient(135deg, var(--sand), var(--linen))",
    },
    {
        icon: Shirt,
        label: "Textile Traders",
        gradient: "linear-gradient(135deg, var(--coral-50), var(--coral-100))",
    },
    {
        icon: Package,
        label: "FMCG Distributors",
        gradient: "linear-gradient(135deg, var(--blue-200), var(--blue-300))",
    },
    {
        icon: FlaskConical,
        label: "Chemical Shippers",
        gradient: "linear-gradient(135deg, var(--ivory-warm), var(--sand))",
    },
];

const ROW_TWO: AudienceChip[] = [
    {
        icon: Wheat,
        label: "Agri Exporters",
        gradient: "linear-gradient(135deg, var(--sand), var(--ivory-warm))",
    },
    {
        icon: Cpu,
        label: "Electronics Importers",
        gradient: "linear-gradient(135deg, var(--blue-100), var(--blue-50))",
    },
    {
        icon: HardHat,
        label: "Steel Traders",
        gradient: "linear-gradient(135deg, var(--gray-200), var(--gray-100))",
    },
    {
        icon: Armchair,
        label: "Furniture Makers",
        gradient: "linear-gradient(135deg, var(--linen), var(--ivory-cool))",
    },
    {
        icon: Gem,
        label: "Fashion Houses",
        gradient: "linear-gradient(135deg, var(--coral-100), var(--coral-50))",
    },
    {
        icon: UtensilsCrossed,
        label: "Food Processors",
        gradient: "linear-gradient(135deg, var(--ivory-warm), var(--linen))",
    },
    {
        icon: Cog,
        label: "Machinery OEMs",
        gradient: "linear-gradient(135deg, var(--blue-50), var(--ivory-cool))",
    },
];

function Chip({ chip }: { chip: AudienceChip }) {
    return (
        <div className="flex shrink-0 items-center gap-3 pr-8 lg:pr-10">
            {/* Tilted thumbnail */}
            <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-lg)] shadow-sm"
                style={{
                    background: chip.gradient,
                    transform: "rotate(-6deg)",
                    border: "1px solid var(--linen)",
                }}
            >
                <chip.icon
                    size={20}
                    strokeWidth={1.6}
                    style={{ color: "var(--gray-600)", transform: "rotate(6deg)" }}
                />
            </div>

            {/* Label */}
            <span
                className="whitespace-nowrap text-[15px] font-medium"
                style={{ color: "var(--gray-700)" }}
            >
                {chip.label}
            </span>
        </div>
    );
}

function MarqueeRow({
    chips,
    direction,
}: {
    chips: AudienceChip[];
    direction: "left" | "right";
}) {
    // Duplicate chips to make seamless loop
    const doubled = [...chips, ...chips];

    return (
        <div className="relative overflow-hidden">
            {/* Fade masks */}
            <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 lg:w-32"
                style={{
                    background:
                        "linear-gradient(to right, var(--white-pure), transparent)",
                }}
            />
            <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 lg:w-32"
                style={{
                    background:
                        "linear-gradient(to left, var(--white-pure), transparent)",
                }}
            />

            {/* Scrolling track */}
            <div
                className="flex items-center py-4"
                style={{
                    animation: `marquee-${direction} 35s linear infinite`,
                    width: "max-content",
                }}
            >
                {doubled.map((chip, idx) => (
                    <Chip key={`${chip.label}-${idx}`} chip={chip} />
                ))}
            </div>
        </div>
    );
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function AudienceSection() {
    return (
        <section
            id="about"
            className="relative overflow-hidden py-20 lg:py-28"
            style={{ background: "var(--ivory-pure)" }}
        >
            {/* Marquee keyframes */}
            <style>{`
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="animation: marquee"] {
            animation-play-state: paused !important;
          }
        }
      `}</style>

            <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
                {/* Headline */}
                <motion.h2
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    className="mb-12 text-center font-display text-[clamp(28px,4vw,42px)] leading-[1.2] tracking-[-0.015em] lg:mb-16"
                    style={{ color: "var(--gray-900)", fontWeight: 600 }}
                >
                    For every business that ships
                </motion.h2>
            </div>

            {/* Full-width marquee rows */}
            <div className="flex flex-col gap-2">
                <MarqueeRow chips={ROW_ONE} direction="right" />
                <MarqueeRow chips={ROW_TWO} direction="left" />
            </div>
        </section>
    );
}
