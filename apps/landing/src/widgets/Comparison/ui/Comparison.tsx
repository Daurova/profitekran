import { Fragment } from 'react/jsx-runtime';
import styles from './Comparison.module.css';

type ComparisonRow = {
  id: string;
  param: string;
  market: string;
  ours: string;
  highlight?: boolean; // строка с ценой — подсветим
};

const comparison: ComparisonRow[] = [
  {
    id: 'c1',
    param: 'Состав',
    market: 'Только экраны',
    ours: 'Экраны + ПО + настройка + обучение',
  },
  {
    id: 'c2',
    param: 'Управление',
    market: 'Через сторонний сервис',
    ours: 'Собственное ПО, свой интерфейс',
  },
  {
    id: 'c3',
    param: 'Загрузка контента',
    market: 'Требует ПК и доступа к ТВ',
    ours: 'С телефона/ПК удалённо',
  },
  {
    id: 'c4',
    param: 'Цена (пример)',
    market: 'от 1 200 000 ₽',
    ours: 'от 850 000 ₽ (под ключ)',
    highlight: true, // главная строка — выгода в цифрах
  },
];


export function Comparison() {
  return (
    <div className={styles.wrap}>
      {/* Шапка — первая строка грида */}
      <span className={styles.headCell}>Параметр</span>
      <span className={styles.headCell}>Рынок</span>
      <span className={`${styles.headCell} ${styles.headCellAccent}`}>
        Наше решение
      </span>

      {/* Строки данных — следующие строки грида */}
      {comparison.map((row) => (
        <Fragment key={row.id}>
          <span className={styles.param}>{row.param}</span>
          <span className={styles.market} data-label="Рынок">{row.market}</span>
          <span className={styles.ours} data-label="Наше решение">{row.ours}</span>
        </Fragment>
      ))}
    </div>
  );
}
