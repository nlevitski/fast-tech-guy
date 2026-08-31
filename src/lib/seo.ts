import heroImage from "../assets/images/hero-repair.webp";
import masterPortrait from "../assets/images/master-portrait.webp";
import type { BlogPost } from "./blog";
import { getPostPath } from "./blog";
import { services, site } from "./site";

const siteUrl = site.url;
const heroImageUrl = new URL(heroImage.src, siteUrl).toString();
const masterPortraitUrl = new URL(masterPortrait.src, siteUrl).toString();
const logoUrl = `${siteUrl}/android-chrome-512x512.png`;
const businessId = `${siteUrl}/#business`;
const personId = `${siteUrl}/#person-mikhail`;
const websiteId = `${siteUrl}/#website`;
const webpageId = `${siteUrl}/#webpage`;
const serviceCatalogId = `${siteUrl}/#service-catalog`;

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: site.name,
      inLanguage: site.language,
      publisher: { "@id": businessId },
      potentialAction: {
        "@type": "ContactAction",
        target: [`tel:${site.phone}`, site.telegramUrl],
        name: "Связаться с мастером",
      },
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: `${siteUrl}/`,
      name: site.title,
      description: site.description,
      inLanguage: site.language,
      isPartOf: { "@id": websiteId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: heroImageUrl,
        width: 1280,
        height: 960,
      },
      about: { "@id": businessId },
      mainEntity: { "@id": businessId },
      breadcrumb: { "@id": `${siteUrl}/#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Главная",
          item: `${siteUrl}/`,
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "ComputerRepair"],
      "@id": businessId,
      name: site.name,
      legalName: site.name,
      description: site.description,
      url: siteUrl,
      telephone: site.phone,
      image: heroImageUrl,
      logo: logoUrl,
      priceRange: site.priceRange,
      taxID: site.unp,
      founder: { "@id": personId },
      employee: { "@id": personId },
      areaServed: { "@type": "Country", name: site.countryName },
      knowsAbout: site.keywords,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: site.phone,
          contactType: "customer support",
          areaServed: site.countryName,
          availableLanguage: [site.language],
        },
      ],
      sameAs: [site.telegramUrl],
      hasOfferCatalog: { "@id": serviceCatalogId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.ownerName,
      jobTitle: "Компьютерный мастер",
      worksFor: { "@id": businessId },
      image: masterPortraitUrl,
      knowsAbout: site.keywords,
      sameAs: [site.telegramUrl],
    },
    {
      "@type": "OfferCatalog",
      "@id": serviceCatalogId,
      name: "Услуги по ремонту и настройке техники",
      itemListElement: services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          provider: { "@id": businessId },
          areaServed: { "@type": "Country", name: site.countryName },
        },
      })),
    },
  ],
};

export function blogBreadcrumbJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Блог", item: `${siteUrl}/blog/` },
    ],
  };
}

export function articleJsonLd(post: BlogPost) {
  const articleUrl = new URL(getPostPath(post), siteUrl).toString();
  const image = post.data.cover ? new URL(post.data.cover, siteUrl).toString() : heroImageUrl;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        headline: post.data.title,
        description: post.data.description,
        datePublished: post.data.pubDate.toISOString(),
        dateModified: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
        inLanguage: site.language,
        mainEntityOfPage: articleUrl,
        image,
        author: { "@type": "Person", "@id": personId, name: post.data.author },
        publisher: { "@type": "Organization", "@id": businessId, name: site.name, logo: { "@type": "ImageObject", url: logoUrl } },
        keywords: post.data.tags,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${articleUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Блог", item: `${siteUrl}/blog/` },
          { "@type": "ListItem", position: 3, name: post.data.title, item: articleUrl },
        ],
      },
    ],
  };
}
