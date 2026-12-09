import { Card } from "@shared/ui/Card";
import styles from "./Stats.module.css";

const stats = [
  // Блок 2: «Почему это работает» - механика внимания и памяти
  {
    id: 's1',
    value: '×14',
    subValue: '(58% vs 4%)',
    label: 'Большой экран = больше внимания к твоему сообщению',
    description: 'Неважно, что рекламируешь: кофе, футболку или стрижку - клиент его заметит.',
    block: 'why-it-works',
    order: 1,
  },
  {
    id: 's2',
    value: '×10',
    label: 'Видеоэкран собирает в 10 раз больше взглядов',
    description: 'Ты не просто «повесил табличку», а реально управляешь вниманием в зале.',
    block: 'why-it-works',
    order: 2,
  },
  {
    id: 's3',
    value: '83%',
    label: '8 из 10 гостей запоминают цифровой экран',
    description: 'Это про узнаваемость бренда в точке - работает и для кофейни, и для магазина одежды.',
    block: 'why-it-works',
    order: 3,
  },
  {
    id: 's4',
    value: '34,4%',
    label: 'Динамические экраны замечают на треть чаще',
    description: 'Простая и понятная цифра: «тебя видят чаще».',
    block: 'why-it-works',
    order: 4,
  },

  // Блок 3: «Медиастена» - сила формата против онлайна
  {
    id: 's5',
    value: '×5',
    label: 'Большие форматы привлекают в 5 раз больше внимания',
    description: 'Аргумент «не надо гнаться за охватами в интернете - в своей точке ты контролируешь внимание лучше».',
    block: 'media-wall',
    order: 1,
  },

  // Блок 5: «Мостик к выгоде» - движение по воронке (без обещаний выручки)
  {
    id: 's6',
    value: '76%',
    label: '76% людей, увидевших экран, совершают действие',
    description: 'Смотрят витрину, спрашивают, берут листовку, идут к кассе. Экран реально двигает клиента по воронке.',
    block: 'funnel-bridge',
    order: 1,
  },
];


export function Stats() {
  return (
      <section>
     <h1 className={styles.title}>
 Управляйте вниманием в своей точке -{' '}
 <span className={styles.accent}> и получайте больше продаж </span>
          </h1>
     
    <div className={styles.grid}>
      {stats.map((s) => (
        <Card key={s.id} variant="accent">
          {/* Блок с цифрой и мелкими скобками */}
          <div className={styles.statHeader}>
            <span className={styles.value}>{s.value}</span>        
          </div>

          <h3 className={styles.label}>{s.label}</h3>

          {s.description && (
            <p className={styles.description}>{s.description}</p>
          )}
        </Card>
      ))}
    </div>
    </section>
  );
}
