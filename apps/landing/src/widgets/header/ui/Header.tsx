// import { CONTACTS } from "@shared/config/contacts";
// import { LangSwitcher } from "@features/lang-switcher/ui/LangSwitcher";
// import { useTranslation } from "react-i18next";
import styles from "./Header.module.css";
import { Logo } from "@shared/ui/Logo/Logo";
import { Contacts } from "@shared/ui/Contacts/ui/Contacts";

export function Header() {
  // const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#" className={styles.logo}>
          <Logo></Logo>
        </a>

        <div className={styles.actions}>
          {/* <LangSwitcher /> */}
          <Contacts layout="row" size="sm" />
        </div>
      </div>
    </header>
  );
}
