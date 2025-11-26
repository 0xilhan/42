import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Mechanics from './pages/Mechanics';
import AirdropPage from './pages/Tokenomics';
import RiskTeamPage from './pages/Risks';
import NewsPage from './pages/News';
import ManifestoPage from './pages/Manifesto';
import ComparisonPage from './pages/Comparison';
import TimelinePage from './pages/Timeline';

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/manifesto" element={<ManifestoPage />} />
          <Route path="/compare" element={<ComparisonPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/mechanics" element={<Mechanics />} />
          <Route path="/risks" element={<RiskTeamPage />} />
          <Route path="/tokenomics" element={<AirdropPage />} />
          {/* Redirect /team to /risks as they are merged now */}
          <Route path="/team" element={<RiskTeamPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}
