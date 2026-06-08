import styles from './Loader.module.css';

const Loader = ({ message = 'Cargando...' }) => (
  <div className={styles.wrapper}>
    <div className={styles.spinner} />
    <p className={styles.text}>{message}</p>
  </div>
);

export default Loader;
