"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, CheckCircle, ArrowRight } from "lucide-react";
import { FaqItem, ContactFormData, ContactFormErrors } from "./types";

type BezierDefinition = [number, number, number, number];
const EASE_OUT_EXPO: BezierDefinition = [0.23, 1, 0.32, 1];

/* ─────────────────── FAQ DATA ─────────────────── */
const FAQ_ITEMS: FaqItem[] = [
    {
        question: "How does Luminoid's freight aggregation work?",
        answer:
            "Luminoid connects you with a vetted network of carriers across air, ocean, and ground. You submit your cargo details, and our platform instantly matches you with the best rate and route — no brokers, no back-and-forth emails. Everything from booking to customs clearance is managed from a single dashboard.",
    },
    {
        question: "What shipping modes do you support?",
        answer:
            "We support FCL and LCL ocean freight, air cargo, and ground transportation across 40+ countries. You can mix modes for multimodal shipments depending on your timeline and budget requirements.",
    },
    {
        question: "How are carrier rates determined?",
        answer:
            "Rates are sourced directly from our carrier network in real-time. You'll see transparent pricing with no hidden fees — the rate you see is the rate you pay. Volume discounts are applied automatically based on your shipping history.",
    },
    {
        question: "Is my cargo insured during transit?",
        answer:
            "Every shipment on Luminoid includes basic cargo insurance at no extra cost. We also offer extended coverage options for high-value goods. You can customise your insurance tier during the booking process.",
    },
    {
        question: "What documents do I need for customs clearance?",
        answer:
            "Required documents vary by destination, but typically include a commercial invoice, packing list, and bill of lading. Our platform auto-generates document checklists tailored to your specific route and cargo type.",
    },
    {
        question: "How can I track my shipment in real-time?",
        answer:
            "Once your shipment is booked, you'll receive live tracking updates via the Luminoid dashboard. You'll see vessel position, estimated arrival, and customs status — all updated in real-time with push notifications for milestones.",
    },
];

/* ─────────────────── VALIDATION ─────────────────── */
function validateForm(data: ContactFormData): ContactFormErrors {
    const errors: ContactFormErrors = {};

    if (!data.firstName.trim()) {
        errors.firstName = "First name is required";
    } else if (data.firstName.trim().length < 2) {
        errors.firstName = "Must be at least 2 characters";
    }

    if (!data.lastName.trim()) {
        errors.lastName = "Last name is required";
    } else if (data.lastName.trim().length < 2) {
        errors.lastName = "Must be at least 2 characters";
    }

    if (!data.email.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
        errors.email = "Please enter a valid email address";
    }

    if (!data.company.trim()) {
        errors.company = "Company name is required";
    }

    if (!data.message.trim()) {
        errors.message = "Message is required";
    } else if (data.message.trim().length < 10) {
        errors.message = "Must be at least 10 characters";
    }

    return errors;
}

