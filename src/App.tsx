import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RovidoMark } from './components/RovidoMark';
import { HomeView } from './components/HomeView';
import {
  DeleteAccountPage,
  PartnerPage,
  PrivacyPolicyPage,
  RefundPolicyPage,
  SafetyPage,
  SupportPage,
  TermsPage,
} from './components/LegalPages';

export type PageRoute =
  | '/'
  | '/partner'
  | '/safety'
  | '/privacy'
  | '/terms'
  | '/refund'
  | '/delete-account'
  | '/support';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/partner',
  '/safety',
  '/privacy',
  '/terms',
  '/refund',
  '/delete-account',
  '/support',
];

function resolveRoute(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(path as PageRoute)) {
    return path as PageRoute;
  }
  const hash = window.location.hash.replace(/^#/, '').replace(/\/+$/, '');
  if (VALID_ROUTES.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => resolveRoute());
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onPop = () => setRoute(resolveRoute());
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    setMobileOpen(false);
    try {
      window.history.pushState({}, '', next);
    } catch {
      window.location.hash = next;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Sticky Navigation */}
      <header className="navbar">
        <div className="container nav-inner">
          <button className="brand-btn" onClick={() => navigate('/')} aria-label="Rovido Home">
            <RovidoMark size={34} darkText />
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            <button
              className={`nav-link ${route === '/' ? 'active' : ''}`}
              onClick={() => navigate('/')}
            >
              Home
            </button>
            <button
              className={`nav-link ${route === '/partner' ? 'active' : ''}`}
              onClick={() => navigate('/partner')}
            >
              Drive &amp; Earn
            </button>
            <button
              className={`nav-link ${route === '/safety' ? 'active' : ''}`}
              onClick={() => navigate('/safety')}
            >
              Safety
            </button>
            <button
              className={`nav-link ${route === '/privacy' ? 'active' : ''}`}
              onClick={() => navigate('/privacy')}
            >
              Privacy Policy
            </button>
            <button
              className={`nav-link ${route === '/support' ? 'active' : ''}`}
              onClick={() => navigate('/support')}
            >
              Support
            </button>
          </nav>

          <div className="nav-actions">
            <button className="btn btn-outline" onClick={() => navigate('/partner')}>
              Partner App
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/support')}>
              Get Rovido
            </button>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          {(
            [
              ['/', 'Home'],
              ['/partner', 'Drive & Earn'],
              ['/safety', 'Safety Guidelines'],
              ['/privacy', 'Privacy Policy'],
              ['/terms', 'Terms & Conditions'],
              ['/refund', 'Cancellation & Refund'],
              ['/delete-account', 'Delete Account'],
              ['/support', 'Help & Support'],
            ] as [PageRoute, string][]
          ).map(([path, label]) => (
            <button
              key={path}
              className={`nav-link ${route === path ? 'active' : ''}`}
              style={{ textAlign: 'left' }}
              onClick={() => navigate(path)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        {route === '/' && <HomeView onNavigate={navigate} />}
        {route === '/partner' && <PartnerPage onSupport={() => navigate('/support')} />}
        {route === '/safety' && <SafetyPage />}
        {route === '/privacy' && <PrivacyPolicyPage />}
        {route === '/terms' && <TermsPage />}
        {route === '/refund' && <RefundPolicyPage />}
        {route === '/delete-account' && <DeleteAccountPage />}
        {route === '/support' && <SupportPage />}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <RovidoMark size={34} darkText={false} />
              <p style={{ fontSize: 13.5, color: '#94A3B8', marginTop: 12, maxWidth: 300 }}>
                India’s all-in-one mobility platform for instant City Rides, verified Outstation
                Travels, and safe Quick Share Carpooling.
              </p>
            </div>

            <div>
              <h4>Platform</h4>
              <div className="footer-links">
                <button className="footer-link" onClick={() => navigate('/')}>
                  City Rides &amp; Travels
                </button>
                <button className="footer-link" onClick={() => navigate('/partner')}>
                  Become a Partner
                </button>
                <button className="footer-link" onClick={() => navigate('/safety')}>
                  Safety &amp; SOS Guard
                </button>
                <button className="footer-link" onClick={() => navigate('/support')}>
                  Help &amp; Support
                </button>
              </div>
            </div>

            <div>
              <h4>Legal &amp; Play Store</h4>
              <div className="footer-links">
                <button className="footer-link" onClick={() => navigate('/privacy')}>
                  Privacy Policy
                </button>
                <button className="footer-link" onClick={() => navigate('/terms')}>
                  Terms &amp; Conditions
                </button>
                <button className="footer-link" onClick={() => navigate('/refund')}>
                  Cancellation &amp; Refund Policy
                </button>
                <button className="footer-link" onClick={() => navigate('/delete-account')}>
                  Delete Account &amp; Data
                </button>
              </div>
            </div>

            <div>
              <h4>Contact HQ</h4>
              <div className="footer-links" style={{ fontSize: 13.2, color: '#94A3B8' }}>
                <span>Ambikapur, Chhattisgarh, India</span>
                <a
                  href="mailto:tajstdio@gmail.com"
                  style={{ color: '#CBD5E1', textDecoration: 'none' }}
                >
                  Email: tajstdio@gmail.com
                </a>
                <a
                  href="tel:+917828950968"
                  style={{ color: '#CBD5E1', textDecoration: 'none' }}
                >
                  Phone: +91 78289 50968
                </a>
                <span>Emergency Helpline: 112</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Rovido Mobility. All rights reserved.</span>
            <span>Rovido Customer (com.rydo.customer) • Rovido Rider (com.rydo.rider)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
