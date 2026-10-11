export const SITE_NAME = "Goldilocks List";
export const SITE_ORIGIN = "https://goldilockslist.com";
export const ORGANIZATION_DESCRIPTION =
  "Hotel room research for families of five or more and trip planning with Fora travel advisor Justine Cook for couples and families of every size.";

export function siteUrl(pathname = "/") {
  return new URL(pathname, SITE_ORIGIN).toString();
}

export type SocialImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
  type: "image/jpeg";
};

export const HOME_SOCIAL_IMAGE_URL = siteUrl("/social/goldilocks-list-home-v1.jpg");
export const ABOUT_SOCIAL_IMAGE_URL = siteUrl("/social/goldilocks-list-about-v1.jpg");

export const HOME_SOCIAL_IMAGE: SocialImage = {
  url: HOME_SOCIAL_IMAGE_URL,
  alt: "Goldilocks wordmark above a pink luggage cart carrying two travelers and suitcases.",
  width: 1200,
  height: 630,
  type: "image/jpeg",
};

export const ABOUT_SOCIAL_IMAGE: SocialImage = {
  url: ABOUT_SOCIAL_IMAGE_URL,
  alt: "Justine Cook with her family of five beside a lake in the French Alps.",
  width: 1200,
  height: 630,
  type: "image/jpeg",
};

export const BRAND_LOGO_URL = siteUrl("/brand/goldilocks-travel-logo.png");

export function socialImageMeta(image: SocialImage = HOME_SOCIAL_IMAGE) {
  return [
    { property: "og:image", content: image.url },
    { property: "og:image:secure_url", content: image.url },
    { property: "og:image:type", content: image.type },
    { property: "og:image:width", content: String(image.width) },
    { property: "og:image:height", content: String(image.height) },
    { property: "og:image:alt", content: image.alt },
    { name: "twitter:image", content: image.url },
    { name: "twitter:image:alt", content: image.alt },
  ];
}
