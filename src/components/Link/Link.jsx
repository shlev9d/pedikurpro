import styles from './Link.styled.module.css';

const Link = ({ type, href = '', className = '', children }) => {
  return (
    <a type={type} href={href} className={`${className} ${styles.link}`}>
      {children}
    </a>
  );
};

export { Link };
