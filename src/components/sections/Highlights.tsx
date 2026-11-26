import Image from "next/image";
import communityRelief from "../../../public/images/highlights-community-relief.webp";
import styles from "./Highlights.module.css";

const highlights = [
  {
    label: "Tribal & Underprivileged Youth Empowerment",
    featured: true,
    icon: "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z M8 8l4 4 4-4 M12 12v4m0 0-3 5m3-5 3 5 M4 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z M20 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z M2 20v-4a2 2 0 0 1 4 0v4 M18 20v-4a2 2 0 0 1 4 0v4",
  },
  {
    label: "IoMT & AI for Tribal Healthcare",
    featured: true,
    icon: "M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3 M8 12h2l1-3 2 6 1-3h2",
  },
  {
    label: "Invited Talks",
    featured: false,
    icon: "M9 9a3 3 0 1 1 6 0 M5 15h14l-2 6H7l-2-6Z M7 15v-1a5 5 0 0 1 10 0v1 M15 12l3-3",
  },
  {
    label: "Keynotes",
    featured: false,
    icon: "M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0V5Z M5 10v1a7 7 0 0 0 14 0v-1 M12 18v4 M8 22h8",
  },
  {
    label: "Research Collaboration",
    featured: false,
    icon: "M9 3h6 M10 3v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3 M7 15h10 M10 18h.01 M14 17h.01 M3 6v4 M1 8h4 M20 5v4 M18 7h4",
  },
  {
    label: "Industry–Academia Connect for the Development of Underprivileged Communities",
    featured: false,
    icon: "M3 9h18L12 3 3 9Z M5 9v9m5-9v9m4-9v9m5-9v9 M3 18h18v3H3z",
  },
  {
    label: "Startup Showcase",
    featured: false,
    icon: "M8 16c0-7 6-13 13-13 0 7-6 13-13 13Z M8 16l-3-3 4-4 M8 16l3 3 4-4 M16 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z M7 17c-3 0-4 2-4 4 2 0 4-1 4-4Z",
  },
] as const;

export function Highlights() {
  return (
    <section id="highlights" className={styles.section} aria-labelledby="highlights-title">
      <div className={styles.inner}>
        <h2 id="highlights-title" className={styles.title}>
          Highlights
        </h2>
        <div className={styles.layout}>
          <div className={styles.artwork}>
            <Image
              src={communityRelief}
              alt="Sculpted illustration of three community members gathered around a digital health monitor"
              sizes="(min-width: 72em) 26rem, (min-width: 54em) 36vw, 22rem"
              className={styles.image}
            />
          </div>
          <ul className={styles.list} role="list">
            {highlights.map(({ label, icon, featured }) => (
              <li key={label} className={styles.item} data-featured={featured || undefined}>
                <span className={styles.icon} aria-hidden="true">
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
                <span className={styles.label}>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
