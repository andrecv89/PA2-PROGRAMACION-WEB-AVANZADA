import { useCourses } from '../context/CourseContext';
import { categories } from '../data/courses';
import styles from './SearchBar.module.css';

const SearchBar = () => {
  const { searchTerm, setSearchTerm, selectedCategory, setSelectedCategory } = useCourses();

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrapper}>
        <span className={styles.icon}>🔍</span>
        <input
          type="text"
          className={styles.input}
          placeholder="Buscar por título, descripción o docente..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button className={styles.clear} onClick={() => setSearchTerm('')}>
            ✕
          </button>
        )}
      </div>

      <div className={styles.categories}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`${styles.catBtn} ${selectedCategory === cat ? styles.catActive : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
