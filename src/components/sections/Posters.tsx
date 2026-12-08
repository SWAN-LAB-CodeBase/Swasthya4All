import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./Posters.module.css";
import { stagger } from "@/lib/stagger";

const POSTERS = [
  {
    key: "a",
    label: "Workshop announcement",
    src: "/images/workshop-announcement.png",
    alt: "Swasthya4All announcement for the workshop on IoT and AI for rural and tribal healthcare, organized by SWAN Lab, IIT Kharagpur",
    width: 1200,
    height: 630,
  },
  {
    key: "startup-pitch",
    label: "Startup Pitch Competition",
    src: "/images/startup-pitch-poster.png",
    alt: "Startup Pitch Competition poster for 15–16 December 2026 at Nazrul Kalakshetra, Agartala. Open to all technology domains. Registration deadline is 8 December 2026.",
    width: 1414,
    height: 2000,
  },
] as const;

export function Posters() {
  return (
    <section id="posters" className={styles.section} aria-labelledby="posters-title">
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.ambientOrb} data-tone="indigo" />
        <span className={styles.ambientOrb} data-tone="teal" />
      </div>
      <div className={styles.inner}>
        <SectionHeader
          id="posters-title"
          eyebrow="Event posters"
          title="Share Swasthya4All."
          lede="Open either poster full-size to read or share it."
        />

        <ul className={styles.grid} aria-label="Event posters">
          {POSTERS.map((p, i) => (
            <li
              key={p.key}
              className={styles.card}
              data-reveal={i % 2 === 0 ? "left" : "right"}
              style={stagger(i)}
            >
              <a
                href={p.src}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.frame}
                aria-label={`${p.label} (opens full-size in a new tab)`}
              >
                <span className={styles.preview}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    unoptimized
                    className={styles.image}
                  />
                </span>
                <span className={styles.caption}>
                  <span className={styles.frameLabel}>{p.label}</span>
                  <span className={styles.frameHint} aria-hidden="true">
                    Open full-size →
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
