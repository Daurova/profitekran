import styles from "./Background.module.css";

export const Background = () => (
  <div className={styles.root} aria-hidden="true">
    <div className={styles.glow} />
    <div className={styles.grid} />
    <div className={styles.noise} />
  </div>
);
