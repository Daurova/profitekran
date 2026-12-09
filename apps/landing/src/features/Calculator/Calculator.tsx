import { useMemo, useState } from "react";
import styles from "./Calculator.module.css";
import { Card } from "@shared/ui/Card";

type WallType = "premium" | "tv";

// Настройка цен - в одном месте, правится без влезания в разметку
const PRICES: Record<WallType, { label: string; panels: { diagonal: number; price: number }[] }> = {
  premium: {
    label: "Премиум-видеостена",
    panels: [
      { diagonal: 43, price: 55_000 },
      { diagonal: 50, price: 75_000 },
      { diagonal: 55, price: 90_000 },
      { diagonal: 65, price: 120_000 },
    ],
  },
  tv: {
    label: "Видеостена из бытовых ТВ",
    panels: [
      { diagonal: 32, price: 12_000 },
      { diagonal: 43, price: 20_000 },
      { diagonal: 50, price: 35_000 },
      { diagonal: 55, price: 45_000 },
      { diagonal: 65, price: 65_000 },
    ],
  },
};

const PLAYER_PRICE = 8_000;    // приставка - одна на каждый ТВ
const INSTALL_PER_TV = 3_000;  // установка
const SETUP_PER_TV = 10_000;   // настройка

const fmt = (n: number) => n.toLocaleString("ru-RU");


export function Calculator() {
  const [type, setType] = useState<WallType>("tv");
  const [diagonal, setDiagonal] = useState(43);
  const [count, setCount] = useState(2);
  const [ownTVs, setOwnTVs] = useState(false); // «у меня есть свои ТВ»

  const config = PRICES[type];
  const panel = config.panels.find((p) => p.diagonal === diagonal) ?? config.panels[0];

  const breakdown = useMemo(() => {
    const screens = ownTVs ? 0 : panel.price * count;
    const players = PLAYER_PRICE * count; // приставка нужна всегда
    const install = INSTALL_PER_TV * count;
    const setup = SETUP_PER_TV * count;
    return [
      { id: "screens", label: ownTVs ? "Экраны (ваши ТВ)" : `Экраны ${panel.diagonal}" × ${count}`, value: screens },
      { id: "players", label: `Дополнительное оборудование × ${count}`, value: players },
      { id: "install", label: `Установка × ${count}`, value: install },
      { id: "setup", label: `Настройка × ${count}`, value: setup },
    ];
  }, [ownTVs, panel, count]);

  const total = breakdown.reduce((sum, row) => sum + row.value, 0);

  return (
    <Card variant="accent">
      <div className={styles.inner}>
        <h3 className={styles.title}>Калькулятор видеостены</h3>

        {/* Тип решения */}
        <div className={styles.pills}>
          {(Object.keys(PRICES) as WallType[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`${styles.pill} ${type === key ? styles.pillActive : ""}`}
              onClick={() => setType(key)}
            >
              {PRICES[key].label}
            </button>
          ))}
        </div>

        {/* Диагональ */}
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Диагональ</span>
          <div className={styles.pills}>
            {config.panels.map((p) => (
              <button
                key={p.diagonal}
                type="button"
                className={`${styles.pill} ${diagonal === p.diagonal ? styles.pillActive : ""}`}
                onClick={() => setDiagonal(p.diagonal)}
              >
                {p.diagonal}"
              </button>
            ))}
          </div>
        </div>

        {/* Количество */}
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Количество экранов</span>
          <div className={styles.counter}>
            <button type="button" onClick={() => setCount((c) => Math.max(1, c - 1))}>−</button>
            <span className={styles.countValue}>{count}</span>
            <button type="button" onClick={() => setCount((c) => Math.min(8, c + 1))}>+</button>
          </div>
          {count <= 3 && type === "tv" && (
            <span className={styles.hint}>Малый формат - до 3 экранов, самый быстрый запуск. Цены примерные, точные цены необходимо расчитывать индивидуально.</span>
          )}
        </div>

        {/* Свои ТВ */}
        <label className={styles.checkbox}>
          <input type="checkbox" checked={ownTVs} onChange={(e) => setOwnTVs(e.target.checked)} />
          <span>У меня уже есть свои ТВ/видео панели - считаем только оборудование и работы</span>
        </label>

        {/* Смета */}
        <div className={styles.breakdown}>
          {breakdown.map((row) => (
            <div key={row.id} className={styles.row}>
              <span className={styles.rowLabel}>{row.label}</span>
              <span className={styles.rowValue}>
                {row.value === 0 ? "-" : `${fmt(row.value)} ₽`}
              </span>
            </div>
          ))}
          <div className={`${styles.row} ${styles.totalRow}`}>
            <span className={styles.rowLabel}>Итого</span>
            <span className={styles.totalValue}>{fmt(total)} ₽</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
