import { Button } from '../Button/Button';

import close from '../../assets/close.svg';

import styles from './PopUp.module.css';

const PopUp = ({ isOpen, onClose, title, links }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.popupOverlay} onClick={onClose}>
      <div className={styles.popupContent} onClick={(e) => e.stopPropagation()}>
        <Button className={styles.closeButton} onClick={onClose}>
          <img src={close} alt='close' />
        </Button>
        <h2>{title}</h2>
        <div className={styles.links}>
          {links.map((link) => (
            <a className={styles.link} href={link.link} key={link.title}>
              <div className={styles.linkIcon}>
                <img src={link.image} alt='instagram' />
              </div>
              <p>{link.title}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export { PopUp };
