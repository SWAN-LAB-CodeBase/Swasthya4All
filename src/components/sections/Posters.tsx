import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./Posters.module.css";
import { stagger } from "@/lib/stagger";

const POSTERS = [
  {
    key: "a",
    label: "Workshop announcement",
    src: "/opengraph-image",
    alt: "Swasthya4All announcement for the workshop on IoT and AI for rural and tribal healthcare, organized by SWAN Lab, IIT Kharagpur",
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
          eyebrow="Workshop announcement"
          title="Share Swasthya4All."
          lede="Open the announcement full-size to share it."
        />

        <ul className={styles.grid} aria-label="Workshop announcements">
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
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={1200}
                  height={630}
                  unoptimized
                  sizes="(min-width: 48em) 32rem, 90vw"
                  className={styles.image}
                />
                <span className={styles.frameLabel}>{p.label}</span>
                <span className={styles.frameHint} aria-hidden="true">
                  Open full-size →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
