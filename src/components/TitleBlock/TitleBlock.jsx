import { useRef, useState } from 'react';

import { useScroll } from '../../hooks/useScroll';

import { Button } from '../Button/Button';
import { Slider } from '../Slider/Slider';
import { PopUp } from '../PopUp/PopUp';

import { instagramLinks, scrollToArticle, titleImges } from '../../utils';

import instagram from '../../assets/instagram.svg';

import styles from './TitleBlock.module.css';

const TitleBlock = ({ activeNav, setActiveNav }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const articleRef = useRef(null);

  useScroll({ ref: articleRef, index: 0, activeNav, setActiveNav });

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  return (
    <article className={styles.titleBlock} id='0' ref={articleRef}>
      <div className={styles.leftBlock} />
      <div className={styles.rightBlock}>
        <Slider items={titleImges} />
      </div>
      <div className={styles.content}>
        <div className={styles.container}>
          <h1 className={styles.title}>Педикюр PRO</h1>
          <p className={styles.subTitle}>Центр ухода за стопой</p>
          <p className={styles.description}>
            «Педикюр про» - команда опытных специалистов по решению проблем кожи
            стоп и ногтей, которая готова помочь любому клиенту и найти
            индивидуальное решение для каждой ситуации.
          </p>
          <Button secondary onClick={() => scrollToArticle('2')}>
            Услуги и цены
          </Button>
          <div className={styles.socials}>
            <Button onClick={togglePopup} className={styles.social}>
              <img src={instagram} alt='instagram' />
            </Button>
          </div>
        </div>
      </div>
      <PopUp
        isOpen={isPopupOpen}
        onClose={togglePopup}
        title={'Наш инстаграм'}
        links={instagramLinks}
      />
    </article>
  );
};

export { TitleBlock };
