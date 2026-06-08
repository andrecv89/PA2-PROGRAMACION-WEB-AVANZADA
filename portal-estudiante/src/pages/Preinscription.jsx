import { useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { getTotalCredits } from '../utils/helpers';
import styles from './Preinscription.module.css';

const Preinscription = () => {
  const { preinscriptions, removePreinscription } = useCourses();
  const navigate = useNavigate();

  const totalCredits = getTotalCredits(preinscriptions);

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>Mi Selección</h1>
        <p className={styles.subtitle}>
          Revisa y confirma los cursos que deseas preinscribir.
        </p>
      </div>

      {preinscriptions.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyIcon}>🗂️</p>
          <p className={styles.emptyText}>Aún no has agregado ningún curso a tu selección.</p>
          <button className={styles.goBtn} onClick={() => navigate('/cursos')}>
            Explorar catálogo
          </button>
        </div>
      ) : (
        <>
          {/* Resumen */}
          <div className={styles.summary}>
            <div className={styles.summaryItem}>
              <span className={styles.summaryValue}>{preinscriptions.length}</span>
              <span className={styles.summaryLabel}>Cursos</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.summaryItem}>
              <span className={styles.summaryValue}>{totalCredits}</span>
              <span className={styles.summaryLabel}>Créditos totales</span>
            </div>
          </div>

          {/* Lista de cursos preinscriptos */}
          <ul className={styles.list}>
            {preinscriptions.map((course) => (
              <li key={course.id} className={styles.item}>
                <div
                  className={styles.itemInfo}
                  onClick={() => navigate(`/cursos/${course.id}`)}
                >
                  <span className={styles.itemCategory}>{course.category}</span>
                  <h3 className={styles.itemTitle}>{course.title}</h3>
                  <p className={styles.itemMeta}>
                    👨‍🏫 {course.teacher.name} &nbsp;·&nbsp; 📚 {course.credits} créditos &nbsp;·&nbsp; {course.schedule}
                  </p>
                </div>
                <button
                  className={styles.removeBtn}
                  onClick={() => removePreinscription(course.id)}
                  title="Quitar"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          {/* Acciones */}
          <div className={styles.actions}>
            <button className={styles.continueBtn} onClick={() => navigate('/cursos')}>
              Seguir explorando
            </button>
            <button
              className={styles.confirmBtn}
              onClick={() => alert(`✅ ¡Preinscripción enviada!\n${preinscriptions.length} cursos · ${totalCredits} créditos`)}
            >
              Confirmar preinscripción
            </button>
          </div>
        </>
      )}
    </main>
  );
};

export default Preinscription;
