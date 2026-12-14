export interface SocialProfile {
  key: "linkedin" | "github" | "x" | "instagram";
  label: string;
  href: string;
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://infinityrise.in";

const normalizedSiteUrl = rawSiteUrl.endsWith("/")
  ? rawSiteUrl.slice(0, -1)
  : rawSiteUrl;

const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@infinityrise.in";
const enquiriesEmail =
  process.env.NEXT_PUBLIC_ENQUIRIES_EMAIL?.trim() || "contact@infinityrise.in";
const supportEmail =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "support@infinityrise.in";

const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "";
const whatsappRaw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
const companyLocation =
  process.env.NEXT_PUBLIC_COMPANY_LOCATION?.trim() ||
  "Global Remote & Digital Delivery";

/**
 * Builds a clean WhatsApp click-to-chat URL when NEXT_PUBLIC_WHATSAPP_NUMBER is configured.
 * Returns null when not configured so unverified placeholder links are never rendered.
 */
export function buildWhatsAppUrl(prefilledMessage?: string): string | null {
  const digitsOnly = whatsappRaw.replace(/[^\d]/g, "");
  if (!digitsOnly) {
    return null;
  }
  const base = `https://wa.me/${digitsOnly}`;
  if (!prefilledMessage) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(prefilledMessage)}`;
}

function normalizeExternalUrl(raw?: string): string | null {
  const value = raw?.trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

const socialCandidates: Array<{
  key: SocialProfile["key"];
  label: string;
  raw?: string;
}> = [
  {
    key: "linkedin",
    label: "LinkedIn",
    raw: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN,
  },
  {
    key: "github",
    label: "GitHub",
    raw: process.env.NEXT_PUBLIC_SOCIAL_GITHUB,
  },
  {
    key: "x",
    label: "X (Twitter)",
    raw: process.env.NEXT_PUBLIC_SOCIAL_X,
  },
  {
    key: "instagram",
    label: "Instagram",
    raw: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM,
  },
];

export const COMPANY_CONFIG = {
  name: "Infinity Rise",
  tagline: "Rise Without Limits.",
  description:
    "Infinity Rise is a global technology, innovation, and digital solutions company building intelligent software, AI systems, cloud platforms, and scalable digital products.",
  siteUrl: normalizedSiteUrl,
  contactEmail,
  enquiriesEmail,
  supportEmail,
  emails: [
    { label: "General", address: contactEmail },
    { label: "Business & Enquiries", address: enquiriesEmail },
    { label: "Support", address: supportEmail },
  ],
  contactPhone,
  whatsappConfigured: Boolean(whatsappRaw.replace(/[^\d]/g, "")),
  location: companyLocation,
  socialProfiles: socialCandidates
    .map((item) => {
      const href = normalizeExternalUrl(item.raw);
      return href
        ? {
            key: item.key,
            label: item.label,
            href,
          }
        : null;
    })
    .filter((item): item is SocialProfile => item !== null),
} as const;
