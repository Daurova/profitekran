import { Card } from "@shared/ui/Card";
import styles from "./OrderSection.module.css";
import { Contacts } from "@shared/ui/Contacts/ui/Contacts";

export interface OrderSectionProps {
  summary?: string;
}

export function OrderSection({ summary }: OrderSectionProps) {
  return (
    <section className={styles.section} id="order">
      <Card>
        <div className={styles.inner}>
          <h2 className={styles.title}>Уточним детали?</h2>
          <p className={styles.subtitle}>
            Напишите нам в мессенджер или позвоните: ответим за 10 минут
          </p>

          <Contacts message={summary} />

          <p className={styles.note}>
            Не собираем ваши данные — общаемся напрямую в удобном вам мессенджере.
          </p>
        </div>
      </Card>
    </section>
  );
}
