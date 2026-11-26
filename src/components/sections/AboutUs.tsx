import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { event } from "@/content/event";
import styles from "./AboutUs.module.css";

export function AboutUs() {
  return (
    <section id="about-us" className={styles.section} aria-labelledby="about-us-title">
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.ambientOrb} data-tone="indigo" />
        <span className={styles.ambientOrb} data-tone="teal" />
      </div>

      <div className={styles.inner}>
        <SectionHeader
          id="about-us-title"
          eyebrow="About the event"
          title={
            <>
              <span className={styles.titleAccent}>{event.identity.name}</span> is organized by{" "}
              <span className={styles.titleAccent}>{event.identity.organizingInstitution}</span>.
            </>
          }
          lede="Students, researchers and industry professionals will explore how IoT and AI can help address the healthcare needs of tribal and underserved rural communities."
        />

        <ButtonLink
          href="https://swanlab.in"
          external
          className={styles.swanLink}
        >
          Visit the SWAN Lab website
        </ButtonLink>
      </div>
    </section>
  );
}
