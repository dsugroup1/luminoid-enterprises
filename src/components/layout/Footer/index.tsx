import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-blue-950 py-12 text-white">
            <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-8 px-6 lg:flex-row lg:justify-between lg:items-center lg:px-8">
                {/* Brand */}
                <div className="flex flex-col gap-2">
                    <Link
                        href="/"
                        className="flex items-baseline gap-1 no-underline"
                        aria-label="Luminoid Enterprises — Home"
                    >
                        <span className="font-display text-2xl font-semibold tracking-tight text-white">
                            Luminoid
                        </span>
                        <span className="font-display text-2xl font-medium italic text-coral-400">
                            Enterprises
                        </span>
                    </Link>
                    <p className="max-w-xs text-sm text-blue-200">
                        Global freight aggregation and logistics solutions for modern supply chains.
                    </p>
                </div>

                {/* Contact Info */}
                <div className="flex flex-col gap-4 text-sm text-blue-100 lg:items-end lg:text-right">
                    <div className="flex flex-col gap-1">
                        <span className="font-semibold text-white">Headquarters</span>
                        <address className="not-italic">
                            2474/8 IInd Floor, Shri Nath Market<br />
                            Teliwara Chowk, Sadar Bazar,<br />
                            Delhi - 110006
                        </address>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="font-semibold text-white">Contact</span>
                        <a href="mailto:info@luminoidenterprises.com" className="hover:text-white transition-colors">
                            info@luminoidenterprises.com
                        </a>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="mx-auto mt-12 max-w-[1280px] border-t border-blue-900 px-6 pt-8 text-xs text-blue-300 lg:px-8">
                <div className="flex flex-col gap-4 md:flex-row md:justify-between">
                    <p>&copy; {new Date().getFullYear()} Luminoid Enterprises. All rights reserved.</p>
                    {/* <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div> */}
                </div>
            </div>
        </footer>
    );
}
