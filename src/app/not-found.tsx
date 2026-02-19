import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";

export default function NotFound() {
    return (
        <div
            className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
            style={{ background: "var(--ivory-pure)" }}
        >
            <div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-full"
                style={{ background: "var(--coral-50)" }}
            >
                <AlertCircle size={32} style={{ color: "var(--coral-500)" }} />
            </div>

            <h1
                className="mb-4 font-display text-4xl font-semibold tracking-tight lg:text-5xl"
                style={{ color: "var(--gray-900)" }}
            >
                Page Not Found
            </h1>

            <p
                className="mb-10 max-w-md text-base leading-relaxed text-gray-600 lg:text-lg"
                style={{ color: "var(--gray-600)" }}
            >
                Sorry, we couldn&apos;t find the page you&apos;re looking for. It might
                have been moved or deleted.
            </p>

            <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-[var(--radius-lg)] px-6 py-3 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5"
                style={{
                    background: "var(--blue-500)",
                    boxShadow: "var(--shadow-sm)",
                }}
            >
                <ArrowLeft size={16} strokeWidth={2.5} />
                Return Home
            </Link>
        </div>
    );
}
