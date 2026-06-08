import { NavLink } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { preinscriptions } = useCourses();

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.logo}>🎓</span>
        <span className={styles.brandName}>Portal del Estudiante</span>
      </div>

      <ul className={styles.navLinks}>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            end
          >
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/cursos"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Catálogo
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/preinscripcion"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Mi Selección
            {preinscriptions.length > 0 && (
              <span className={styles.badge}>{preinscriptions.length}</span>
            )}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
