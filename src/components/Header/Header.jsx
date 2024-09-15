import { Button } from '../Button/Button';
import { Link } from '../Link/Link';

import { scrollToArticle } from '../../utils';

import logo from '../../assets/logo.svg';
import burger from '../../assets/burger.svg';

import styles from './Header.module.css';
import { BurgerNav } from '../BurgerNav/BurgerNav';
import { useState } from 'react';

const Header = ({ activeNav, setActiveNav }) => {
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);

  return (
    <header className={styles.wrapper}>
      <section className={styles.contacts}>
        <div className={styles.content}>
          <div className={styles.button}>
            <button
              className={styles.textButton}
              onClick={() => scrollToArticle('4')}
            >
              г. Минск ул. Восточная 125, пом.132
            </button>
            <button
              className={styles.textButton}
              onClick={() => scrollToArticle('4')}
            >
              ул. Шаранговича 20, пом.203
            </button>
          </div>
          <a href='tel:+375293763565' type='tel'>
            +375(29) 376–35–65
          </a>
        </div>
      </section>
      <section className={styles.header}>
        <div className={styles.content}>
          <Button
            className={styles.logo}
            onClick={() => {
              scrollToArticle('0');
              setActiveNav(0);
            }}
          >
            <img src={logo} alt='logo' />
          </Button>
          <nav className={styles.navigation}>
            <Button
              link
              active={activeNav === 1}
              onClick={() => {
                scrollToArticle('1');
                setActiveNav(1);
              }}
            >
              Почему выбирают нас?
            </Button>
            <Button
              link
              active={activeNav === 2}
              onClick={() => {
                scrollToArticle('2');
                setActiveNav(2);
              }}
            >
              Услуги и цены
            </Button>
            <Button
              link
              active={activeNav === 3}
              onClick={() => {
                scrollToArticle('3');
                setActiveNav(3);
              }}
            >
              Наша команда
            </Button>
            <Button
              link
              active={activeNav === 4}
              onClick={() => {
                scrollToArticle('4');
                setActiveNav(4);
              }}
            >
              Контакты
            </Button>
          </nav>
          <Link href='tel:+375293763565' type='tel' className={styles.phone}>
            Записаться на приём
          </Link>
          <Button
            className={styles.burger}
            onClick={() => setIsBurgerOpen(!isBurgerOpen)}
          >
            <img src={burger} alt='burger' />
          </Button>
        </div>
      </section>
      <BurgerNav
        isOpen={isBurgerOpen}
        closeMenu={() => setIsBurgerOpen(false)}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />
    </header>
  );
};

export { Header };
