export type TicketTier = "start" | "reload" | "vip";

export const ticketNames = { start: "Старт", reload: "Резиденция", vip: "VIP" } as const;
export const giftNominals = { reload: 50000, vip: 100000 } as const;

export const ticketPrices: Record<TicketTier, number> = { start: 1260, reload: 2130, vip: 4731 };
export const pairPrices: Record<TicketTier, number> = { start: 1764, reload: 2982, vip: 6623 };
export const ticketPriceIncreasePercent = 30;
export const ticketPriceIncreaseAt = "2026-12-01T02:12:00+03:00";
export const increasedTicketPrice = (price: number) => Math.round(price * (100 + ticketPriceIncreasePercent) / 100);
export const formatPrice = (price: number) => `${new Intl.NumberFormat("ru-RU").format(price)}\u00a0₽`;

export const tickets = [
  {
    name: ticketNames.start,
    tier: "start" as TicketTier,
    price: formatPrice(ticketPrices.start),
    note: "Количество билетов по этой цене ограничено",
    visualLabel: "Входит в стоимость",
    visualValue: "Полный день",
    visualNote: "Весь фестивальный вечер и основные форматы",
    mockupImage: "/visuals/tariff-start-v2.webp",
    mockupAlt: "Билет на фестиваль и доступ ко всем основным форматам",
    mockupItems: [
      { title: "Билет", note: "Весь фестивальный вечер" },
      { title: "Все форматы", note: "Выступления, практики и знакомства" },
    ],
    highlights: ["Вход на весь вечер", "Все выступления", "Все основные форматы"],
    description: "Для тех, кто хочет познакомиться с фестивалем, послушать экспертов и провести насыщенный вечер.",
    items: [
      "Вход на фестиваль на весь вечер",
      "Доступ ко всем выступлениям основной сцены",
      "Участие в общих практиках и интерактивах",
      "Доступ в экспертные и бренд-зоны",
      "Знакомства и открытый нетворкинг",
      "Электронная программа фестиваля",
    ],
  },
  {
    name: ticketNames.reload,
    tier: "reload" as TicketTier,
    price: formatPrice(ticketPrices.reload),
    note: "Самый выгодный тариф",
    visualLabel: "Всё включено + бонусы",
    visualValue: formatPrice(giftNominals.reload),
    visualNote: "Приоритетный доступ и подарки партнёров",
    mockupImage: "/visuals/tariff-reload-v2.webp",
    mockupAlt: "Билет, приоритетный доступ и подарочные сертификаты",
    mockupItems: [
      { title: "Приоритет", note: "Зона перед сценой и быстрая регистрация" },
      { title: formatPrice(giftNominals.reload), note: "Подарки и сертификаты" },
    ],
    highlights: [`Подарки на ${formatPrice(giftNominals.reload)}`, "Мини-диагностики: формат уточняется", "Приоритетная зона"],
    description: "Для тех, кто хочет активно включиться, поработать со своими запросами и получить максимум пользы.",
    featured: true,
    items: [
      "Вход на фестиваль на весь вечер",
      "Доступ ко всем выступлениям основной сцены",
      "Участие в общих практиках и интерактивах",
      "Доступ в экспертные и бренд-зоны",
      "Знакомства и открытый нетворкинг",
      "Электронная программа фестиваля",
      "Места в приоритетной зоне перед сценой",
      "Отдельная быстрая регистрация без общей очереди",
      "Доступность и условия практик с ограниченным числом мест уточняются",
      "Формат мини-диагностик и возможность предварительного выбора уточняются",
      `Подарки от спонсоров на выбор после фестиваля. Номинал корзины ${formatPrice(giftNominals.reload)}`,
      "Доступ в закрытый Telegram-чат участников",
      "Полезные материалы от спикеров после события",
    ],
  },
  {
    name: ticketNames.vip,
    tier: "vip" as TicketTier,
    price: formatPrice(ticketPrices.vip),
    note: "Количество мест строго ограничено",
    visualLabel: "Максимум включено + бонусы",
    visualValue: "до 100 000 ₽",
    visualNote: "Расширенный набор подарков и VIP-привилегии",
    mockupImage: "/visuals/tariff-vip-v2.webp",
    mockupAlt: "VIP-билет, закрытый нетворкинг и расширенный набор подарков",
    mockupItems: [
      { title: "Закрытый нетворкинг", note: "Со спикерами и партнёрами" },
      { title: "до 100 000 ₽", note: "Подарки и сертификаты" },
      { title: "VIP-доступ", note: "Первые ряды и закрытый нетворкинг" },
    ],
    highlights: ["Подарки до 100 000 ₽", "Закрытый нетворкинг", "VIP-доступ и первые ряды"],
    description: "Максимальный уровень участия, личного общения и комфорта на фестивале.",
    items: [
      "Вход на фестиваль на весь вечер и доступ ко всем выступлениям",
      "Участие во всех общих практиках и интерактивах",
      "Доступ в экспертные и бренд-зоны",
      "Электронная программа фестиваля",
      "Лучшие места в первых рядах",
      "Отдельная VIP-регистрация",
      "Закрытая встреча и нетворкинг со спикерами, партнёрами и организаторами",
      "Условия и способ записи на экспертные разборы уточняются",
      "Увеличенная корзина подарков и сертификатов на сумму до 100 000 ₽",
      "Доступ в закрытый Telegram-чат участников",
      "Полезные материалы от спикеров после события",
      "Профессиональные фотографии с площадки",
      "Приглашение на закрытые встречи проекта после фестиваля",
    ],
  },
];

