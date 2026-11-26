import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { stagger } from "@/lib/stagger";
import committee from "@/assets/event_organising_committees.json";
import styles from "./Organisers.module.css";

type Affiliation = { position: string; institution: string };

export function Organisers() {
  const organizers = committee.organizers as readonly {
    name: string;
    role: string;
    photo?: string;
    affiliations?: readonly Affiliation[];
    memberships?: string;
  }[];
  return (
    <section id="organisers" className={styles.section} aria-labelledby="organisers-title">
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.ambientOrb} data-tone="indigo" />
        <span className={styles.ambientOrb} data-tone="teal" />
      </div>

      <div className={styles.inner}>
        <SectionHeader id="organisers-title" eyebrow="People" title="Who's building this." />

        {/* ── Organizers ─────────────────────────────────── */}
        <header className={styles.groupHead} data-reveal>
          <p className={styles.groupTag}>
            <span className={styles.groupDot} aria-hidden="true" />
            Organizers
          </p>
          <h3 className={styles.groupTitle}>Faculty leadership</h3>
          <p className={styles.groupLede}>
            The faculty members shaping the technical vision and the direction of Swasthya4All 2026.
          </p>
        </header>
        <ul className={styles.people} aria-label="Organizers">
          {organizers.map((person, i) => {
            const isPatron = i === 0;
            return (
              <li
                key={person.name}
                className={styles.person}
                data-tone="indigo"
                data-patron={isPatron ? "true" : undefined}
                data-reveal="scale"
                style={stagger(i)}
              >
                {isPatron && (
                  <p className={styles.patronBadge} aria-hidden="true">
                    <span className={styles.patronBadgeDot} />
                    Patron
                  </p>
                )}
                {person.photo ? (
                  <span className={styles.portrait} data-tone="indigo">
                    <Image
                      src={person.photo}
                      alt={`Portrait of ${person.name}`}
                      fill
                      sizes={isPatron ? "12rem" : "6rem"}
                      className={styles.portraitImage}
                    />
                  </span>
                ) : (
                  <span className={styles.monogram} aria-hidden="true" data-tone="indigo">
                    {initials(person.name)}
                  </span>
                )}
                <p className={styles.role}>{person.role}</p>
                {isPatron ? (
                  <a
                    href="https://cse.iitkgp.ac.in/~smisra/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.nameLink}
                  >
                    {person.name}
                  </a>
                ) : (
                  <p className={styles.name}>{person.name}</p>
                )}
                {person.affiliations && person.affiliations.length > 0 && (
                  <ul className={styles.affiliations} aria-label={`Affiliations for ${person.name}`}>
                    {person.affiliations.map((a, idx) => (
                      <li key={`${a.institution}-${idx}`} className={styles.affiliation}>
                        <span className={styles.position}>{a.position}</span>
                        <span className={styles.institution}>{a.institution}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {person.memberships && (
                  <p className={styles.memberships}>{person.memberships}</p>
                )}
              </li>
            );
          })}
        </ul>

        <section id="event-coordinators" aria-labelledby="event-coordinators-title">
          <header className={styles.groupHead} data-tone="teal" data-reveal>
            <h3 id="event-coordinators-title" className={styles.groupTag}>
              <span className={styles.groupDot} aria-hidden="true" />
              Event Coordinators
            </h3>
          </header>
          <ul className={`${styles.people} ${styles.coordinators}`} role="list">
            {committee.event_coordinators.map((person, i) => (
              <li
                key={person.name}
                className={styles.person}
                data-tone="teal"
                data-reveal="scale"
                style={stagger(i)}
              >
                <span className={styles.portrait} data-tone="teal">
                  <Image
                    src={person.photo}
                    alt={`Portrait of ${person.name}`}
                    fill
                    sizes="6rem"
                    className={styles.portraitImage}
                  />
                </span>
                <p className={styles.role}>Event coordination</p>
                <p className={styles.name}>
                  {person.website ? (
                    <a
                      href={person.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.coordinatorLink}
                    >
                      {person.name}
                    </a>
                  ) : (
                    person.name
                  )}
                </p>
                <div className={styles.affiliations}>
                  <p className={`${styles.affiliation} ${styles.position}`}>
                    PhD Scholar, IIT Kharagpur
                  </p>
                </div>
                <p className={styles.memberships}>Student member, IEEE</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

function initials(name: string): string {
  return name
    .replace(/^(Prof|Dr|Mr|Ms|Mrs)\.?\s+/i, "")
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
