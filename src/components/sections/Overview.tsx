import type { ReactNode } from "react";
import Image from "next/image";
import { photos } from "@/content/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./Overview.module.css";
import { stagger } from "@/lib/stagger";

const PRINCIPLES = [
  {
    term: "Affordable",
    detail: "Tools that rural clinics and community health programmes can afford to maintain.",
    icon: "affordable",
  },
  {
    term: "Resilient",
    detail: "Connected devices that can keep working through weak signals and power interruptions.",
    icon: "resilient",
  },
  {
    term: "Inclusive",
    detail:
      "Tools that reflect what tribal communities, patients and community health workers need.",
    icon: "inclusive",
  },
  {
    term: "Practical to deploy",
    detail: "AI and IoT systems that fit local workflows and protect patient privacy.",
    icon: "practical",
  },
] as const;

/** Small line icons for the four principles (decorative). */
const PRINCIPLE_ICONS: Record<(typeof PRINCIPLES)[number]["icon"], ReactNode> = {
  // A coin with a rupee-style stroke: low cost to build and run.
  affordable: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9 8.5h6M9 11.5h6M11 8.5c2.5 0 2.5 3 0 3H9.5l4.5 4.5" />
    </>
  ),
  // A shield: links that hold up.
  resilient: (
    <>
      <path d="M12 3.5 5 6.5v5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9v-5z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  // Three people: served alike.
  inclusive: (
    <>
      <circle cx="12" cy="8" r="2.6" />
      <circle cx="5.8" cy="10" r="2" />
      <circle cx="18.2" cy="10" r="2" />
      <path d="M7.5 19c.6-3 2.3-4.6 4.5-4.6s3.9 1.6 4.5 4.6M2.8 17.5c.4-2 1.5-3.1 3-3.1M21.2 17.5c-.4-2-1.5-3.1-3-3.1" />
    </>
  ),
  // A wrench: built for real conditions.
  practical: (
    <path d="M14.7 6.3a4 4 0 0 0-5.3 5.3L4 17l3 3 5.4-5.4a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.4-.6-.6-2.4z" />
  ),
};

export function Overview() {
  return (
    <section id="overview" className={styles.section} aria-labelledby="overview-title">
      <div className={styles.inner}>
        <div className={styles.lead}>
          <SectionHeader
            id="overview-title"
            eyebrow="Why Swasthya4All"
            title="Better access to care in tribal communities"
            lede="Long journeys to clinics and unreliable connectivity can make it hard to access care. Swasthya4All explores how IoT and AI can help rural clinics and community health workers monitor patients remotely, follow up, and make informed decisions about care."
          />

          <dl className={styles.principles}>
            {PRINCIPLES.map((p, i) => (
              <div
                key={p.term}
                className={styles.principle}
                data-tone={i % 2 === 0 ? "blue" : "teal"}
                data-reveal="left"
                style={stagger(i)}
              >
                <dt>
                  <span className={styles.icon} aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {PRINCIPLE_ICONS[p.icon]}
                    </svg>
                  </span>
                  {p.term}
                </dt>
                <dd>{p.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className={styles.lectureFigure} aria-labelledby="lecture-caption">
          <div className={styles.lecturePhoto}>
            <Image
              src={photos.cardAttendees.src}
              alt={photos.cardAttendees.alt}
              fill
              sizes="(min-width: 78em) 72rem, 92vw"
            />
          </div>
          <figcaption className={styles.lectureCaption}>
            <h3 id="lecture-caption">Lectures &amp; Tutorials</h3>
            <p>
              Invited talks and hands-on tutorials explore how connected devices and AI can support
              healthcare in tribal and underserved rural communities.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
