import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const instrumentSans = Instrument_Sans({
    variable: "--font-instrument-sans",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "LuxeMarket | Premium Ecommerce",
    description: "Discover premium products for your lifestyle.",
};

export default function SiteLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${instrumentSans.variable}`}>
            <body>
                <Header />
                <main style={{ minHeight: '80vh' }}>
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
