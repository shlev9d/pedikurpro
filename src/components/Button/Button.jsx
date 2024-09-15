import styles from './Button.module.css';
const Button = ({
  children,
  primary = false,
  secondary = false,
  link = false,
  className = '',
  active = false,
  onClick = () => {},
}) => {
  return (
    <button
      className={`
        ${link ? styles.link : styles.button}
        ${active ? styles.active : ''}
        ${primary ? styles.primary : ''}
        ${secondary ? styles.secondary : ''}
        ${className}
        `}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export { Button };
