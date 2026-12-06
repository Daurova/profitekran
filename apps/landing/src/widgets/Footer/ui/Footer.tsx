import { Logo } from "@shared/ui/Logo/Logo";
import styles from "./Footer.module.css";
import { NAV_LINKS } from "@shared/ui/config/navigation";
import { Contacts } from "@shared/ui/Contacts/ui/Contacts";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo variant="full" />
            <p className={styles.about}>
              Цифровые медиастены под ключ
            </p>
          </div>

          <nav className={styles.nav} aria-label="Разделы сайта">
            <h3 className={styles.navTitle}>Разделы</h3>
            <ul className={styles.navList}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a className={styles.navLink} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.contactsBlock}>
            <h3 className={styles.navTitle}>Связаться</h3>
            <Contacts layout="compact" />
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 Профит-экран</span>
          <a className={styles.politics} href="/politics">
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </footer>
  );
}
