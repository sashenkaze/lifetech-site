import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Solutions from './pages/Solutions';
import BeetPOS from './pages/BeetPOS';
import Insights from './pages/Insights';
import Career from './pages/Career';
import Contact from './pages/Contact';

// ========== GITHUB PAGES SUPPORT ==========
// Using BrowserRouter with basename for GitHub Pages
// Base URL is /lifetech-site/ when deployed
const basename = process.env.NODE_ENV === 'production' ? '/lifetech-site/' : '/';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={basename}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/beetpos" element={<BeetPOS />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
            {/* ========== HARDCODED (ORIGINAL - COMMENTED) ==========
            <Route path="*" element={<Navigate to="/" replace />} />
            ========== END HARDCODED ========== */}
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
