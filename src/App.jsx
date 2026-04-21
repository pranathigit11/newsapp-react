import { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { BookmarkProvider } from './context/BookmarkContext';
import { PreferencesProvider } from './context/PreferencesContext';

// Layout Components (loaded eagerly since they're always visible)
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ScrollToTop from './components/ScrollToTop';
import ScrollProgress from './components/ScrollProgress';
import PageTransition from './components/PageTransition';
import Loader from './components/Loader';

// Lazy-loaded Pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const Category = lazy(() => import('./pages/Category'));
const ArticleDetails = lazy(() => import('./pages/ArticleDetails'));
const Search = lazy(() => import('./pages/Search'));
const Bookmarks = lazy(() => import('./pages/Bookmarks'));
const Settings = lazy(() => import('./pages/Settings'));

// Styles
import './styles/index.css';
import './styles/animations.css';
import './styles/pages.css';

/**
 * App — Root component
 * Sets up routing, context providers, layout, and global UI elements
 */
function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <ThemeProvider>
      <BookmarkProvider>
        <PreferencesProvider>
          <Router>
            {/* Scroll Progress Bar */}
            <ScrollProgress />

            {/* Navbar */}
            <Navbar onToggleSidebar={toggleSidebar} />

            {/* Main Layout */}
            <div className="app-layout">
              {/* Sidebar */}
              <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

              {/* Page Content */}
              <main className="main-content">
                <PageTransition>
                  <Suspense fallback={<Loader text="Loading page..." />}>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/category/:category" element={<Category />} />
                      <Route path="/article/:id" element={<ArticleDetails />} />
                      <Route path="/search" element={<Search />} />
                      <Route path="/bookmarks" element={<Bookmarks />} />
                      <Route path="/settings" element={<Settings />} />
                    </Routes>
                  </Suspense>
                </PageTransition>
              </main>
            </div>

            {/* Scroll To Top Button */}
            <ScrollToTop />

            {/* Toast Notifications */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-glass)',
                  backdropFilter: 'blur(16px)',
                  fontSize: '0.9rem',
                },
              }}
            />
          </Router>
        </PreferencesProvider>
      </BookmarkProvider>
    </ThemeProvider>
  );
}

export default App;
