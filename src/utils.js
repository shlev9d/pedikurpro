import title1 from './assets/title1.jpg';
import title2 from './assets/title2.jpg';
import title3 from './assets/title3.jpg';

import whyChooseUs1 from './assets/whyChooseUs1.jpg';
import whyChooseUs2 from './assets/whyChooseUs2.jpg';

import master1 from './assets/master1.png';
import master2 from './assets/master2.png';
import master3 from './assets/master3.png';
import master4 from './assets/master4.png';
import master5 from './assets/master5.png';
import master6 from './assets/master6.png';

import instagramActive from './assets/instagramActive.svg';

export const titleImges = [title1, title2, title3];

export const whyChooseUsImges = [whyChooseUs1, whyChooseUs2];

export const problems = [
  ['трещины/мозоли', 'вросший ноготь'],
  ['онихомикоз', 'онихолизис'],
  ['диабетическая стопа', 'подошвенные бородавки'],
  ['гиперкератоз', 'гипергидроз'],
];

export const pluses = [
  'Мы работаем с любой возрастной категорией клиентов',
  'Специалисты с большим опытом и медицинским образованием',
  'Собственный учебный центр для специалистов',
  'Новейшие методики и современный подход',
];

export const services = [
  {
    name: 'Женский комплекс без покрытия',
    price: '60 рублей',
  },
  {
    name: 'Мужской комплекс без покрытия',
    price: '70 рублей',
  },
  {
    name: 'Обработка пальцев на ногах/руках',
    price: '40 рублей',
  },
];

export const masters = [
  {
    name: 'Высоцкая Наталия',
    description: 'Подолог, 7 лет в сфере подологии.',
    photo: master1,
  },
  {
    name: 'Лебединская Анна',
    description: 'Врач-хирург, подолог, 3 года в сфере подологии.',
    photo: master2,
  },
  {
    name: 'Черноморец Никита',
    description: 'Врач-хирург, подолог, 8 лет в сфере подологии.',
    photo: master3,
  },
  {
    name: 'Пахоменко Наталия',
    description: 'Подолог, 5 лет в сфере подологии.',
    photo: master4,
  },
  {
    name: 'Завадская Светлана',
    description: 'Подолог, 2 лет в сфере подологии.',
    photo: master5,
  },
  {
    name: 'Бельская Вероника',
    description: 'Подолог, 2 лет в сфере подологии.',
    photo: master6,
  },
];

export const instagramLinks = [
  {
    title: 'Наш инстаграм',
    link: 'https://instagram.com',
    image: instagramActive,
  },
  {
    title: 'Учебный центр',
    link: 'https://instagram.com',
    image: instagramActive,
  },
  {
    title: 'Магазин материалов и косметики',
    link: 'https://instagram.com',
    image: instagramActive,
  },
];

export const scrollToArticle = (id) => {
  const element = document.getElementById(id);
  const rect = element.getBoundingClientRect();
  const offsetPosition =
    rect.top - (window.innerHeight < 1171 ? 120 : 160) + document.body.scrollTop;
  document.body.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
};
