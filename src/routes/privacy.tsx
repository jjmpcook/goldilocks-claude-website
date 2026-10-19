import { createFileRoute } from "@tanstack/react-router";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedDestinations } from "@/data/listings";
import { siteUrl } from "@/lib/seo";

const title = "Privacy Policy | Goldilocks List";
const description =
  "How Goldilocks List collects, uses and protects information submitted through this website.";
const pageUrl = siteUrl("/privacy");

export const Route = createFileRoute("/privacy")({
  loader: () => getPublishedDestinations(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: PrivacyPage,
});

const sectionClass = "border-t border-border pt-9";
const headingClass = "gl-heading text-foreground";
const bodyClass = "gl-body-sm mt-4 text-muted-foreground";
const linkClass =
  "text-gold-deep underline decoration-current underline-offset-4 transition-colors hover:text-ember";

function PrivacyPage() {
  const destinations = Route.useLoaderData();

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />

      <main>
        <section className="px-6 pt-36 pb-16 md:pt-40 md:pb-24">
          <div className="mx-auto max-w-[760px]">
            <p className="gl-section-label text-muted-foreground">Legal</p>
            <h1 className="gl-title mt-5 text-foreground">Privacy Policy</h1>
            <p className="gl-body mt-6 text-muted-foreground">
              This policy explains how Goldilocks List collects, uses and protects information when
              you visit the site, submit a hotel request or subscribe to the newsletter.
            </p>
            <p className="gl-caption mt-6 text-muted-foreground">Effective October 11, 2026</p>
          </div>
        </section>

        <section className="px-6 pb-24 md:pb-32">
          <div className="mx-auto max-w-[760px] space-y-10">
            <article className={sectionClass}>
              <h2 className={headingClass}>Who operates this site</h2>
              <p className={bodyClass}>
                Goldilocks List is operated by Justine Cook, a Fora travel advisor. Questions about
                this policy or your information may be sent to{" "}
                <a href="mailto:justine.cook@fora.travel" className={linkClass}>
                  justine.cook@fora.travel
                </a>
                .
              </p>
            </article>

            <article className={sectionClass}>
              <h2 className={headingClass}>Information collected</h2>
              <div className={`${bodyClass} space-y-4`}>
                <p>
                  When you submit a hotel request, the site collects the information you provide,
                  which may include your name, email address, phone number, preferred contact
                  method, travel dates, number of travelers, children&apos;s ages, room and bed
                  needs, hotel choices, budget and notes.
                </p>
                <p>
                  When you subscribe to the newsletter, Substack collects the email address and
                  other information you provide through its embedded form. If you use Fora&apos;s
                  intake form, the information you submit is collected directly by Fora.
                </p>
                <p>
                  The site and its service providers may also receive technical information such as
                  your IP address, browser and device type, referring page, pages requested, and the
                  date and time of a request. Substack&apos;s embedded form may use cookies or
                  similar technologies for operation and audience measurement.
                </p>
              </div>
            </article>

            <article className={sectionClass}>
              <h2 className={headingClass}>How information is used</h2>
              <ul className={`${bodyClass} list-disc space-y-2 pl-5`}>
                <li>To respond to hotel and trip-planning inquiries.</li>
                <li>
                  To research room arrangements, availability, amenities and booking options
                  requested by you.
                </li>
                <li>To communicate about an inquiry, reservation or service you requested.</li>
                <li>
                  To send the newsletter when you choose to subscribe and to measure newsletter
                  engagement.
                </li>
                <li>
                  To operate, secure, maintain and improve the website and to prevent spam or
                  misuse.
                </li>
                <li>To comply with legal and recordkeeping obligations.</li>
              </ul>
            </article>

            <article className={sectionClass}>
              <h2 className={headingClass}>When information is disclosed</h2>
              <div className={`${bodyClass} space-y-4`}>
                <p>
                  Information is disclosed only as reasonably necessary to provide the service you
                  request, operate the website or comply with law. Providers used by Goldilocks List
                  include Supabase for inquiry storage and processing, Cloudflare for website
                  hosting and security, Substack for newsletter subscriptions, and Fora for
                  travel-advisor intake and booking services.
                </p>
                <p>
                  Relevant travel details may also be shared with hotels, booking partners and other
                  travel suppliers when you ask for research or booking assistance. Those providers
                  process information under their own terms and privacy policies where applicable.
                </p>
                <p>
                  Goldilocks List does not knowingly sell personal information or share it for
                  cross-context behavioral advertising.
                </p>
              </div>
            </article>

            <article className={sectionClass}>
              <h2 className={headingClass}>Cookies and third-party services</h2>
              <div className={`${bodyClass} space-y-4`}>
                <p>
                  Service providers may use cookies, local storage or similar technologies to
                  operate their services, protect against fraud, remember choices and understand
                  usage. You can control many of these technologies through your browser settings,
                  although blocking them may affect some features.
                </p>
                <p>
                  Because there is no uniform standard for browser “Do Not Track” signals, this site
                  does not currently respond to them. Goldilocks List does not currently use
                  advertising pixels or behavioral advertising on this site.
                </p>
                <p>
                  Learn more in the privacy policies of{" "}
                  <a
                    href="https://supabase.com/privacy"
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    Supabase
                  </a>
                  ,{" "}
                  <a
                    href="https://www.cloudflare.com/privacypolicy/"
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    Cloudflare
                  </a>
                  ,{" "}
                  <a
                    href="https://substack.com/privacy"
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    Substack
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://www.foratravel.com/privacy-policy"
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    Fora
                  </a>
                  .
                </p>
              </div>
            </article>

            <article className={sectionClass}>
              <h2 className={headingClass}>Retention and security</h2>
              <div className={`${bodyClass} space-y-4`}>
                <p>
                  Information is retained for as long as reasonably necessary to respond to your
                  request, provide travel services, maintain business records, resolve disputes and
                  meet legal obligations. Newsletter information is retained through Substack while
                  you remain subscribed or as otherwise described in Substack&apos;s policy.
                </p>
                <p>
                  Reasonable administrative and technical measures are used to protect information.
                  No online service or storage system can guarantee absolute security.
                </p>
              </div>
            </article>

            <article className={sectionClass}>
              <h2 className={headingClass}>Your choices</h2>
              <div className={`${bodyClass} space-y-4`}>
                <p>
                  You may ask to access, correct or delete personal information held by Goldilocks
                  List by emailing{" "}
                  <a href="mailto:justine.cook@fora.travel" className={linkClass}>
                    justine.cook@fora.travel
                  </a>
                  . A request may require reasonable verification. Some information may be retained
                  when required for legal, accounting, fraud-prevention or legitimate business
                  purposes.
                </p>
                <p>
                  Every marketing newsletter includes an unsubscribe link. Unsubscribing from
                  marketing messages does not prevent service-related communication about an inquiry
                  or booking.
                </p>
              </div>
            </article>

            <article className={sectionClass}>
              <h2 className={headingClass}>Children&apos;s privacy</h2>
              <p className={bodyClass}>
                This website is intended for adults arranging travel and is not directed to children
                under 13. A parent or guardian may provide children&apos;s ages when needed to
                evaluate hotel occupancy. Please do not submit a child&apos;s full name, contact
                information or other unnecessary personal details. If you believe a child has
                submitted information directly, please contact Justine so it can be removed.
              </p>
            </article>

            <article className={sectionClass}>
              <h2 className={headingClass}>Changes to this policy</h2>
              <p className={bodyClass}>
                This policy may be updated as the website, service providers or legal requirements
                change. The effective date at the top of the page will be revised when changes are
                made.
              </p>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
