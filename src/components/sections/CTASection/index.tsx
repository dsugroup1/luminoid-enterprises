"use client";

import { motion, useMotionValue, useSpring, useTransform, MotionValue } from "framer-motion";
import { ArrowRight, Ship, Plane, Truck, Package, Globe, Anchor, Container, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";

const ICONS = [
    { Icon: Ship, color: "var(--blue-500)", x: "10%", y: "20%", delay: 0 },
    { Icon: Plane, color: "var(--coral-500)", x: "85%", y: "15%", delay: 0.2 },
    { Icon: Truck, color: "var(--gray-600)", x: "15%", y: "75%", delay: 0.4 },
    { Icon: Package, color: "var(--blue-400)", x: "80%", y: "80%", delay: 0.6 },
    { Icon: Globe, color: "var(--blue-300)", x: "50%", y: "10%", delay: 0.8 },
    { Icon: Anchor, color: "var(--gray-400)", x: "25%", y: "50%", delay: 1 },
    { Icon: Container, color: "var(--coral-400)", x: "70%", y: "45%", delay: 1.2 },
    { Icon: MapPin, color: "var(--blue-600)", x: "40%", y: "90%", delay: 1.4 },
];

function FloatingIcon({
    Icon,
    color,
    x,
    y,
    delay,
    mouseX,
    mouseY,
}: {
    Icon: React.ElementType;
    color: string;
    x: string;
    y: string;
    delay: number;
    mouseX: MotionValue<number>;
    mouseY: MotionValue<number>;
}) {
    // Parallax effect based on mouse position
    // Different icons move at slightly different speeds/directions for depth
    const moveX = useTransform(mouseX, [0, 1], [-20 * (delay + 0.5), 20 * (delay + 0.5)]);
    const moveY = useTransform(mouseY, [0, 1], [-20 * (delay + 0.5), 20 * (delay + 0.5)]);

    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(moveX, springConfig);
    const springY = useSpring(moveY, springConfig);

    return (
        <motion.div
            style={{
                left: x,
                top: y,
                x: springX,
                y: springY,
                position: "absolute",
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 0.8, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
        >
            <motion.div
                animate={{
                    y: [0, -15, 0],
                }}
                transition={{
                    duration: 3 + delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm backdrop-blur-sm lg:h-16 lg:w-16"
                style={{
                    background: "rgba(255, 255, 255, 0.6)",
                    border: "1px solid rgba(255, 255, 255, 0.8)",
                    color: color,
                }}
            >
                <Icon size={28} strokeWidth={1.5} className="lg:w-8 lg:h-8" />
            </motion.div>
        </motion.div>
    );
}

export default function CTASection() {
    const ref = useRef<HTMLElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!ref.current) return;
            const { left, top, width, height } = ref.current.getBoundingClientRect();
            const x = (e.clientX - left) / width;
            const y = (e.clientY - top) / height;
            mouseX.set(x);
            mouseY.set(y);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    const scrollToContact = (e: React.MouseEvent) => {
        e.preventDefault();
        const contactSection = document.getElementById("contact");
        // Since FaqContactSection might not have an ID yet, we'll try to find it or verify
        // The plan says "Make this section below the contact us form section", wait.
        // Re-reading user request: "Make this section below the contact us form section"
        // And "the button could go to contact us form".
        // If this section is BELOW the contact form, scrolling TO the contact form means scrolling UP.
        // Wait, "Make this section below the contact us form section" - created a new section.
        // "I just want a button rather than collecting emails here" - refers to the OLD "AudienceSection" (or similar) I think.
        // Actually, looking at the screenshot provided (which I can't see but user described),
        // and "In this section, instead of images, make them icons...".
        // The screenshot shows "Ready to join the next era...". This looks like a pre-footer CTA.
        // The user says "Make this section below the contact us form section".
        // Currently page structure: Hero -> ValueProps -> Audience -> HowItWorks -> FaqContact.
        // User wants this NEW/MODIFIED section (based on the screenshot concept) to be BELOW FaqContact? Or maybe REPLACE AudienceSection?
        // Let's re-read carefully: "Make this section below the contact us form section... In this section, instead of images..."
        // It seems the user wants a NEW section at the bottom (or below contact form) that resembles the screenshot but with icons.
        // And regarding the "Ready to join..." text, I will use generic freight text.

        // If I put it below Contact Form, and button goes to Contact Form, it scrolls up. That's fine.
        // I need to ensure FaqContactSection has an ID.
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
        } else {
            // Fallback if ID is missing, though I should add it.
            // Try to scroll to specific element if possible or just bottom
            document.querySelector("section:has(form)")?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section
            ref={ref}
            className="relative overflow-hidden py-32 lg:py-40"
            style={{ background: "var(--ivory-pure)" }}
        >
            {/* Background Gradient Spot */}
            <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40 blur-[100px]"
                style={{
                    width: "600px",
                    height: "600px",
                    background: "radial-gradient(circle, var(--blue-100) 0%, transparent 70%)",
                }}
            />

            {/* Floating Icons */}
            <div className="absolute inset-0 pointer-events-none">
                {ICONS.map((icon, idx) => (
                    <FloatingIcon
                        key={idx}
                        {...icon}
                        mouseX={mouseX}
                        mouseY={mouseY}
                    />
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    className="font-display text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-tight mb-8"
                    style={{ color: "var(--gray-900)", fontWeight: 600 }}
                >
                    Ready to streamline your <br className="hidden sm:block" />
                    global logistics?
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                >
                    <button
                        onClick={scrollToContact}
                        className="group inline-flex items-center gap-2 rounded-full px-8 py-4 text-[16px] font-semibold transition-all hover:scale-105 hover:shadow-lg"
                        style={{
                            background: "var(--gray-900)",
                            color: "var(--white-pure)",
                        }}
                    >
                        Contact Us
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <p
                        className="mt-6 text-sm font-medium"
                        style={{ color: "var(--gray-500)" }}
                    >
                        Join 4,200+ businesses shipping with Luminoid
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
