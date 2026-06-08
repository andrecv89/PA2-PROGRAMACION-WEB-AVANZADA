import styles from './Footer.module.css';

const Footer = () => (
  <footer className={styles.footer}>
    <p>© {new Date().getFullYear()} Instituto San Ignacio de Loyola · Portal del Estudiante</p>
    <p className={styles.sub}>Programación Web II — PA3</p>
  </footer>
);

export default Footer;
