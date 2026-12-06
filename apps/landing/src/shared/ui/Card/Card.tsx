import type { ReactNode } from "react";
import styles from "./Card.module.css";

export interface CardProps {
  children: ReactNode;
  /** accent — золотая подсветка и бордюр, для метрик и CTA */
  /** plain — нейтральная поверхность, для текстовых блоков */
  variant?: "plain" | "accent";
  className?: string;
}

export function Card({ children, variant = "plain", className }: CardProps) {
  const classes = [styles.card, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return <div className={classes}>{children}</div>;
}
