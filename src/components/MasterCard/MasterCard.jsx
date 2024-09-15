import styles from './MasterCard.module.css';

const MasterCard = ({ name, description, photo }) => {
  return (
    <div className={styles.card}>
      <div className={styles.photoBlock}>
        <img src={photo} alt={name} className={styles.photo} />
        <div className={styles.gradient}></div>
        <p className={styles.description}>{description}</p>
      </div>
      <h3>{name}</h3>
    </div>
  );
};

export { MasterCard };
