import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import styles from './Home.module.css';

const Home = () => {
  const { courses, preinscriptions } = useCourses();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  // Animación de entrada al montar
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  const stats = [
    { label: 'Cursos disponibles', value: courses.length, icon: '📚' },
    { label: 'Docentes', value: new Set(courses.map((c) => c.teacher.name)).size, icon: '👨‍🏫' },
    { label: 'Categorías', value: new Set(courses.map((c) => c.category)).size, icon: '🏷️' },
    { label: 'En mi selección', value: preinscriptions.length, icon: '✅' },
  ];

  return (
    <main className={`${styles.main} ${visible ? styles.visible : ''}`}>
      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Bienvenido al <span className={styles.highlight}>Portal del Estudiante</span>
        </h1>
        <p className={styles.heroSub}>
          Explora el catálogo de cursos, revisa los detalles y arma tu selección antes de inscribirte.
        </p>
        <div className={styles.heroBtns}>
          <button className={styles.btnPrimary} onClick={() => navigate('/cursos')}>
            Ver catálogo
          </button>
          {preinscriptions.length > 0 && (
            <button className={styles.btnSecondary} onClick={() => navigate('/preinscripcion')}>
              Mi selección ({preinscriptions.length})
            </button>
          )}
        </div>
      </section>

      {/* Estadísticas */}
      <section className={styles.statsGrid}>
        {stats.map((s) => (
          <div key={s.label} className={styles.statCard}>
            <span className={styles.statIcon}>{s.icon}</span>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </section>

      {/* Cursos destacados (primeros 3) */}
      <section className={styles.featured}>
        <h2 className={styles.sectionTitle}>Cursos destacados</h2>
        <div className={styles.featuredGrid}>
          {courses.slice(0, 3).map((course) => (
            <div
              key={course.id}
              className={styles.featuredCard}
              onClick={() => navigate(`/cursos/${course.id}`)}
            >
              <span className={styles.featuredCategory}>{course.category}</span>
              <h3 className={styles.featuredTitle}>{course.title}</h3>
              <p className={styles.featuredTeacher}>👨‍🏫 {course.teacher.name}</p>
              <p className={styles.featuredCredits}>📚 {course.credits} créditos · {course.level}</p>
            </div>
          ))}
        </div>
        <button className={styles.btnOutline} onClick={() => navigate('/cursos')}>
          Ver todos los cursos →
        </button>
      </section>
    </main>
  );
};

export default Home;
