import type { FaqEntry } from "@/content/faq";
import { getAnsweredFaqs } from "@/content/faq";

export function faqMarkdownToPlainText(value: string) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_~`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function faqPageJsonLd(entries: FaqEntry[]) {
  const answeredEntries = getAnsweredFaqs(entries);
  if (!answeredEntries.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: answeredEntries.map((entry) => ({
      "@type": "Question",
      name: faqMarkdownToPlainText(entry.q),
      acceptedAnswer: {
        "@type": "Answer",
        text: faqMarkdownToPlainText(entry.a),
      },
    })),
  };
}
