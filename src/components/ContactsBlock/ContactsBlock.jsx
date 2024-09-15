import { useRef, useState } from 'react';

import { useScroll } from '../../hooks/useScroll';

import { Button } from '../Button/Button';
import { PopUp } from '../PopUp/PopUp';

import { instagramLinks } from '../../utils';

import map from '../../assets/map.png';
import mapSmall from '../../assets/mapSmall.svg';
import mapMark from '../../assets/mapMark.svg';
import locationMark from '../../assets/locationMark.svg';
import clock from '../../assets/clock.svg';
import phone from '../../assets/phone.svg';
import instagram from '../../assets/instagram.svg';

import styles from './ContactsBlock.module.css';

const ContactsBlock = ({ activeNav, setActiveNav }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const articleRef = useRef(null);

  useScroll({ ref: articleRef, index: 4, activeNav, setActiveNav });

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  return (
    <article className={styles.contactsBlock} id='4'>
      <div className={styles.contactsBlockTitle} ref={articleRef}>
        <h2 className={activeNav === 4 ? styles.active : ''}>Контакты</h2>
      </div>
      <div className={styles.contactsBlockMap}>
        <img src={map} alt='map' className={styles.contactsBlockMapImage} />
        <div className={styles.contactsBlockMapContent}>
          <div className={styles.leftBlock}>
            <div className={styles.leftBlockContent}>
              <div>
                <h3>Центр ухода за стопой «ПедикюрPRO»</h3>
                <p>Мы работаем по предварительной записи</p>
                <div className={styles.contactsInfoBlock}>
                  <div className={styles.contactsInfo}>
                    <img src={locationMark} alt='locationMark' />
                    <h4>г. Минск</h4>
                    <div>
                      <h4>ул. Восточная 125, пом.132,</h4>
                      <h4>ул. Шаранговича 20, пом.203</h4>
                    </div>
                  </div>
                  <div className={styles.contactsInfo}>
                    <img src={clock} alt='clock' />
                    <h4>Понедельник-Воскресенье с 10:00 до 20:00</h4>
                  </div>
                  <div className={styles.contactsInfo}>
                    <img src={phone} alt='phone' />
                    <h4>+375 (29) 376–35–65</h4>
                  </div>
                </div>
                <div className={styles.socials}>
                  <Button onClick={togglePopup} className={styles.social}>
                    <img src={instagram} alt='instagram' />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.rightBlock}>
            <img src={mapMark} alt='mapMark' className={styles.mapMark1} />
            <img src={mapMark} alt='mapMark' className={styles.mapMark2} />
            <img src={mapSmall} alt='mapSmall' className={styles.mapSmall} />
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

export { ContactsBlock };
