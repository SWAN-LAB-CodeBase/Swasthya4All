import Image from "next/image";
import swanLabLogo from "../../../public/images/swan-lab-logo.png";
import { event } from "@/content/event";
import { formatDateRange } from "@/lib/format";
import type { NavItem } from "@/content/types";
import styles from "./SiteFooter.module.css";
import { stagger } from "@/lib/stagger";

export function SiteFooter({ nav }: { nav: readonly NavItem[] }) {
  const { identity, dates, venue, organizers, social } = event;
  const year = dates.status === "confirmed" ? dates.value.start.slice(0, 4) : "2026";

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.identity} data-reveal>
          <div className={styles.brandLogos}>
            <a
              href="https://swanlab.in"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SWAN Lab (opens in a new tab)"
            >
              <Image src={swanLabLogo} alt="SWAN Lab" className={styles.footerLogo} />
            </a>
            <a
              href="https://www.iitkgp.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IIT Kharagpur (opens in a new tab)"
            >
              <Image
                src="/images/iitkgp-logo.png"
                alt="IIT Kharagpur"
                height={320}
                width={286}
                className={`${styles.footerLogo} ${styles.footerLogoSquare}`}
              />
            </a>
            <a href="/" aria-label="Swasthya4All">
              <Image
                src="/images/swasthya4all.png"
                alt="Swasthya4All"
                height={1254}
                width={1254}
                className={styles.footerLogo}
              />
            </a>
          </div>
          <p className={styles.theme}>Swasthya4all</p>
          <p>Organized by {identity.organizingInstitution}</p>
          <p className={styles.when}>
            {dates.status === "confirmed" ? formatDateRange(dates.value) : "Dates to be announced"}
            {" · "}
            {venue.status === "confirmed"
              ? (venue.value.address ?? venue.value.city)
              : "Venue to be announced"}
          </p>
        </div>

        <nav aria-label="Footer" className={styles.col} data-reveal style={stagger(1)}>
          <h2 className={styles.colTitle}>Explore</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col} data-reveal style={stagger(2)}>
          <h2 className={styles.colTitle}>Organisers</h2>
          <ul>
            {organizers.map((p) => (
              <li key={p.name}>
                {p.name}
                <span className={styles.muted}> · {p.role}</span>
              </li>
            ))}
          </ul>
          {social.length > 0 && (
            <ul className={styles.social}>
              {social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={styles.legal}>
        <p>© {year} Swasthya4All Organising Team</p>
      </div>
    </footer>
  );
}
