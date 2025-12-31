import { createClient } from 'next-sanity';
import imageUrlBuilder from '@sanity/image-url';

export const projectId = 'mha47hky';
export const dataset = 'production';
export const apiVersion = '2024-01-01';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === 'production',
});

const builder = imageUrlBuilder(client);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  return builder.image(source);
}

// Fetch a page by slug
export async function getPage(slug: string) {
  return client.fetch(
    `*[_type == "page" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      sections[]{
        _type,
        _key,
        ...
      }
    }`,
    { slug }
  );
}

// Fetch home page
export async function getHomePage() {
  return client.fetch(
    `*[_type == "homePage"][0]{
      _id,
      title,
      sections[]{
        _type,
        _key,
        ...
      }
    }`
  );
}

// Fetch global product page template
export async function getGlobalProductTemplate() {
  return client.fetch(
    `*[_type == "productPage"][0]{
      _id,
      title,
      sections[]{
        _type,
        _key,
        ...
      }
    }`
  );
}

// Fetch product page
export async function getProductPage(slug: string) {
  return client.fetch(
    `*[_type == "productPage" && slug.current == $slug][0]{
      _id,
      title,
      sections[]{
        _type,
        _key,
        ...
      }
    }`,
    { slug }
  );
}



// Fetch collection page
export async function getCollectionPage(slug: string) {
  return client.fetch(
    `*[_type == "collectionPage" && slug.current == $slug][0]{
      _id,
      title,
      sections[]{
        _type,
        _key,
        ...
      }
    }`,
    { slug }
  );
}

// Fetch cart page
export async function getCartPage() {
  return client.fetch(
    `*[_type == "cartPage"][0]{
      _id,
      title,
      sections[]{
        _type,
        _key,
        ...
      }
    }`
  );
}

// Fetch site settings (header, footer)
export async function getSiteSettings() {
  return client.fetch(
    `*[_type == "siteSettings"][0]{
      _id,
      logo,
      siteName,
      navigation[]{
        _key,
        title,
        url,
        submenu[]{
          _key,
          title,
          url
        }
      },
      announcementBar,
      footerLinks[]{
        _type,
        _key,
        title,
        links[]{
          _key,
          title,
          url
        }
      },
      socialLinks,
      contactInfo
    }`
  );
}

// Fetch navigation (singleton for dynamic menus)
export async function getNavigation() {
  return client.fetch(
    `*[_type == "navigation"][0]{
      _id,
      headerMenu[]{
        _key,
        label,
        url,
        "href": coalesce(url, reference->slug.current),
        submenu[]{
          _key,
          label,
          url,
          "href": coalesce(url, reference->slug.current)
        }
      },
      footerBlocks[]{
        _key,
        heading,
        links[]{
          _key,
          label,
          url
        }
      },
      footerCopyright,
      footerDescription
    }`
  );
}

// Fetch theme settings (global feature toggles)
export async function getThemeSettings() {
  return client.fetch(
    `*[_type == "themeSettings"][0]{
      _id,
      // Global Features
      showPromoBanner,
      promoBannerText,
      promoBannerLink,
      enableQuickView,
      enableWishlist,
      enableCompare,
      enableRecentlyViewed,
      // Logo
      logo,
      favicon,
      // Policies
      shippingAndReturns,
      returnPolicies,
      // Typography
      bodyTypography,
      headingTypography,
      // Color Schemes
      colorSchemes[]{
        _key,
        name,
        "background": background.hex,
        "background_gradient": background_gradient.hex,
        "primary_color": primary_color.hex,
        "text_color": text_color.hex,
        "heading_color": heading_color.hex,
        "border_color": border_color.hex,
        "btn_primary_color": btn_primary_color.hex,
        "btn_primary_background": btn_primary_background.hex,
        "btn_primary_gradient": btn_primary_gradient.hex,
        "btn_primary_hover_color": btn_primary_hover_color.hex,
        "btn_primary_hover_background": btn_primary_hover_background.hex,
        "btn_primary_hover_background_gradient": btn_primary_hover_background_gradient.hex,
        "btn_outline_color": btn_outline_color.hex,
        "btn_outline_border_color": btn_outline_border_color.hex,
        "button_link_color": button_link_color.hex,
        "button_link_hover_color": button_link_hover_color.hex
      }
    }`
  );
}
// Fetch a single product by slug
export async function getProduct(slug: string) {
  return client.fetch(
    `*[_type == "product" && slug.current == $slug][0]{
      _id,
      _createdAt,
      title,
      slug,
      price,
      compareAtPrice,
      vendor,
      rating,
      reviewCount,
      description,
      shortDescription,
      images,
      options,
      variants[]{
        _key,
        title,
        price,
        sku,
        inventory,
        options,
        image
      },
      specifications,
      badges,
      "collection": *[_type == "collection" && references(^._id)][0]{
        "title": title,
        "slug": slug.current
      },
      relatedProducts[]->{
        _id,
        title,
        slug,
        price,
        compareAtPrice,
        images
      },
      seoTitle,
      seoDescription,
      seoImage
    }`,
    { slug }
  );
}

// Fetch adjacent products (previous and next)
export async function getAdjacentProducts(currentId: string, publishedAt: string) {
  const prev = await client.fetch(
    `*[_type == "product" && _createdAt < $publishedAt] | order(_createdAt desc)[0]{
      _id,
      title,
      slug,
      price,
      compareAtPrice,
      "image": images[0].image
    }`,
    { publishedAt }
  );

  const next = await client.fetch(
    `*[_type == "product" && _createdAt > $publishedAt] | order(_createdAt asc)[0]{
      _id,
      title,
      slug,
      price,
      compareAtPrice,
      "image": images[0].image
    }`,
    { publishedAt }
  );

  return { prev, next };
}

// Fetch a collection by slug with products and display settings
export async function getCollection(slug: string) {
  // First fetch the collection details with display settings
  const collection = await client.fetch(
    `*[_type == "collection" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      description,
      image,
      banner,
      sortOrder,
      // Display Settings (Dashboard Control)
      defaultLayout,
      filterLayout,
      sidebarPosition,
      productsPerRow,
      productsPerPage,
      enableFiltering,
      enabledFilters,
      enableSorting,
      enableGridListToggle,
      paginationType,
      // SEO
      seoTitle,
      seoDescription,
      seoImage
    }`,
    { slug }
  );

  if (!collection) return null;

  // Fetch products (in a real app, filter by collection reference)
  const products = await client.fetch(
    `*[_type == "product"]{
      _id,
      title,
      slug,
      price,
      compareAtPrice,
      images,
      vendor,
      rating,
      badges
    }`
  );

  return { ...collection, products };
}

// Fetch a blog by slug with articles
export async function getBlog(slug: string) {
  const blog = await client.fetch(
    `*[_type == "blog" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      description
    }`,
    { slug }
  );

  if (!blog) return null;

  const articles = await client.fetch(
    `*[_type == "article" && blog._ref == $id] | order(publishedAt desc){
      _id,
      title,
      slug,
      publishedAt,
      image,
      excerpt,
      author,
      tags
    }`,
    { id: blog._id }
  );

  return { ...blog, articles };
}

// Fetch an article by slug
export async function getArticle(slug: string) {
  return client.fetch(
    `*[_type == "article" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      publishedAt,
      image,
      excerpt,
      body,
      author,
      tags,
      blog->{
        title,
        slug
      },
      relatedArticles[]->{
        _id,
        title,
        slug,
        image,
        publishedAt
      },
      seoTitle,
      seoDescription,
      seoImage
    }`,
    { slug }
  );
}
