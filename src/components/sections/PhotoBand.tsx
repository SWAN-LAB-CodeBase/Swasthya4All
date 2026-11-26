import Image from "next/image";
import { photos } from "@/content/media";
import styles from "./PhotoBand.module.css";

export function PhotoBand() {
  return (
    <figure className={styles.band}>
      <div className={styles.frame}>
        <Image
          src={photos.village.src}
          alt={photos.village.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className={styles.image}
        />
        <div className={styles.scrim} aria-hidden="true" />
        <figcaption className={styles.caption}>
          <span className={styles.kicker}>Rural healthcare</span>
          <span className={styles.line}>Bringing care closer to tribal communities</span>
        </figcaption>
      </div>
    </figure>
  );
}
