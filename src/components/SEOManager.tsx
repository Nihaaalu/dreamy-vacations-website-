import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  BLOG_POSTS,
  CANONICAL_BLOG_POSTS,
  MIGRATED_TRAVEL_GUIDES,
  resolveCanonicalBlogSlug,
} from '../blogData';
import { GUIDES_DATA } from '../guidesData';
import { decodeTrip } from '../lib/tripHelper';
import { ROOMS } from '../data';

const PRIMARY_ORIGIN = 'https://www.dreamyvacations.in';
const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/4BtwEt1ggcWm6x5v9';

export function getProductionOrigin(): string {
  return PRIMARY_ORIGIN;
}

function toAbsoluteEncodedImageUrl(origin: string, imgPath: string): string {
  const fullUrl = imgPath.startsWith('http') ? imgPath : `${origin}${imgPath}`;
  return encodeURI(fullUrl);
}

function updateOrCreateMeta(attribute: 'name' | 'property', attrValue: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(attribute: 'name' | 'property', attrValue: string) {
  const element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
  if (element) {
    element.remove();
  }
}

function updateOrCreateCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export default function SEOManager() {
  const location = useLocation();

  useEffect(() => {
    const origin = getProductionOrigin();
    const path = location.pathname;
    const cleanPath = path === '/' ? '' : path.replace(/\/$/, '');
    let canonical = `${origin}${cleanPath || '/'}`;

    // Defaults
    let title = 'Dreamy Vacations | Family & Group Resort in Kushalnagar, Coorg';
    let description =
      'Dreamy Vacations is a quiet family and group accommodation property in Chikkathur Village near Kushalnagar, Coorg with swimming pool, rain dance, indoor games, and spacious rooms.';
    let ogImage = `${origin}/images/rooms/df1/df1.jpeg`;
    let ogImageAlt = 'Dreamy Vacations Accommodation in Kushalnagar, Coorg';
    let ogType = 'website';
    let articleMeta: {
      publishedTime: string;
      modifiedTime: string;
      section: string;
      imageWidth?: string;
      imageHeight?: string;
    } | null = null;
    let isFlagshipPlacesPage = false;
    let schemas: Record<string, unknown>[] = [];

    const organizationSchema = {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'Dreamy Vacations',
      url: `${origin}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${origin}/images/logo/logo.png`,
      },
      telephone: '+91 99029 60484',
    };

    const websiteSchema = {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: `${origin}/`,
      name: 'Dreamy Vacations',
      publisher: { '@id': `${origin}/#organization` },
      inLanguage: 'en-IN',
    };

    const lodgingBusinessSchema = {
      '@type': 'LodgingBusiness',
      '@id': `${origin}/#lodging`,
      name: 'Dreamy Vacations',
      url: `${origin}/`,
      logo: `${origin}/images/logo/logo.png`,
      image: [
        `${origin}/images/rooms/df1/df1.jpeg`,
        `${origin}/images/resort/dreamy-vacations-cottage-porch.webp`,
        `${origin}/images/resort/dreamy-vacations-swimming-pool.webp`,
      ],
      description:
        'Family and group accommodation property in Chikkathur Village near Kushalnagar, Coorg with couples rooms, multi-bed family rooms, group stays, outdoor swimming pool, rain dance, indoor games, Wi-Fi, and on-site parking.',
      telephone: '+91 99029 60484',
      hasMap: GOOGLE_MAPS_URL,
      checkinTime: '12:00',
      checkoutTime: '11:00',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '#51/5, Behind Chikkathur Govt School, Chikkathur Village',
        addressLocality: 'Kushalnagar, Kudumangalore',
        addressRegion: 'Karnataka',
        postalCode: '571232',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 12.48626,
        longitude: 75.940539,
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Outdoor Swimming Pool', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Rain Dance Area', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Indoor Games', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Campfire Area (Subject to Weather & Availability)', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Free On-site Parking', value: true },
      ],
    };

    // Route-specific configurations
    if (path === '/') {
      title = 'Dreamy Vacations | Family & Group Resort in Kushalnagar, Coorg';
      description =
        'Stay at Dreamy Vacations in Chikkathur Village near Kushalnagar, Coorg. Explore rooms for couples, families, and groups with swimming pool, rain dance, and access to Bylakuppe, Dubare, and Madikeri.';
      ogImage = `${origin}/images/rooms/df1/df1.jpeg`;
      schemas = [organizationSchema, websiteSchema, lodgingBusinessSchema];
    } else if (path === '/rooms') {
      title = 'Coorg Resort & Accommodation Near Kushalnagar | Dreamy Vacations';
      description =
        'Explore couples rooms, spacious family suites, and group accommodations at Dreamy Vacations near Kushalnagar, Coorg—with swimming pool, rain dance, indoor games, and easy access to Bylakuppe and Madikeri.';
      ogImage = `${origin}/images/rooms/df1/df1.jpeg`;

      const roomsBreadcrumb = {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Rooms', item: `${origin}/rooms` },
        ],
      };

      schemas = [lodgingBusinessSchema, roomsBreadcrumb];
    } else if (path === '/rooms/couples' || path === '/rooms/families' || path === '/rooms/group-booking') {
      const categoryMetaMap: Record<string, { title: string; desc: string; name: string; img: string }> = {
        '/rooms/couples': {
          title: 'Rooms for Couples in Coorg | Dreamy Vacations, Kushalnagar',
          desc: 'Peaceful double-bed cottages for couples near Kushalnagar, Coorg with private ensuite bathrooms, swimming pool access, and calm Chikkathur village surroundings.',
          name: 'Rooms for Couples',
          img: `${origin}/images/rooms/df1/df1.jpeg`,
        },
        '/rooms/families': {
          title: 'Family Rooms in Coorg | Dreamy Vacations, Kushalnagar',
          desc: 'Explore family accommodation at Dreamy Vacations near Kushalnagar, Coorg, with spacious room options, pool access and family-friendly facilities.',
          name: 'Family Rooms in Coorg',
          img: `${origin}/images/resort/dreamy-vacations-cottage-porch.webp`,
        },
        '/rooms/group-booking': {
          title: 'Group Accommodation & Cottage Stays in Coorg | Dreamy Vacations',
          desc: 'Group accommodations near Kushalnagar, Coorg for friends, reunions, and corporate teams with multi-bed rooms, adjoining cottages, custom dining, campfire, and coach parking.',
          name: 'Group Booking',
          img: `${origin}/images/resort/dreamy-vacations-evening-dining.webp`,
        },
      };
      const catMeta = categoryMetaMap[path];
      title = catMeta.title;
      description = catMeta.desc;
      ogImage = catMeta.img;

      const catBreadcrumbs = {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Rooms', item: `${origin}/rooms` },
          { '@type': 'ListItem', position: 3, name: catMeta.name, item: canonical },
        ],
      };

      schemas = [lodgingBusinessSchema, catBreadcrumbs];
    } else if (path.startsWith('/rooms/')) {
      const roomId = path.split('/rooms/')[1]?.toLowerCase();
      const matchedRoom = ROOMS.find((r) => {
        const nId = r.id.toLowerCase();
        return nId === roomId || nId.replace('-room', '') === roomId || roomId.replace('-room', '') === nId;
      });

      if (matchedRoom) {
        title = `${matchedRoom.name} | Dreamy Vacations Kushalnagar, Coorg`;
        description = `${matchedRoom.description} Capacity: ${matchedRoom.occupancy}. Enquire via WhatsApp for availability at Dreamy Vacations in Kushalnagar, Coorg.`;
        ogImage = matchedRoom.images[0]
          ? toAbsoluteEncodedImageUrl(origin, matchedRoom.images[0])
          : `${origin}/images/rooms/df1/df1.jpeg`;

        const roomSchema = {
          '@type': 'HotelRoom',
          name: matchedRoom.name,
          description: matchedRoom.longDescription,
          image: ogImage,
          occupancy: {
            '@type': 'QuantitativeValue',
            value: matchedRoom.occupancy,
          },
          floorSize: {
            '@type': 'QuantitativeValue',
            value: matchedRoom.size,
          },
          containedInPlace: {
            '@id': `${origin}/#lodging`,
          },
        };

        const breadcrumbs = {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Rooms', item: `${origin}/rooms` },
            { '@type': 'ListItem', position: 3, name: matchedRoom.name, item: canonical },
          ],
        };

        schemas = [roomSchema, breadcrumbs];
      }
    } else if (path === '/group-booking') {
      title = 'Group Booking & Corporate Retreats in Coorg | Dreamy Vacations';
      description =
        'Enquire for group stays, family reunions, and corporate retreats at Dreamy Vacations near Kushalnagar, Coorg—with multi-bed rooms, custom dining, campfire, and coach parking.';
      ogImage = `${origin}/images/resort/dreamy-vacations-evening-dining.webp`;
      schemas = [
        lodgingBusinessSchema,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Group Booking', item: `${origin}/group-booking` },
          ],
        },
      ];
    } else if (path === '/gallery') {
      title = 'Photo Gallery | Dreamy Vacations Kushalnagar, Coorg';
      description =
        'Browse real photographs of Dreamy Vacations in Chikkathur Village near Kushalnagar, Coorg—including guest rooms, cottages, outdoor swimming pool, indoor games, and evening courtyard views.';
      ogImage = `${origin}/images/gallery/unnamed.webp`;
      schemas = [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Gallery', item: `${origin}/gallery` },
          ],
        },
      ];
    } else if (path === '/about') {
      title = 'About Dreamy Vacations | Kushalnagar, Coorg Stay';
      description =
        'Learn about Dreamy Vacations in Chikkathur Village near Kushalnagar, Coorg—our family-friendly accommodation, on-site facilities, and location near Bylakuppe and Madikeri.';
      ogImage = `${origin}/images/resort/dreamy-vacations-cottage-porch.webp`;
      schemas = [
        organizationSchema,
        lodgingBusinessSchema,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${origin}/about` },
          ],
        },
      ];
    } else if (path === '/contact') {
      title = 'Contact & Directions | Dreamy Vacations Kushalnagar, Coorg';
      description =
        'Contact Dreamy Vacations in Chikkathur Village, Kushalnagar, Coorg. Phone and WhatsApp (+91 99029 60484), full address, GPS coordinates, and Google Maps directions.';
      ogImage = `${origin}/images/logo/logo.png`;
      schemas = [
        lodgingBusinessSchema,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: `${origin}/contact` },
          ],
        },
      ];
    } else if (path === '/booking') {
      title = 'Room Availability & Stay Enquiry | Dreamy Vacations Coorg';
      description =
        'Send a direct room availability enquiry for Dreamy Vacations in Kushalnagar, Coorg via WhatsApp or phone (+91 99029 60484) for couples, families, and groups.';
      ogImage = `${origin}/images/rooms/df1/df1.jpeg`;
      schemas = [
        lodgingBusinessSchema,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Stay Enquiry', item: `${origin}/booking` },
          ],
        },
      ];
    } else if (path.startsWith('/travel-guide/')) {
      const guideSlug = path.split('/travel-guide/')[1]?.replace(/\/$/, '') || '';
      const migratedPost =
        guideSlug && MIGRATED_TRAVEL_GUIDES[guideSlug]
          ? MIGRATED_TRAVEL_GUIDES[guideSlug]
          : null;

      if (migratedPost) {
        canonical = `${origin}${migratedPost.canonicalPath || `/travel-guide/${guideSlug}`}`;
        title = migratedPost.seoTitle;
        description = migratedPost.metaDesc;
        ogImage = toAbsoluteEncodedImageUrl(origin, migratedPost.heroImg);
        ogImageAlt = migratedPost.heroAlt || migratedPost.title;
        ogType = 'article';
        articleMeta = {
          publishedTime: `${migratedPost.publishedDate}T08:00:00+05:30`,
          modifiedTime: `${migratedPost.updatedDate}T09:00:00+05:30`,
          section: migratedPost.category,
        };

        const articleSchema = {
          '@type': migratedPost.structuredType === 'Article' ? 'Article' : 'BlogPosting',
          '@id': `${canonical}#article`,
          headline: migratedPost.title,
          description: migratedPost.metaDesc,
          image: [ogImage],
          datePublished: `${migratedPost.publishedDate}T08:00:00+05:30`,
          dateModified: `${migratedPost.updatedDate}T09:00:00+05:30`,
          inLanguage: 'en-IN',
          articleSection: migratedPost.category,
          keywords: [migratedPost.primaryKeyword, ...migratedPost.secondaryKeywords].join(', '),
          author: {
            '@type': 'Organization',
            '@id': `${origin}/#organization`,
            name: 'Dreamy Vacations Local Hospitality Team',
            url: `${origin}/`,
          },
          publisher: {
            '@id': `${origin}/#organization`,
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonical,
          },
        };

        const breadcrumbs = {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog & Travel Guides', item: `${origin}/blog` },
            { '@type': 'ListItem', position: 3, name: migratedPost.title, item: canonical },
          ],
        };

        const migratedSchemas: Record<string, unknown>[] = [
          organizationSchema,
          websiteSchema,
          articleSchema,
          breadcrumbs,
        ];

        if (migratedPost.isAccommodationGuide) {
          migratedSchemas.push(lodgingBusinessSchema);
        }

        if (migratedPost.attractionSchema) {
          migratedSchemas.push({
            '@type': 'TouristAttraction',
            '@id': `${canonical}#attraction`,
            name: migratedPost.attractionSchema.name,
            description: migratedPost.attractionSchema.description,
            image: ogImage,
            url: canonical,
            address: {
              '@type': 'PostalAddress',
              addressLocality: migratedPost.attractionSchema.addressLocality,
              addressRegion: 'Karnataka',
              addressCountry: 'IN',
            },
            ...(migratedPost.attractionSchema.openingHours
              ? { openingHours: migratedPost.attractionSchema.openingHours }
              : {}),
            ...(typeof migratedPost.attractionSchema.isAccessibleForFree === 'boolean'
              ? { isAccessibleForFree: migratedPost.attractionSchema.isAccessibleForFree }
              : {}),
          });
        }

        if (migratedPost.faqs && migratedPost.faqs.length > 0) {
          migratedSchemas.push({
            '@type': 'FAQPage',
            '@id': `${canonical}#faq`,
            mainEntity: migratedPost.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
              },
            })),
          });
        }

        schemas = migratedSchemas;
      } else {
        const matchedGuide = guideSlug && GUIDES_DATA[guideSlug] ? GUIDES_DATA[guideSlug] : null;
        title = matchedGuide
          ? `${matchedGuide.title} | Dreamy Vacations Coorg`
          : 'Coorg Attractions & Travel Guide | Dreamy Vacations, Kushalnagar';
        description = matchedGuide
          ? matchedGuide.subtitle
          : 'Explore Kushalnagar and Coorg attractions with practical distances, best visiting hours, and travel tips for Golden Temple, Dubare Elephant Camp, Nisargadhama, Harangi Dam, and Madikeri.';
        ogImage = `${origin}/images/places/gold.jpeg`;
        schemas = [
          {
            '@type': 'BreadcrumbList',
            itemListElement: matchedGuide
              ? [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                  { '@type': 'ListItem', position: 2, name: 'Blog & Travel Guides', item: `${origin}/blog` },
                  { '@type': 'ListItem', position: 3, name: matchedGuide.title, item: canonical },
                ]
              : [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                  { '@type': 'ListItem', position: 2, name: 'Blog & Travel Guides', item: `${origin}/blog` },
                ],
          },
        ];
      }
    } else if (path === '/trip-planner') {
      title = 'Coorg Trip Planner & Custom Itinerary Builder | Dreamy Vacations';
      description =
        'Build a customized Coorg travel itinerary based on your dates and group size, covering Kushalnagar, Bylakuppe, Dubare, and Madikeri with printable PDF export.';
      ogImage = `${origin}/images/places/dubare.jpeg`;
      schemas = [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Trip Planner', item: `${origin}/trip-planner` },
          ],
        },
      ];
    } else if (path === '/blog') {
      canonical = `${origin}/blog`;
      title = 'Coorg Travel Guides, Itineraries & Local Research | Dreamy Vacations';
      description =
        'In-depth Coorg travel guides from Kushalnagar: best places to visit in Coorg, 2-day and 3-day trip plans, best time to visit by month, where to stay, and Bylakuppe Tibetan culture.';
      ogImage = `${origin}/images/places/gold.jpeg`;
      ogImageAlt = 'Namdroling Monastery Golden Temple in Bylakuppe near Kushalnagar, Coorg';

      const blogListSchema = {
        '@type': 'Blog',
        name: 'Dreamy Vacations Coorg & Kushalnagar Travel Publication',
        url: `${origin}/blog`,
        description,
        publisher: {
          '@id': `${origin}/#organization`,
        },
      };

      const blogBreadcrumb = {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog & Travel Guides', item: `${origin}/blog` },
        ],
      };

      schemas = [organizationSchema, websiteSchema, blogListSchema, blogBreadcrumb];
    } else if (path.startsWith('/blog/')) {
      const slug = path.split('/blog/')[1]?.replace(/\/$/, '');
      const resolvedSlug = resolveCanonicalBlogSlug(slug);
      const post = (slug && BLOG_POSTS[slug]) || CANONICAL_BLOG_POSTS[resolvedSlug];

      if (post) {
        const canonicalSlug = post.canonicalSlug || resolvedSlug;
        isFlagshipPlacesPage = canonicalSlug === 'places-to-visit-in-coorg';
        canonical = `${origin}/blog/${canonicalSlug}`;
        title = post.seoTitle;
        description = post.metaDesc;
        ogImage = toAbsoluteEncodedImageUrl(origin, post.heroImg);
        ogImageAlt = post.heroAlt || post.title;
        ogType = 'article';

        articleMeta = {
          publishedTime: `${post.publishedDate}T08:00:00+05:30`,
          modifiedTime: `${post.updatedDate}T09:00:00+05:30`,
          section: post.category,
          ...(isFlagshipPlacesPage
            ? {
                imageWidth: '1440',
                imageHeight: '960',
              }
            : {}),
        };

        const articleSchema = isFlagshipPlacesPage
          ? {
              '@type': 'BlogPosting',
              '@id': `${canonical}#article`,
              headline: post.title,
              alternativeHeadline: post.heroSubtitle,
              description: post.metaDesc,
              image: {
                '@type': 'ImageObject',
                url: ogImage,
                width: 1440,
                height: 960,
                caption: post.heroAlt || post.title,
              },
              datePublished: `${post.publishedDate}T08:00:00+05:30`,
              dateModified: `${post.updatedDate}T09:00:00+05:30`,
              inLanguage: 'en-IN',
              isAccessibleForFree: true,
              articleSection: post.category,
              keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
              about: {
                '@type': 'Place',
                name: 'Coorg (Kodagu), Karnataka, India',
              },
              author: {
                '@type': 'Organization',
                '@id': `${origin}/#organization`,
                name: 'Dreamy Vacations Local Hospitality Team',
                url: `${origin}/`,
              },
              publisher: {
                '@id': `${origin}/#organization`,
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': canonical,
              },
            }
          : {
              '@type': post.structuredType === 'Article' ? 'Article' : 'BlogPosting',
              '@id': `${canonical}#article`,
              headline: post.title,
              description: post.metaDesc,
              image: [ogImage],
              datePublished: `${post.publishedDate}T08:00:00+05:30`,
              dateModified: `${post.updatedDate}T09:00:00+05:30`,
              inLanguage: 'en-IN',
              articleSection: post.category,
              keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
              author: {
                '@type': 'Organization',
                '@id': `${origin}/#organization`,
                name: 'Dreamy Vacations Local Hospitality Team',
                url: `${origin}/`,
              },
              publisher: {
                '@id': `${origin}/#organization`,
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': canonical,
              },
            };

        const breadcrumbs = {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog & Travel Guides', item: `${origin}/blog` },
            { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
          ],
        };

        const postSchemas: Record<string, unknown>[] = [
          organizationSchema,
          websiteSchema,
          articleSchema,
          breadcrumbs,
        ];

        if (post.isAccommodationGuide) {
          postSchemas.push(lodgingBusinessSchema);
        }

        if (post.attractionSchema) {
          postSchemas.push({
            '@type': 'TouristAttraction',
            '@id': `${canonical}#attraction`,
            name: post.attractionSchema.name,
            description: post.attractionSchema.description,
            image: ogImage,
            url: canonical,
            address: {
              '@type': 'PostalAddress',
              addressLocality: post.attractionSchema.addressLocality,
              addressRegion: 'Karnataka',
              addressCountry: 'IN',
            },
            ...(post.attractionSchema.openingHours
              ? { openingHours: post.attractionSchema.openingHours }
              : {}),
            ...(typeof post.attractionSchema.isAccessibleForFree === 'boolean'
              ? { isAccessibleForFree: post.attractionSchema.isAccessibleForFree }
              : {}),
          });
        }

        // ItemList structured data for the 10 destinations on the flagship Coorg guide
        if (isFlagshipPlacesPage) {
          const orderedAttractions = post.sections.flatMap((sec) => sec.attractions || []);
          if (orderedAttractions.length > 0) {
            postSchemas.push({
              '@type': 'ItemList',
              '@id': `${canonical}#destinations-list`,
              name: '10 Best Places to Visit in Coorg',
              description:
                'Geographical guide to the 10 top tourist attractions across Eastern Coorg (Kushalnagar), Madikeri, and Western Coorg.',
              itemListOrder: 'https://schema.org/ItemListOrderAscending',
              numberOfItems: orderedAttractions.length,
              itemListElement: orderedAttractions.map((attr, idx) => {
                const attrImage = attr.image?.src
                  ? toAbsoluteEncodedImageUrl(origin, attr.image.src)
                  : undefined;
                return {
                  '@type': 'ListItem',
                  position: attr.number ?? idx + 1,
                  item: {
                    '@type': 'TouristAttraction',
                    name: attr.name,
                    description: attr.tagline,
                    url: `${canonical}#${attr.id}`,
                    ...(attrImage ? { image: attrImage } : {}),
                  },
                };
              }),
            });
          }
        }

        // Valid FAQPage schema strictly matching the visible FAQ section on non-flagship pages
        if (!isFlagshipPlacesPage && post.faqs && post.faqs.length > 0) {
          postSchemas.push({
            '@type': 'FAQPage',
            '@id': `${canonical}#faq`,
            mainEntity: post.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
              },
            })),
          });
        }

        schemas = postSchemas;
      }
    } else if (path.startsWith('/trip/')) {
      const code = path.split('/trip/')[1];
      const params = decodeTrip(code);
      if (params) {
        title = `Coorg Trip Itinerary (#${code}) | Dreamy Vacations Planner`;
        description = `Custom Coorg travel itinerary for ${params.adults} Adults and ${params.children} Children, from ${params.arrivalDate} to ${params.departureDate}. Base stay: Dreamy Vacations Kushalnagar.`;
      }
    }

    // Apply Document Title
    document.title = title;

    // Apply Meta Tags
    updateOrCreateMeta('name', 'description', description);
    updateOrCreateMeta(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    updateOrCreateCanonical(canonical);

    // Apply OpenGraph Tags
    updateOrCreateMeta('property', 'og:title', title);
    updateOrCreateMeta('property', 'og:description', description);
    updateOrCreateMeta('property', 'og:type', ogType);
    updateOrCreateMeta('property', 'og:url', canonical);
    updateOrCreateMeta('property', 'og:image', ogImage);
    updateOrCreateMeta('property', 'og:image:alt', ogImageAlt);
    updateOrCreateMeta('property', 'og:site_name', 'Dreamy Vacations');
    updateOrCreateMeta('property', 'og:locale', 'en_IN');

    if (articleMeta) {
      updateOrCreateMeta('property', 'article:published_time', articleMeta.publishedTime);
      updateOrCreateMeta('property', 'article:modified_time', articleMeta.modifiedTime);
      updateOrCreateMeta('property', 'article:section', articleMeta.section);
      if (articleMeta.imageWidth && articleMeta.imageHeight) {
        updateOrCreateMeta('property', 'og:image:width', articleMeta.imageWidth);
        updateOrCreateMeta('property', 'og:image:height', articleMeta.imageHeight);
      } else {
        removeMeta('property', 'og:image:width');
        removeMeta('property', 'og:image:height');
      }
    } else {
      removeMeta('property', 'article:published_time');
      removeMeta('property', 'article:modified_time');
      removeMeta('property', 'article:section');
      removeMeta('property', 'og:image:width');
      removeMeta('property', 'og:image:height');
    }

    // Apply Twitter Tags
    updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('name', 'twitter:title', title);
    updateOrCreateMeta('name', 'twitter:description', description);
    updateOrCreateMeta('name', 'twitter:image', ogImage);
    updateOrCreateMeta('name', 'twitter:image:alt', ogImageAlt);

    // Apply Structured Data (JSON-LD)
    const existingScript = document.getElementById('dynamic-seo-jsonld');
    if (existingScript) {
      existingScript.remove();
    }
    if (isFlagshipPlacesPage) {
      document
        .querySelectorAll('script[type="application/ld+json"]:not(#dynamic-seo-jsonld)')
        .forEach((node) => node.remove());
    }

    if (schemas.length > 0) {
      const script = document.createElement('script');
      script.id = 'dynamic-seo-jsonld';
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': schemas,
      });
      document.head.appendChild(script);
    }
  }, [location]);

  return null;
}
