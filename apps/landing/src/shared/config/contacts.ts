export const CONTACTS = {
  /** Номер для звонков и мессенджеров, в формате +7XXXXXXXXXX */
  phoneRaw: "+79000000000", // подставь свой
  /** Красивый номер для отображения */
  phoneDisplay: "+7 (900) 000-00-00",
  /** Юзернейм Telegram без @ */
  telegram: "your_username",
  /** Ссылка на профиль в MAX (из приложения: профиль → «Поделиться» → «Скопировать ссылку») */
  max: "https://max.ru/u/your_id",
} as const;

export const getPhoneHref = () =>
  `tel:${CONTACTS.phoneRaw.replace(/\D/g, "")}`;

export const getTelegramHref = (text?: string) =>
  `https://t.me/${CONTACTS.telegram}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const getMaxHref = () => CONTACTS.max;
