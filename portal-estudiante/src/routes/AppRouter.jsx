import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Home from '../pages/Home';
import CourseCatalog from '../pages/CourseCatalog';
import CourseDetail from '../pages/CourseDetail';
import Preinscription from '../pages/Preinscription';
import NotFound from '../pages/NotFound';
import styles from './AppRouter.module.css';

const AppRouter = () => (
  <BrowserRouter>
    <div className={styles.layout}>
      <Navbar />
      <div className={styles.content}>
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/cursos"            element={<CourseCatalog />} />
          <Route path="/cursos/:id"        element={<CourseDetail />} />
          <Route path="/preinscripcion"    element={<Preinscription />} />
          <Route path="*"                  element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  </BrowserRouter>
);

export default AppRouter;
