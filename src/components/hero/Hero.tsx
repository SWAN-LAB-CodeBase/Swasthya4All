import Image from "next/image";
import healthcareLandscape from "../../../public/images/connected-rural-healthcare-ai-iot.webp";
import { event } from "@/content/event";
import { formatDateRange } from "@/lib/format";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./WorkshopHero.module.css";

export function Hero() {
  const { identity, dates, venue } = event;
  const facts = [
    {
      term: "Organized by",
      value: identity.organizingInstitution,
      icon: "M3 9h18L12 3 3 9Z M5 9v9m5-9v9m4-9v9m5-9v9 M3 18h18v3H3z",
    },
    {
      term: "When",
      value:
        dates.status === "confirmed"
          ? formatDateRange(dates.value).replace(/ *– */, " & ")
          : "Dates to be announced",
      icon: "M4 6h16v14H4z M8 3v6m8-6v6M4 11h16 M8 15h2m4 0h2",
    },
    {
      term: "Where",
      value:
        venue.status === "confirmed"
          ? (venue.value.address ?? venue.value.city)
          : "Venue to be announced",
      icon: "M19 10c0 4.5-7 10-7 10S5 14.5 5 10a7 7 0 1 1 14 0Z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
    },
    {
      term: "Format",
      value: identity.format,
      icon: "M5 15h14l-2 6H7l-2-6Z M9 8a3 3 0 1 1 6 0 M7 15v-1a5 5 0 0 1 10 0v1 M15 12l3-3",
    },
  ];

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.stage}>
        <div className={styles.artwork}>
          <Image
            src={healthcareLandscape}
            alt="Illustration of two tribal community members and a healthcare worker outside a rural health centre, with AI and IoT symbols linked above them"
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className={styles.photo}
          />
        </div>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <Image
              src="/images/swasthya4all.png"
              alt=""
              width={1254}
              height={1254}
              className={styles.logo}
            />
            <h1 id="hero-title" className={styles.title}>
              {identity.name} <span>Connected healthcare for tribal communities</span>
            </h1>
            <p className={styles.lede}>{identity.description}</p>
            <ButtonLink href="#highlights" size="large">
              View the highlights
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.inner}>
          <dl className={styles.facts} aria-label="Workshop details">
            {facts.map(({ term, value, icon }) => (
              <div className={styles.fact} key={term}>
                <dt>
                  <span className={styles.factIcon} aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={icon} />
                    </svg>
                  </span>
                  {term}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
