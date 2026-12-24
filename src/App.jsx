import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/Layout/SiteLayout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ProgramsPage } from './pages/ProgramsPage.jsx';
import { GalleryPage } from './pages/GalleryPage.jsx';
import { TransparencyPage } from './pages/TransparencyPage.jsx';
import { DonatePage } from './pages/DonatePage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { LegalPage } from './pages/LegalPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<HomePage />} />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/" element={<AboutPage />} />
        <Route path="/about.html" element={<AboutPage />} />

        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/programs/" element={<ProgramsPage />} />
        <Route path="/programs.html" element={<ProgramsPage />} />

        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/" element={<GalleryPage />} />
        <Route path="/gallery.html" element={<GalleryPage />} />

        <Route path="/transparency" element={<TransparencyPage />} />
        <Route path="/transparency/" element={<TransparencyPage />} />
        <Route path="/transparency.html" element={<TransparencyPage />} />

        <Route path="/donate" element={<DonatePage />} />
        <Route path="/donate/" element={<DonatePage />} />
        <Route path="/donate.html" element={<DonatePage />} />

        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/contact.html" element={<ContactPage />} />

        <Route path="/privacy" element={<LegalPage policyKey="privacy" />} />
        <Route path="/privacy/" element={<LegalPage policyKey="privacy" />} />
        <Route path="/privacy.html" element={<LegalPage policyKey="privacy" />} />

        <Route path="/terms" element={<LegalPage policyKey="terms" />} />
        <Route path="/terms/" element={<LegalPage policyKey="terms" />} />
        <Route path="/terms.html" element={<LegalPage policyKey="terms" />} />

        <Route path="/refund" element={<LegalPage policyKey="refund" />} />
        <Route path="/refund/" element={<LegalPage policyKey="refund" />} />
        <Route path="/refund.html" element={<LegalPage policyKey="refund" />} />

        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}

export default App;
