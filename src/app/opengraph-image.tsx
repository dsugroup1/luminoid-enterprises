import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Luminoid Enterprises — Freight Aggregation & Logistics Solutions";
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: "100%",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#0D1B2A", // blue-950
                    backgroundImage:
                        "radial-gradient(circle at 10% 10%, #1B2E45 0%, #0D1B2A 60%)",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "20px",
                    }}
                >
                    {/* Logo Icon Placeholder */}
                    <svg
                        width="64"
                        height="64"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#4A84BC" // blue-500
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M2 12h20" />
                        <path d="M2 12l5-5" />
                        <path d="M2 12l5 5" />
                    </svg>
                </div>
                <div
                    style={{
                        display: "flex",
                        fontSize: 60,
                        fontStyle: "normal",
                        color: "white",
                        marginTop: 30,
                        lineHeight: 1.2,
                        whiteSpace: "pre-wrap",
                        textAlign: "center",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                    }}
                >
                    Luminoid
                </div>
                <div
                    style={{
                        display: "flex",
                        fontSize: 60,
                        fontStyle: "italic",
                        color: "#E8604A", // coral-500
                        marginBottom: 40,
                        lineHeight: 1.2,
                        whiteSpace: "pre-wrap",
                        textAlign: "center",
                        fontWeight: 500,
                    }}
                >
                    Enterprises
                </div>
                <div
                    style={{
                        display: "flex",
                        fontSize: 28,
                        color: "#95BCD9", // blue-300
                        marginTop: 20,
                        textAlign: "center",
                        fontWeight: 500,
                    }}
                >
                    Move Cargo. Trust the Network.
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
