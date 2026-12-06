import styles from "./Contacts.module.css";
import {
  CONTACTS,
  getPhoneHref,
  getTelegramHref,
  getMaxHref,
} from "@shared/config/contacts";

export type ContactChannel = "telegram" | "max" | "call";

export interface ContactsProps {
  /** row — кнопки в линию, column — столбик, compact — текстовые ссылки */
  layout?: "row" | "column" | "compact";
  /** md — для секций, sm — для шапки */
  size?: "md" | "sm";
  channels?: ContactChannel[];
  message?: string;
  className?: string;
}

const CHANNEL_LABELS: Record<ContactChannel, string> = {
  telegram: "Написать в Telegram",
  max: "Написать в MAX",
  call: "Позвонить",
};

/** Короткие подписи — для sm при сжатии */
const CHANNEL_SHORT: Record<ContactChannel, string> = {
  telegram: "Telegram",
  max: "MAX",
  call: "Позвонить",
};

const ICONS: Record<ContactChannel, React.ReactNode> = {
  telegram: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.9 4.6 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.2 13.2l-5-1.5c-1.1-.3-1.1-1.1.2-1.6l19.2-7.4c.9-.3 1.7.2 1.3 1.9z" />
    </svg>
  ),
  max: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 20V4h2.8l8.4 10.2V4H18v16h-2.8L6.8 9.8V20H4z" />
    </svg>
  ),
  call: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
    </svg>
  ),
};

function getHref(channel: ContactChannel, message?: string) {
  switch (channel) {
    case "telegram":
      return getTelegramHref(message);
    case "max":
      return getMaxHref();
    case "call":
      return getPhoneHref();
  }
}

export function Contacts({
  layout = "row",
  size = "md",
  channels = ["telegram", "max", "call"],
  message,
  className,
}: ContactsProps) {
  const sizeClass = size === "sm" ? styles.sm : "";

  if (layout === "compact") {
    return (
      <div className={`${styles.compact} ${className ?? ""}`}>
        {channels.map((channel, i) => (
          <span key={channel} className={styles.compactItem}>
            {i > 0 && <span aria-hidden="true">·</span>}
            <a href={getHref(channel, message)} target={channel === "call" ? undefined : "_blank"} rel="noopener noreferrer">
              {CHANNEL_SHORT[channel]}
            </a>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`${layout === "column" ? styles.column : styles.row} ${sizeClass} ${className ?? ""}`}
    >
      {channels.map((channel) => (
        <a
          key={channel}
          className={`${styles.btn} ${channel === "telegram" ? styles.btnPrimary : styles.btnSecondary}`}
          href={getHref(channel, message)}
          target={channel === "call" ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={CHANNEL_LABELS[channel]}
        >
          <span className={styles.btnIcon}>{ICONS[channel]}</span>
          <span className={styles.btnText}>
            {size === "sm" ? CHANNEL_SHORT[channel] : CHANNEL_LABELS[channel]}
          </span>
        </a>
      ))}
    </div>
  );
}
