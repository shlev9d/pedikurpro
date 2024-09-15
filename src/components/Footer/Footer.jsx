import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>
        ООО «ПедикюрPRO» УНП 11111111111. Республика Беларусь г. Минск,
        ул. Якуба Коласа, д. 87 индекс 220104
      </p>
      <p>
        Свидетельство о государственной регистрации 111111111 выдано Минским
        горисполкомом 10.01.2018 г.
      </p>
    </footer>
  );
};

export { Footer };
