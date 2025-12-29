import { createClient } from 'next-sanity';
import imageUrlBuilder from '@sanity/image-url';
import { SanityImageSource } from '@sanity/image-url/lib/types/types';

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

export function urlFor(source: SanityImageSource) {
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
