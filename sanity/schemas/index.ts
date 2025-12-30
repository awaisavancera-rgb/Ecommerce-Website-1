import { themeSettings } from './themeSettings';
import { siteSettings } from './siteSettings';
import { homePage } from './sections';
import { productPage } from './productPage';
import { collectionPage } from './collectionPage';
import { cartPage } from './cartPage';
import { page } from './page';
import { blog } from './blog';
import { article } from './article';
import { product } from './product';
import { collection } from './collection';
import { navigation } from './navigation';
import {
    heroSection,
    categoryGridSection,
    productGridSection,
    bannerSection,
    newsletterSection,
    testimonialsSection,
} from './sections';
import {
    slideshowSection,
    slideItem,
    productsCarouselSection,
    collectionListSection,
    brandLogoSection,
    iconBoxSection,
    richTextSection,
    faqSection,
    featuredProductSection,
    productsDealSection,
    collectionTabSection,
    productBundleSection,
    lookbookSection,
    mainProductSection,
    mainCollectionSection,
    mainCartSection,
    breadcrumbSection,
    pageHeadingSection,
    blogPostsSection,
    instagramSection,
    relatedProductsSection,
} from './sections/index';

export const schemaTypes = [
    // Documents
    themeSettings,
    siteSettings,
    navigation,
    homePage,
    productPage,
    collectionPage,
    cartPage,
    page,
    blog,
    article,
    product,
    collection,
    // Existing Section Objects
    heroSection,
    categoryGridSection,
    productGridSection,
    bannerSection,
    newsletterSection,
    testimonialsSection,
    // Phase 1 Sections (Glozin Theme)
    slideshowSection,
    slideItem,
    productsCarouselSection,
    collectionListSection,
    brandLogoSection,
    iconBoxSection,
    richTextSection,
    faqSection,
    // Phase 2 Sections (Glozin Theme)
    featuredProductSection,
    productsDealSection,
    collectionTabSection,
    productBundleSection,
    lookbookSection,
    mainProductSection,
    mainCollectionSection,
    mainCartSection,
    breadcrumbSection,
    pageHeadingSection,
    blogPostsSection,
    instagramSection,
    relatedProductsSection,
];
