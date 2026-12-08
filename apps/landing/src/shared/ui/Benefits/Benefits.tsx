import { Card } from "../Card";
import styles from "./Benefits.module.css";


const benefits = [
  {
    id: 'f1',
    title: 'Видеостена без переплат',
    text: 'Собираем эффектную медиастену из обычных телевизоров — без спецпанелей и космических бюджетов. Вы получаете готовое решение под ключ, а не отдельные компоненты. Выглядит как премиальное решение, стоит как выгодная инвестиция.',
    accent: 'от 10 000 ₽ за настройку одного экрана',
    accentType: 'price', // цифра — стилизуем как .value
    icon: 'tv-grid', // 3 экрана в ряд, золотой контур,
    photo: ''

  },
  {
    id: 'f2',
    title: 'Управление в 2 клика',
    text: 'Собственное ПО: загружайте видео с телефона или компьютера удалённо. Никаких сложных настроек — контент обновляется из любой точки.',
    accent: 'Загрузил → опубликовал → получил результат.',
    accentType: 'phrase', // фраза — стилизуем как .accentPhrase
    icon: 'phone-to-screen', // телефон + стрелка к экрану,
    photo: `${import.meta.env.BASE_URL}inspiration-photo.jpg`
  },
  {
    id: 'f3',
    title: 'Ваш бренд вместо чужих каналов',
    text: 'Хватит крутить чужой контент. Показывайте Ваши видео под Вашим брендом.',
    accent: 'Настройка Инфо Экранов: любой текст, QR-коды, контакты и т.д.',
    accentType: 'price',
    icon: 'chart-up', // рост/выгода,
    photo: ''
  },
] as const;


export function Benefits() {
  return (
    <section>
     <h1 className={styles.title}>
        Ваш бренд и контент на каждом экране:{' '}<span className={styles.accent}>премиум‑эффект без премиального бюджета</span>
          </h1>
     
    <div className={styles.grid}>
      {benefits.map((f) => (
        <Card key={f.id} variant="accent">
          <div className={styles.cardInner}>
            {f.photo && (
              <img
                src={f.photo}
                alt={f.title}
                className={styles.photo}
              />
            )}
            <h3 className={styles.label}>{f.title}</h3>
            <p className={styles.description}>{f.text}</p>
            <span
              className={
                f.accentType === 'price' ? styles.accentValue : styles.accentPhrase
              }
            >
              {f.accent}
            </span>
          </div>
        </Card>
      ))}
    </div>
    </section>
  );
}

