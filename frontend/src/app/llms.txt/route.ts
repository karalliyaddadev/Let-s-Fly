import { contact, navGroups, siteUrl } from "@/data/site";

// A plain summary of the site for AI assistants and AI search (llmstxt.org). Built from the same data as the pages.
export const dynamic = "force-static";

export function GET() {
  const sections = navGroups
    .map((g) => `## ${g.label}\n\n${g.links.map((l) => `- [${l.label}](${siteUrl}${l.href.split("#")[0]})`).join("\n")}`)
    .join("\n\n");
  const body = `# Let's Fly

> Let's Fly is an SLTDA-registered travel agency in Rajagiriya, Sri Lanka. It books air tickets, holiday packages in Sri Lanka and overseas, trains and cruises, visas, hotels, and car and bike rentals, for Sri Lankans and visitors.

- Phone and WhatsApp: ${contact.phone}
- Email: ${contact.email}
- Office: ${contact.address}
- Hours: ${contact.hours}

${sections}

## About

- [About us](${siteUrl}/about)
- [Contact](${siteUrl}/contact)
- [Frequently asked questions](${siteUrl}/faq)
- [Refund policy](${siteUrl}/refund-policy)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
