import styles from "./Hero.module.css";

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.overline}>Оформление медиастен</p>
          <h1 className={styles.title}>
            Настраиваем премиальные медиастены:{" "}
            <span className={styles.accent}>прибыль с первого дня</span>
          </h1>
          {/* <p className={styles.subtitle}>
            Стиль, восприятие клиента и метрики, которые закрывают возражения.
          </p>
          <a href="#cta" className={styles.btn}>
            Рассчитать стоимость проекта
          </a> */}
        </div>

        <div className={styles.media}>
          <img
            src={`${import.meta.env.BASE_URL}hero-photo.jpeg`}
            alt="Медиастена премиум-класса: атмосфера, детали, прибыль"
            className={styles.photo}
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
};
