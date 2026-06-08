import { useNavigate } from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.message}>Página no encontrada</p>
      <p className={styles.sub}>La ruta que buscas no existe en el portal.</p>
      <button className={styles.btn} onClick={() => navigate('/')}>
        Ir al inicio
      </button>
    </div>
  );
};

export default NotFound;
