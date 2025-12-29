import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MiniCart from "@/components/MiniCart";
import { getSiteSettings } from "@/lib/sanity";
import { VisualEditing } from "next-sanity/visual-editing";
import { draftMode } from "next/headers";

const instrumentSans = Instrument_Sans({
    variable: "--font-instrument-sans",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "LuxeMarket | Premium Ecommerce",
    description: "Discover premium products for your lifestyle.",
};

export default async function SiteLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const settings = await getSiteSettings();

    return (
        <html lang="en" className={`${instrumentSans.variable}`}>
            <head>
                {/* Glozin Theme CSS */}
                <link rel="stylesheet" href="/theme/css/critical.css" />
                <link rel="stylesheet" href="/theme/css/swiper-bundle.min.css" />
                <link rel="stylesheet" href="/theme/css/slideshow.css" />
                <link rel="stylesheet" href="/theme/css/banner.css" />
                <link rel="stylesheet" href="/theme/css/animation.css" />
                <link rel="stylesheet" href="/theme/css/main-product.css" />
                <link rel="stylesheet" href="/theme/css/component-deferred-media.css" />
                <link rel="stylesheet" href="/theme/css/countdown.css" />
                <link rel="stylesheet" href="/theme/css/photoswipe.css" />
                <link rel="stylesheet" href="/theme/css/collection-page.css" />
                <link rel="stylesheet" href="/theme/css/cart-page.css" />
                <link rel="stylesheet" href="/theme/css/minicart.css" />
            </head>
            <body>
                <Header settings={settings} />
                <main style={{ minHeight: '80vh' }}>
                    {children}
                </main>
                <Footer settings={settings} />
                <MiniCart />

                {(await draftMode()).isEnabled && <VisualEditing />}

                {/* Glozin Theme JS */}
                <Script src="/theme/js/swiper-bundle.min.js" strategy="beforeInteractive" />
            </body>
        </html>
    );
}
