import Image from "next/image";
import { partnerGroups } from "@/content/partners";
import styles from "./Partners.module.css";

export function Partners() {
  return (
    <section id="partners" className={styles.section} aria-labelledby="partners-title">
      <div className={styles.inner}>
        <h2 id="partners-title" className={styles.title}>
          Partners
        </h2>
        <div className={styles.groups}>
          {partnerGroups.map(({ title, members }) => (
            <div key={title} className={styles.group}>
              <h3 className={styles.groupTitle}>{title}</h3>
              <ul className={styles.list} aria-label={title} role="list">
                {members.map(({ name, logo }) => (
                  <li key={name} className={styles.card}>
                    <Image src={logo} alt="" className={styles.logo} />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
