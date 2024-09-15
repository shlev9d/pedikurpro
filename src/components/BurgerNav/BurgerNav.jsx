import { useEffect } from 'react';
import { Button } from '../Button/Button';
import styles from './BurgerNav.module.css';
import close from '../../assets/close.svg';
import logo from '../../assets/logo.svg';
import { scrollToArticle } from '../../utils';
import { Link } from '../Link/Link';

const BurgerNav = ({ isOpen, closeMenu, activeNav, setActiveNav }) => {
  return (
    <>
      <div
        className={`${styles.overlay} ${isOpen ? styles.open : ''}`}
        onClick={closeMenu}
      />
      <aside className={`${styles.burgerNav} ${isOpen ? styles.open : ''}`}>
        <div className={styles.burgerContent}>
          <div className={styles.header}>
            <Button className={styles.logo}>
              <img src={logo} alt='logo' />
            </Button>
            <Button className={styles.close}>
              <img src={close} alt='close' onClick={closeMenu} />
            </Button>
          </div>
          <nav className={styles.menu}>
            <Button
              link
              active={activeNav === 1}
              onClick={() => {
                scrollToArticle('1');
                setActiveNav(1);
                closeMenu();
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
                closeMenu();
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
                closeMenu();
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
                closeMenu();
              }}
            >
              Контакты
            </Button>
          </nav>
          <div className={styles.contacts}>
              <p>Минск</p>
              <button
              onClick={() => {
                scrollToArticle('4')
                closeMenu()
              }}
            >
              г. Минск ул. Восточная 125, пом.132
            </button>
            <button
              onClick={() => {
                scrollToArticle('4')
                closeMenu()
              }}
            >
              ул. Шаранговича 20, пом.203
            </button>
          </div>
          <Link href='tel:+375293763565' type='tel' className={styles.phone}>
            Записаться на приём
          </Link>
        </div>
      </aside>
    </>
  );
};

export { BurgerNav };
