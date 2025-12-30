import { getProduct, getThemeSettings, getAdjacentProducts, getGlobalProductTemplate } from '@/lib/sanity';
import SectionRenderer from '@/components/SectionRenderer';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';
import ProductCollapsibles from '@/components/ProductCollapsibles';
import ProductBreadcrumb from '@/components/ProductBreadcrumb';

// Product Page with Glozin Theme Classes
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProduct(slug);
    const themeSettings = await getThemeSettings();
    const adjacentProducts = product ? await getAdjacentProducts(product._id, product._createdAt) : null;

    if (!product) {
        notFound();
    }

    // Theme feature toggles
    const enableWishlist = themeSettings?.enableWishlist ?? true;
    const enableQuickView = themeSettings?.enableQuickView ?? true;

    // Fetch global product page template (Phase 5: Global Template)
    const productPageTemplate = await getGlobalProductTemplate();

    // Use template sections if available, otherwise fallback to fixed layout
    const hasTemplate = productPageTemplate && productPageTemplate.sections && productPageTemplate.sections.length > 0;

    if (hasTemplate) {
        return (
            <div className="product-page-wrapper">
                <SectionRenderer
                    sections={productPageTemplate.sections}
                    product={product}
                    nextProduct={adjacentProducts?.next}
                    prevProduct={adjacentProducts?.prev}
                    relatedProducts={product.relatedProducts}
                    themeSettings={themeSettings}
                />
            </div>
        );
    }

    // Fallback to default blocks if template is missing
    const defaultBlocks = [
        { _type: 'badgesBlock', showSaleBadge: true },
        { _type: 'titleBlock', showVendor: true },
        { _type: 'ratingBlock', showRating: true },
        { _type: 'priceBlock', showComparePrice: true },
        { _type: 'shortDescriptionBlock', showShortDesc: true },
        { _type: 'deliveryInfoBlock', showDeliveryInfo: true },
        { _type: 'liveViewBlock', showLiveView: true },
        { _type: 'countdown_timer', timerStyle: 'default' },
        { _type: 'variantPickerBlock', pickerType: 'swatches', showSizeGuide: true },
        { _type: 'addonsBlock', showCompareColor: true, showAskQuestion: true, showShare: true },
        { _type: 'stockCountdownBlock', showStockCountdown: true },
        { _type: 'buyButtonsBlock', showDynamicCheckout: true, showWishlist: true, showCompare: true },
        { _type: 'metaBlock', showSku: true, showCollections: true },
        { _type: 'trustBadgeBlock', showTrustBadge: true },
        { _type: 'descriptionBlock', collapsible: true }
    ];

    return (
        <div className="product-page-wrapper">
            <div className="container py-20">
                <ProductBreadcrumb
                    product={product}
                    nextProduct={adjacentProducts?.next}
                    prevProduct={adjacentProducts?.prev}
                />
            </div>
            <SectionRenderer
                sections={[
                    {
                        _type: 'mainProductSection',
                        _key: 'default-main-product',
                        blocks: defaultBlocks,
                        layout: { desktopLayout: 'thumbnail_left', enableSticky: true }
                    },
                    {
                        _type: 'relatedProductsSection',
                        _key: 'default-related-products',
                        heading: 'People Also Bought',
                        productsPerRow: 4
                    }
                ]}
                product={product}
                nextProduct={adjacentProducts?.next}
                prevProduct={adjacentProducts?.prev}
                relatedProducts={product.relatedProducts}
                themeSettings={themeSettings}
            />
        </div>
    );
}
