import { lazy, Suspense, Component } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Avenues = lazy(() => import('./pages/Avenues'));
const AvenueDetails = lazy(() => import('./pages/AvenueDetails'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Board = lazy(() => import('./pages/Board'));
const News = lazy(() => import('./pages/News'));
const NewsDetails = lazy(() => import('./pages/NewsDetails'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Join = lazy(() => import('./pages/Join'));
const NotFound = lazy(() => import('./pages/NotFound'));
class ErrorBoundary extends Component {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <div className="empty-state">
        <h1>Something interrupted the story.</h1>
        <p>Please reload this page to try again.</p>
        <Link to="/" onClick={() => window.location.assign('/')} className="button">
          Return home
        </Link>
      </div>
    ) : (
      this.props.children
    );
  }
}
export default function App() {
  return (
    <ErrorBoundary>
      <Suspense
        fallback={
          <div className="route-loading" role="status">
            A moment. A new perspective.
          </div>
        }
      >
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="avenues" element={<Avenues />} />
            <Route path="avenues/:slug" element={<AvenueDetails />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:slug" element={<ProjectDetails />} />
            <Route path="board" element={<Board />} />
            <Route path="news" element={<News />} />
            <Route path="news/:slug" element={<NewsDetails />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="join" element={<Join />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
