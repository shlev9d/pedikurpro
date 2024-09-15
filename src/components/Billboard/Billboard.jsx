import { Button } from '../Button/Button';

import { scrollToArticle } from '../../utils';

import billboard from '../../assets/billboard.png';

import styles from './Billboard.module.css';

const Billboard = () => {
  return (
    <article className={styles.billboard}>
      <img src={billboard} alt='billboard' className={styles.billboardImage} />
      <div className={styles.billboardContent}>
        <h1>Выезд подолога на дом</h1>
        <h4>
          Наши специалисты осуществляют выезд на дом к пожилым и малоподвижным
          людям. Свяжитесь с нами по телефону или в соц.сетях, и мы обсудим
          с вами все детали услуги.
        </h4>
        <Button secondary onClick={() => scrollToArticle('4')}>
          Связаться с нами
        </Button>
      </div>
    </article>
  );
};

export { Billboard };
