import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MiniCart from "@/components/MiniCart";
import { getSiteSettings, getNavigation, getThemeSettings } from "@/lib/sanity";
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
    // Fetch all global data in parallel
    const [settings, navigation, themeSettings] = await Promise.all([
        getSiteSettings(),
        getNavigation(),
        getThemeSettings(),
    ]);

    // Merge navigation data into settings for Header/Footer
    const headerFooterData = {
        ...settings,
        navigation: navigation?.headerMenus || settings?.navigation,
        footerBlocks: navigation?.footerBlocks,
        footerCopyright: navigation?.footerCopyright,
        footerDescription: navigation?.footerDescription,
        // Theme feature toggles
        showPromoBanner: themeSettings?.showPromoBanner ?? false,
        promoBannerText: themeSettings?.promoBannerText,
        promoBannerLink: themeSettings?.promoBannerLink,
        enableWishlist: themeSettings?.enableWishlist ?? true,
        enableCompare: themeSettings?.enableCompare ?? false,
    };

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
                <link rel="stylesheet" href="/theme/css/collapsible.css" />
                <style dangerouslySetInnerHTML={{
                    __html: `
                        :root {
                            --body-font-size: ${themeSettings?.bodyTypography?.fontSize || 14}px;
                            --body-weight: ${themeSettings?.bodyTypography?.fontWeight || 400};
                            --heading-weight: ${themeSettings?.headingTypography?.fontWeight || 400};
                            --heading-font-scale: ${(themeSettings?.headingTypography?.fontSizeScale || 100) / 100};
                            --heading-text-transform: ${themeSettings?.headingTypography?.textTransform || 'none'};
                            --subheading-weight: ${themeSettings?.headingTypography?.subheadingWeight || 600};
                            --heading-letter-spacing: ${themeSettings?.headingTypography?.letterSpacing === 'negative' ? '-0.034em' :
                            themeSettings?.headingTypography?.letterSpacing === 'positive' ? '0.05em' : '0'
                        };
                        }
                    `
                }} />
            </head>
            <body>
                {/* Promo Banner */}
                {headerFooterData.showPromoBanner && headerFooterData.promoBannerText && (
                    <div className="announcement-bar bg-heading-color color-white text-center py-10 fs-small-1">
                        {headerFooterData.promoBannerLink ? (
                            <a href={headerFooterData.promoBannerLink} className="no-underline color-white">
                                {headerFooterData.promoBannerText}
                            </a>
                        ) : (
                            <span>{headerFooterData.promoBannerText}</span>
                        )}
                    </div>
                )}
                <Header settings={headerFooterData} />
                <main style={{ minHeight: '80vh' }}>
                    {children}
                </main>
                <Footer settings={headerFooterData} />
                <MiniCart />

                {(await draftMode()).isEnabled && <VisualEditing />}

                {/* Glozin Theme JS */}
                <Script src="/theme/js/swiper-bundle.min.js" strategy="beforeInteractive" />
            </body>
        </html>
    );
}
