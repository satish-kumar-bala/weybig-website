import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import { PageViews } from './lib/track.js';
import HomePage from './pages/HomePage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import BetaPage from './pages/BetaPage.jsx';
import GetKeyPage from './pages/GetKeyPage.jsx';
import TryPage from './pages/TryPage.jsx';
import PayPage from './pages/PayPage.jsx';
import RechargePage from './pages/RechargePage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import RefundCancellationPage from './pages/RefundCancellationPage.jsx';
import ShippingDeliveryPage from './pages/ShippingDeliveryPage.jsx';
import DownloadWeybigLPage from './pages/DownloadWeybigLPage.jsx';
import DemoPage from './pages/DemoPage.jsx';
import ScouterPage from './pages/ScouterPage.jsx';
import ScouterGamePage from './pages/ScouterGamePage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import WaitlistPage from './pages/WaitlistPage.jsx';
import EventPage from './pages/EventPage.jsx';
import EventsPage from './pages/EventsPage.jsx';
import EkkoRechargePage from './pages/EkkoRechargePage.jsx';
import EkkoBuyPage from './pages/EkkoBuyPage.jsx';
function App() {
  return <Router>
      <ScrollToTop />
      <PageViews />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        {}
        <Route path="/vexel-t" element={<ProductPage key="vexel-t" id="vexel-t" />} />
        <Route path="/edi2" element={<ProductPage key="edi2" id="edi2" />} />
        <Route path="/weybig-l" element={<ProductPage key="weybig-l" id="weybig-l" />} />
        <Route path="/ekko" element={<ProductPage key="ekko" id="ekko" />} />
        {}
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/beta" element={<BetaPage />} />
        <Route path="/try" element={<TryPage />} />
        <Route path="/pay" element={<PayPage />} />
        <Route path="/recharge" element={<RechargePage />} />
        {}
        {}
        {}
        {}
        <Route path="/scouter" element={<ScouterPage />} />
        {}
        <Route path="/scouter/game" element={<ScouterGamePage />} />
        {}
        {}
        <Route path="/events" element={<EventsPage />} />
        <Route path="/hackathon" element={<EventPage id="hackathon" />} />
        <Route path="/marketing-competition" element={<EventPage id="marketing-competition" />} />
        <Route path="/6-or-7-race" element={<EventPage id="six-or-seven-race" />} />
        <Route path="/join" element={<WaitlistPage />} />
        <Route path="/join/:product" element={<WaitlistPage />} />
        {}
        <Route path="/ekko-recharge" element={<EkkoRechargePage />} />
        <Route path="/ekko-buy" element={<EkkoBuyPage />} />
        <Route path="/get-key" element={<GetKeyPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/refund-cancellation" element={<RefundCancellationPage />} />
        <Route path="/shipping-delivery" element={<ShippingDeliveryPage />} />
        <Route path="/download-weybig-l" element={<DownloadWeybigLPage />} />
        <Route path="*" element={<div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">404 - Page not found</h1>
                <p className="text-muted-foreground mb-6">
                  The page you are looking for does not exist.
                </p>
                <a href="/" className="text-primary hover:underline">
                  Back to home
                </a>
              </div>
            </div>} />
      </Routes>
    </Router>;
}
export default App;