/* ─────────────────── FAQ ACCORDION ─────────────────── */
function FaqAccordion() {
    const [activeIndex, setActiveIndex] = useState<number>(0);

    const toggle = useCallback(
        (index: number) => {
            setActiveIndex(activeIndex === index ? -1 : index);
        },
        [activeIndex]
    );

    return (
        <div className="flex flex-col">
            {FAQ_ITEMS.map((item, idx) => (
                <div
                    key={idx}
                    className="border-b"
                    style={{ borderColor: "var(--gray-200)" }}
                >
                    <button
                        onClick={() => toggle(idx)}
                        className="flex w-full items-center justify-between py-5 text-left transition-colors"
                        aria-expanded={activeIndex === idx}
                    >
                        <span
                            className="pr-4 text-[15px] font-semibold leading-snug lg:text-base"
                            style={{ color: "var(--gray-900)" }}
                        >
                            {item.question}
                        </span>
                        <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center"
                            style={{ color: "var(--gray-500)" }}
                        >
                            {activeIndex === idx ? (
                                <Minus size={18} strokeWidth={2} />
                            ) : (
                                <Plus size={18} strokeWidth={2} />
                            )}
                        </span>
                    </button>

                    <AnimatePresence initial={false}>
                        {activeIndex === idx && (
                            <motion.div
                                key="content"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                                className="overflow-hidden"
                            >
                                <p
                                    className="pb-5 text-[14px] leading-relaxed"
                                    style={{ color: "var(--gray-500)" }}
                                >
                                    {item.answer}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}

/* ─────────────────── CONTACT FORM ─────────────────── */
function ContactForm() {
    const [formData, setFormData] = useState<ContactFormData>({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        message: "",
    });
    const [errors, setErrors] = useState<ContactFormErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = useCallback(
        (field: keyof ContactFormData, value: string) => {
            setFormData((prev) => ({ ...prev, [field]: value }));
            // Clear error on change
            if (errors[field]) {
                setErrors((prev) => {
                    const copy = { ...prev };
                    delete copy[field];
                    return copy;
                });
            }
        },
        [errors]
    );

    const handleSubmit = useCallback(
        async (e: React.FormEvent) => {
            e.preventDefault();
            const validationErrors = validateForm(formData);

            if (Object.keys(validationErrors).length > 0) {
                setErrors(validationErrors);
                return;
            }

            setIsSubmitting(true);
            // Simulate network delay
            await new Promise((resolve) => setTimeout(resolve, 1200));
            setIsSubmitting(false);
            setSubmitted(true);
        },
        [formData]
    );

    if (submitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="flex flex-col items-center justify-center py-12 text-center"
            >
                <div
                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
                    style={{ background: "var(--blue-50)" }}
                >
                    <CheckCircle size={28} style={{ color: "var(--blue-500)" }} />
                </div>
                <h4
                    className="font-display text-xl font-semibold"
                    style={{ color: "var(--gray-900)" }}
                >
                    Thank you!
                </h4>
                <p
                    className="mt-2 max-w-xs text-[14px] leading-relaxed"
                    style={{ color: "var(--gray-500)" }}
                >
                    We&rsquo;ve received your message. Our team will get back to you
                    within 24 hours.
                </p>
                <button
                    onClick={() => {
                        setSubmitted(false);
                        setFormData({
                            firstName: "",
                            lastName: "",
                            email: "",
                            company: "",
                            message: "",
                        });
                        setErrors({});
                    }}
                    className="mt-6 text-[14px] font-medium transition-colors hover:opacity-80"
                    style={{ color: "var(--blue-500)" }}
                >
                    Send another message
                </button>
            </motion.div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {/* First + Last Name row */}
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <input
                        type="text"
                        placeholder="First name"
                        value={formData.firstName}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                        className="w-full rounded-[var(--radius-lg)] px-4 py-3 text-[14px] outline-none transition-shadow"
                        style={{
                            background: "var(--gray-50)",
                            color: "var(--gray-900)",
                            border: errors.firstName
                                ? "1.5px solid var(--coral-500)"
                                : "1.5px solid var(--gray-200)",
                        }}
                    />
                    {errors.firstName && (
                        <p
                            className="mt-1 text-[12px]"
                            style={{ color: "var(--coral-500)" }}
                        >
                            {errors.firstName}
                        </p>
                    )}
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Last name"
                        value={formData.lastName}
                        onChange={(e) => handleChange("lastName", e.target.value)}
                        className="w-full rounded-[var(--radius-lg)] px-4 py-3 text-[14px] outline-none transition-shadow"
                        style={{
                            background: "var(--gray-50)",
                            color: "var(--gray-900)",
                            border: errors.lastName
                                ? "1.5px solid var(--coral-500)"
                                : "1.5px solid var(--gray-200)",
                        }}
                    />
                    {errors.lastName && (
                        <p
                            className="mt-1 text-[12px]"
                            style={{ color: "var(--coral-500)" }}
                        >
                            {errors.lastName}
                        </p>
                    )}
                </div>
            </div>

            {/* Email */}
            <div>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full rounded-[var(--radius-lg)] px-4 py-3 text-[14px] outline-none transition-shadow"
                    style={{
                        background: "var(--gray-50)",
                        color: "var(--gray-900)",
                        border: errors.email
                            ? "1.5px solid var(--coral-500)"
                            : "1.5px solid var(--gray-200)",
                    }}
                />
                {errors.email && (
                    <p
                        className="mt-1 text-[12px]"
                        style={{ color: "var(--coral-500)" }}
                    >
                        {errors.email}
                    </p>
                )}
            </div>

            {/* Company */}
            <div>
                <input
                    type="text"
                    placeholder="Company name"
                    value={formData.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    className="w-full rounded-[var(--radius-lg)] px-4 py-3 text-[14px] outline-none transition-shadow"
                    style={{
                        background: "var(--gray-50)",
                        color: "var(--gray-900)",
                        border: errors.company
                            ? "1.5px solid var(--coral-500)"
                            : "1.5px solid var(--gray-200)",
                    }}
                />
                {errors.company && (
                    <p
                        className="mt-1 text-[12px]"
                        style={{ color: "var(--coral-500)" }}
                    >
                        {errors.company}
                    </p>
                )}
            </div>

            {/* Message */}
            <div>
                <textarea
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={4}
                    className="w-full resize-none rounded-[var(--radius-lg)] px-4 py-3 text-[14px] outline-none transition-shadow"
                    style={{
                        background: "var(--gray-50)",
                        color: "var(--gray-900)",
                        border: errors.message
                            ? "1.5px solid var(--coral-500)"
                            : "1.5px solid var(--gray-200)",
                    }}
                />
                {errors.message && (
                    <p
                        className="mt-1 text-[12px]"
                        style={{ color: "var(--coral-500)" }}
                    >
                        {errors.message}
                    </p>
                )}
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex items-center justify-center gap-2 rounded-[var(--radius-lg)] px-6 py-3.5 text-[15px] font-semibold transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                    background: "var(--gray-900)",
                    color: "var(--white-pure)",
                }}
            >
                {isSubmitting ? (
                    <span className="flex items-center gap-2">
                        <span
                            className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-t-transparent"
                            style={{ borderColor: "var(--white-pure)", borderTopColor: "transparent" }}
                        />
                        Sending…
                    </span>
                ) : (
                    <>
                        Send Message
                        <ArrowRight size={16} />
                    </>
                )}
            </button>
        </form>
    );
}

/* ═══════════════════ MAIN SECTION ═══════════════════ */

export default function FaqContactSection() {
    return (
        <section
            id="contact"
            className="relative py-20 lg:py-28"
            style={{ background: "var(--ivory-pure)" }}
        >
            <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
                    {/* ── Left: Headline + FAQ ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    >
                        <h2
                            className="font-display text-[clamp(28px,4vw,44px)] leading-[1.15] tracking-[-0.015em]"
                            style={{ color: "var(--gray-900)", fontWeight: 600 }}
                        >
                            Got questions?{" "}
                            <br className="hidden sm:block" />
                            We&rsquo;ve got <em>answers</em>
                        </h2>

                        <div className="mt-10 lg:mt-12">
                            <FaqAccordion />
                        </div>
                    </motion.div>

                    {/* ── Right: Form with gradient border ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT_EXPO }}
                        className="flex h-full flex-col lg:sticky lg:top-24"
                    >
                        {/* Gradient border wrapper */}
                        <div
                            className="flex flex-1 flex-col rounded-[var(--radius-xl)] p-[2px]"
                            style={{
                                background:
                                    "linear-gradient(135deg, var(--coral-300), var(--coral-100), var(--blue-100), var(--blue-200))",
                            }}
                        >
                            <div
                                className="flex flex-1 flex-col rounded-[calc(var(--radius-xl)-2px)] p-6 lg:p-8"
                                style={{ background: "var(--white-pure)" }}
                            >
                                <h3
                                    className="mb-6 text-center font-display text-[22px] font-semibold leading-snug lg:text-[24px]"
                                    style={{ color: "var(--gray-900)" }}
                                >
                                    Contact Us
                                </h3>
                                <ContactForm />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
