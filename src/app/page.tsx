import { event } from "@/content/event";
import { workshopNavigation } from "@/content/navigation";
import { siteConfig } from "@/lib/site-config";
import { SiteHeader } from "@/components/header/SiteHeader";
import { Hero } from "@/components/hero/Hero";
import { WorkshopRegistration } from "@/components/sections/WorkshopRegistration";
import { Overview } from "@/components/sections/Overview";
import { Highlights } from "@/components/sections/Highlights";
import { Partners } from "@/components/sections/Partners";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { Posters } from "@/components/sections/Posters";
import { Organisers } from "@/components/sections/Organisers";
import { AboutUs } from "@/components/sections/AboutUs";
import { Faq } from "@/components/sections/Faq";
import { SiteFooter } from "@/components/footer/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader nav={workshopNavigation} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <WorkshopRegistration />
        <Partners />
        <Highlights />
        <Overview />
        <PhotoBand />
        <Posters />
        <Organisers />
        <AboutUs />
        <Faq />
      </main>
      <SiteFooter nav={workshopNavigation} />
      <EventStructuredData />
    </>
  );
}

/**
 * schema.org Event markup, emitted only when every required fact (dates,
 * venue and a production URL) is confirmed — never with placeholder data.
 */
function EventStructuredData() {
  const { dates, venue, identity } = event;
  if (dates.status !== "confirmed" || venue.status !== "confirmed" || !siteConfig.siteUrl) {
    return null;
  }

  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: identity.name,
    description: identity.description,
    startDate: dates.value.start,
    endDate: dates.value.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: siteConfig.siteUrl.href,
    location: {
      "@type": "Place",
      name: venue.value.name,
      address: venue.value.address ?? venue.value.city,
    },
    organizer: { "@type": "Organization", name: identity.organizingInstitution },
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
