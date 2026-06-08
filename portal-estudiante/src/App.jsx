import { CourseProvider } from './context/CourseContext';
import AppRouter from './routes/AppRouter';

const App = () => (
  <CourseProvider>
    <AppRouter />
  </CourseProvider>
);

export default App;
