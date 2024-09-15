import { useRef } from 'react';

import { useScroll } from '../../hooks/useScroll';

import { Button } from '../Button/Button';

import { services } from '../../utils';

import videoExample from '../../assets/videoExample.jpg';

import styles from './ServicesBlock.module.css';
import Slider from 'react-slick';

const ServicesBlock = ({ activeNav, setActiveNav }) => {
  const articleRef = useRef(null);

  useScroll({ ref: articleRef, index: 2, activeNav, setActiveNav });

  return (
    <article className={styles.servicesBlock} id='2'>
      <h2
        className={`
        ${styles.servicesBlockTitle}
        ${activeNav === 2 ? styles.active : ''}
        `}
      >
        Услуги и цены
      </h2>
      <div className={styles.servicesBlockContent} ref={articleRef}>
        <div className={styles.leftBlock}>
          <div className={styles.leftBlockTitle}>
            <h4>Аппаратный педикюр</h4>
            <p>Комплекс</p>
          </div>
          <div className={styles.leftBlockServices}>
            {services.map((service) => (
              <div key={service.name} className={styles.service}>
                <p>{service.name}</p>
                <p>{service.price}</p>
              </div>
            ))}
          </div>
          <Button primary className={styles.button}>
            Посмотреть все услуги
          </Button>
        </div>
        <div className={styles.rightBlock}>
          <img src={videoExample} alt='video' className={styles.videoExample} />
        </div>
      </div>
    </article>
  );
};

export { ServicesBlock };
