import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { event } from "@/content/event";
import { formatDateRange } from "@/lib/format";
import styles from "./WorkshopRegistration.module.css";

const workshopFormUrl = "https://forms.gle/GeKEp6zHjThYmU9Z8";

export function WorkshopRegistration() {
  const { dates, identity, venue } = event;

  return (
    <section id="attend" className={styles.section} aria-labelledby="attend-title">
      <div className={styles.card}>
        <div className={styles.intro}>
          <p className={styles.eventName}>{identity.name}</p>
          <h2 id="attend-title" className={styles.title}>
            Workshop registration
          </h2>
          <p className={styles.description}>
            Scan the QR code or open the form to register as a workshop participant.
          </p>
          {dates.status === "confirmed" && venue.status === "confirmed" && (
            <p className={styles.details}>
              9:30 AM · {formatDateRange(dates.value)} · {venue.value.address ?? venue.value.city}
            </p>
          )}
          <ButtonLink href={workshopFormUrl} external variant="secondary">
            Open the workshop registration form
          </ButtonLink>
        </div>
        <figure className={styles.scanPanel}>
          <Image
            src="/images/workshop-registration-qr.png"
            alt="QR code for Swasthya4All workshop registration"
            width={740}
            height={740}
            unoptimized
            className={styles.qr}
          />
          <figcaption className={styles.caption}>Scan to register</figcaption>
        </figure>
      </div>
    </section>
  );
}
