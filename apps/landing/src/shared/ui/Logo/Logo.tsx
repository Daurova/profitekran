import { useId } from "react";
import styles from "./Logo.module.css";

export interface LogoProps {
  /** Не задан — переключение full/compact автоматически по вьюпорту.
      full — всегда полный, compact — всегда только иконка */
  variant?: "full" | "compact";
  className?: string;
}

export function Logo({ variant, className }: LogoProps) {
  const glowId = useId();

  return (
    <div
      className={`${styles.logo} ${variant ? styles[variant] : ""} ${className ?? ""}`}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <filter id={glowId}>
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g stroke="currentColor" strokeWidth="1.2">
          {[0, 14, 28].flatMap((y) =>
            [0, 14, 28].map((x) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="12" height="12" rx="2" />
            ))
          )}
        </g>

        <rect
          x="10"
          y="10"
          width="20"
          height="20"
          rx="3"
          fill="#d4af37"
          stroke="#fffdf5"
          strokeWidth="1.5"
          filter={`url(#${glowId})`}
        />
      </svg>

      <span className={styles.text}>
        <span className={styles.name}>Профит-экран</span>
        <span className={styles.slogan}>Ваш контент - в центре внимания</span>
      </span>
    </div>
  );
}
