import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChevronDown,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Star,
  Zap,
} from 'lucide-react';
import type { PageRoute } from '../App';
import { ReviewsSection } from './ReviewsSection';

function Reveal({
  children,
  variant = 'up',
  delay = '',
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  variant?: 'left' | 'right' | 'up' | 'scale';
  delay?: string;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || visible) return;
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [immediate, visible]);

  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant} ${delay} ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

const HERO_VEHICLES = {
  bike: {
    label: 'Bike',
    img: '/vehicles/bike.png',
    title: 'Rovido Bike Taxi',
    sub: 'Beat traffic • Fastest city pickup',
    eta: '2 min away',
  },
  auto: {
    label: 'Auto',
    img: '/vehicles/auto.png',
    title: 'Rovido Auto Ride',
    sub: 'Doorstep pickup • Everyday comfort',
    eta: '3 min away',
  },
  car: {
    label: 'Cab',
    img: '/vehicles/car.png',
    title: 'Rovido AC Cab',
    sub: 'City & Outstation • Verified drivers',
    eta: '4 min away',
  },
} as const;

const MARQUEE_ITEMS = [
  'Instant Bike Taxi',
  'Doorstep Auto Rides',
  'AC City Cabs',
  'Verified Outstation Travels',
  'Quick Share Carpool',
  '4-Digit Start PIN Security',
  '1-Tap SOS & Live GPS',
  'Lock-Screen Ride Alerts',
  'Authentic Read-Only Reviews',
];

const FAQS = [
  {
    q: 'What makes Rovido different from regular taxi apps?',
    a: 'Rovido brings all three everyday travel needs into one lightweight app: instant City Rides (Bike, Auto & Cab), verified Outstation Travel Cars with live busy-date calendars, and Quick Share intercity carpooling.',
  },
  {
    q: 'How does Rovido verify Captains, Travel Drivers & Carpool Hosts?',
    a: 'Every partner submits Aadhaar, PAN, Driving License, Vehicle RC, and a live profile selfie verified by Rovido HQ before going online. Quick Share additionally mandates 2021+ cars with airbags and a fresh live selfie before every trip.',
  },
  {
    q: 'How do Outstation Travel Cars work near my city?',
    a: 'Rovido automatically shows verified online AC 4/5/7-seater and EV cars within 50 km of your live pickup city, ranked by availability and authentic verified customer reviews. You can inspect photos, chat, or call the driver directly.',
  },
  {
    q: 'Can Travel Agencies list more than one car?',
    a: 'Yes! One verified Travel Partner account can list multiple cars in Rovido Rider Garage—each with its own photos, custom rates, and independent busy calendar.',
  },
];

export function HomeView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const [heroVeh, setHeroVeh] = useState<'bike' | 'auto' | 'car'>('bike');
  const [tilt, setTilt] = useState({ rx: 3, ry: -6 });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 14).toFixed(2)),
      ry: Number((x * 16).toFixed(2)),
    });
  };

  const resetStageTilt = () => setTilt({ rx: 3, ry: -6 });
  const activeV = HERO_VEHICLES[heroVeh];

  return (
    <>
      {/* ==================== 3D INTERACTIVE LIGHT HERO ==================== */}
      <section className="hero-3d">
        <div className="container hero-grid">
          {/* Left Hero Copy (Slides in from Left) */}
          <div className="reveal reveal-left is-visible">
            <div className="live-pill">
              <span className="live-dot" />
              India’s Smart 3-in-1 Mobility App
            </div>

            <h1>
              Bharat Moves <span className="highlight-word">Faster</span> with Rovido.
            </h1>

            <p className="hero-sub">
              Instant <strong>Bike, Auto &amp; Cab</strong> city rides, verified{' '}
              <strong>Outstation Travel Cars</strong>, and safe <strong>Quick Share Carpool</strong>{' '}
              — all in one super-smooth mobile app.
            </p>

            <div className="hero-ctas">
              <button className="btn btn-primary" onClick={() => onNavigate('/support')}>
                <Smartphone size={17} /> Download Rovido App
              </button>
              <button className="btn btn-yellow" onClick={() => onNavigate('/partner')}>
                Drive &amp; Earn <ArrowRight size={16} />
              </button>
            </div>

            {/* Interactive 3D Hero Switcher */}
            <div className="hero-veh-switcher" role="tablist" aria-label="Preview ride types">
              {(['bike', 'auto', 'car'] as const).map((key) => {
                const v = HERO_VEHICLES[key];
                return (
                  <button
                    key={key}
                    className={`hero-veh-btn ${heroVeh === key ? 'active' : ''}`}
                    onClick={() => setHeroVeh(key)}
                  >
                    <img src={v.img} alt={v.label} />
                    <span>{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 3D Mouse-Tilt Stage (Slides in from Right) */}
          <div
            className="stage-3d-wrap reveal reveal-right is-visible"
            onMouseMove={handleStageMove}
            onMouseLeave={resetStageTilt}
          >
            <div
              className="stage-3d-card"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {/* Floating 3D Depth Chips */}
              <div className="float-chip top-left">
                <span className="chip-icon" style={{ background: '#ECFDF5', color: '#059669' }}>
                  <ShieldCheck size={16} />
                </span>
                <span>100% KYC Verified</span>
              </div>

              <div className="float-chip top-right">
                <span className="chip-icon" style={{ background: '#FFF3EB', color: '#FF6B00' }}>
                  <Lock size={15} />
                </span>
                <span>PIN: 4829</span>
              </div>

              <div className="float-chip bot-left">
                <span className="chip-icon" style={{ background: '#FEF9C3', color: '#CA8A04' }}>
                  <Star size={15} />
                </span>
                <span>4.92 Verified Reviews</span>
              </div>

              {/* Stylized Light Map + Radar + 3D Pop-Out Vehicle */}
              <div className="phone-map-canvas">
                <svg className="map-road-svg" viewBox="0 0 400 260" fill="none">
                  <path
                    d="M-20 220 C 90 190, 140 120, 220 110 C 300 100, 340 40, 420 20"
                    stroke="#FF6B00"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="10 8"
                    opacity="0.55"
                  />
                  <path
                    d="M40 -10 L 145 270 M 250 -10 L 330 270 M -10 85 L 410 155"
                    stroke="#CBD5E1"
                    strokeWidth="10"
                    opacity="0.45"
                  />
                </svg>

                <div className="radar-origin">
                  <div className="radar-wave" />
                  <div className="radar-wave w2" />
                  <img
                    key={heroVeh}
                    src={activeV.img}
                    alt={activeV.title}
                    className="hero-vehicle-3d"
                  />
                </div>
              </div>

              <div className="phone-bottom-dock">
                <div>
                  <div className="dock-title">{activeV.title}</div>
                  <div className="dock-sub">{activeV.sub}</div>
                </div>
                <span className="dock-eta">⚡ {activeV.eta}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SMOOTH ANIMATED MARQUEE ==================== */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span className="marquee-item" key={idx}>
              <span className="marquee-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ==================== ALTERNATING LEFT ↔ RIGHT SHOWCASES ==================== */}
      <section className="section">
        <div className="container">
          <Reveal variant="up" className="section-head">
            <span className="section-tag">3 Modes • 1 Super App</span>
            <h2>Everything You Need to Move, Built Smooth.</h2>
            <p>
              Swipe seamlessly between everyday city hops, family outstation cars, and shared
              intercity seats.
            </p>
          </Reveal>

          {/* Row 1: City Rides (Image from LEFT, Copy from RIGHT) */}
          <div className="showcase-row">
            <Reveal variant="left" className="showcase-visual">
              <img
                src="/illustrations/slide1_ride.jpg"
                alt="Rovido City Rides"
                className="showcase-img"
              />
              <span className="showcase-badge-pill">
                <Zap size={14} color="#FF6B00" /> Smart Geohash Radar
              </span>
              <img src="/vehicles/bike.png" alt="Bike" className="showcase-pop-vehicle" />
            </Reveal>

            <Reveal variant="right" className="showcase-copy">
              <span className="section-tag">Mode 01 • City Rides</span>
              <h3>Instant Bike, Auto &amp; Cab Pickups in Seconds.</h3>
              <p>
                Open Rovido, drop your pin, and watch nearby verified Captains match in real time
                with live GPS compass tracking and zero clutter.
              </p>
              <div className="micro-points">
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> 2-Stage nearby Captain dispatch with
                  live arrival tracking
                </div>
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> 4-Digit Start PIN before every trip
                  begins
                </div>
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> Direct Cash or UPI settlement on drop
                </div>
              </div>
              <button className="btn btn-navy" onClick={() => onNavigate('/support')}>
                Get Started <ArrowRight size={16} />
              </button>
            </Reveal>
          </div>

          {/* Row 2: Rovido Travels (Copy from LEFT, Image from RIGHT) */}
          <div className="showcase-row">
            <Reveal variant="left" className="showcase-copy">
              <span className="section-tag" style={{ background: '#ECFDF5', color: '#047857' }}>
                Mode 02 • Rovido Travels
              </span>
              <h3>Verified Outstation Cars &amp; Local Rentals Near You.</h3>
              <p>
                Explore AC 4, 5 &amp; 7-seater SUVs and Electric EVs within 50 km of your pickup
                city — ranked by availability and authentic read-only customer reviews.
              </p>
              <div className="micro-points">
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> One-Way drops, Multi-Day Round Trips
                  &amp; Wedding/Local packages
                </div>
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> Real car photo galleries, live busy
                  calendar &amp; direct driver chat
                </div>
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> Top-rated verified drivers always rise
                  to the top
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => onNavigate('/partner')}>
                List Your Travel Fleet <ArrowRight size={16} />
              </button>
            </Reveal>

            <Reveal variant="right" className="showcase-visual">
              <img
                src="/illustrations/slide2_travel.jpg"
                alt="Rovido Outstation Travels"
                className="showcase-img"
              />
              <span className="showcase-badge-pill">
                <MapPin size={14} color="#059669" /> 50 km Smart City Fleet
              </span>
              <img src="/vehicles/car.png" alt="Car" className="showcase-pop-vehicle" />
            </Reveal>
          </div>

          {/* Row 3: Quick Share Carpool (Image from LEFT, Copy from RIGHT) */}
          <div className="showcase-row">
            <Reveal variant="left" className="showcase-visual">
              <img
                src="/illustrations/slide3_share.jpg"
                alt="Rovido Quick Share Carpool"
                className="showcase-img"
              />
              <span className="showcase-badge-pill">
                <ShieldCheck size={14} color="#4F46E5" /> 2021+ Cars • Live Selfie Verified
              </span>
              <img src="/vehicles/auto.png" alt="Auto" className="showcase-pop-vehicle" />
            </Reveal>

            <Reveal variant="right" className="showcase-copy">
              <span className="section-tag" style={{ background: '#EEF2FF', color: '#4338CA' }}>
                Mode 03 • Quick Share
              </span>
              <h3>Safe Intercity Carpooling with Verified Hosts.</h3>
              <p>
                Heading to Raipur, Bilaspur, Indore, or anywhere across India? Book a verified
                shared seat or offer empty seats in your modern car with 4-digit OTP boarding.
              </p>
              <div className="micro-points">
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> Strict 2021+ vehicle &amp; 2+ airbags
                  safety policy
                </div>
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> Fresh live camera selfie check before
                  every hosted ride
                </div>
                <div className="micro-point">
                  <CheckCircle2 size={18} color="#059669" /> Instant in-app Host ↔ Passenger chat
                  &amp; flexible cancel
                </div>
              </div>
              <button className="btn btn-outline" onClick={() => onNavigate('/safety')}>
                Explore Safety Rules <ArrowRight size={16} />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== LIGHT 3D SAFETY PILLARS ==================== */}
      <section className="section section-warm">
        <div className="container">
          <Reveal variant="up" className="section-head">
            <span className="section-tag">Rovido Safe+</span>
            <h2>Safety Engineered Into Every Kilometer.</h2>
            <p>
              Built from day one to protect both passengers and drivers across India’s highways and
              city streets.
            </p>
          </Reveal>

          <div className="cards-4">
            <Reveal variant="left" delay="delay-1" className="card-3d">
              <div className="icon-box" style={{ background: '#ECFDF5', color: '#059669' }}>
                <ShieldCheck size={24} />
              </div>
              <h3>Document KYC</h3>
              <p>Aadhaar, PAN, Driving License &amp; RC Book reviewed before activation.</p>
            </Reveal>

            <Reveal variant="up" delay="delay-2" className="card-3d">
              <div className="icon-box" style={{ background: '#FFF3EB', color: '#FF6B00' }}>
                <MapPin size={24} />
              </div>
              <h3>1-Tap SOS Guard</h3>
              <p>Share live Google Maps pin &amp; route with family or dial 112 in one tap.</p>
            </Reveal>

            <Reveal variant="up" delay="delay-3" className="card-3d">
              <div className="icon-box" style={{ background: '#EEF2FF', color: '#4F46E5' }}>
                <BellRing size={24} />
              </div>
              <h3>Lock-Screen Alerts</h3>
              <p>High-priority FCM push notifications keep you updated even when screen is locked.</p>
            </Reveal>

            <Reveal variant="right" delay="delay-4" className="card-3d">
              <div className="icon-box" style={{ background: '#FEF9C3', color: '#CA8A04' }}>
                <Star size={24} />
              </div>
              <h3>Tamper-Proof Reviews</h3>
              <p>Permanent read-only ratings so authentic top-rated drivers always shine.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== PARTNER SPLIT (SLIDE FROM LEFT & RIGHT) ==================== */}
      <section className="section">
        <div className="container">
          <Reveal variant="up" className="section-head">
            <span className="section-tag">Rovido Rider App</span>
            <h2>Earn on Your Own Terms.</h2>
            <p>Two dedicated partner modes inside one clean app — zero confusion, full control.</p>
          </Reveal>

          <div className="cards-2">
            <Reveal variant="left" className="partner-card yellow-tint">
              <span className="section-tag" style={{ background: '#FFFFFF', color: '#0F172A' }}>
                City Captains
              </span>
              <h3 style={{ fontSize: 25, margin: '8px 0 10px', fontWeight: 800 }}>
                Ride Bike, Auto or Cab Daily
              </h3>
              <p style={{ color: '#475569', margin: '0 0 22px', fontSize: 15 }}>
                Switch online anytime, receive nearby Geohash ride requests instantly, and keep 100%
                of long-pickup fuel bonuses.
              </p>
              <button className="btn btn-navy" onClick={() => onNavigate('/partner')}>
                Join as Captain <ArrowRight size={16} />
              </button>
            </Reveal>

            <Reveal variant="right" className="partner-card orange-tint">
              <span className="section-tag" style={{ background: '#FFFFFF', color: '#EA580C' }}>
                Travel Car Owners &amp; Agencies
              </span>
              <h3 style={{ fontSize: 25, margin: '8px 0 10px', fontWeight: 800 }}>
                Grow Your Outstation Fleet
              </h3>
              <p style={{ color: '#475569', margin: '0 0 22px', fontSize: 15 }}>
                List multiple cars under one account, manage per-plate busy calendars, and auto-sync
                live city GPS for return-trip bookings.
              </p>
              <button className="btn btn-primary" onClick={() => onNavigate('/partner')}>
                Register Travel Cars <ArrowRight size={16} />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== DOWNLOAD CTA BANNER ==================== */}
      <section className="section section-warm">
        <div className="container">
          <Reveal variant="scale" className="download-cta-box">
            <div>
              <span className="section-tag">Ready to Ride?</span>
              <h2 style={{ margin: '6px 0 8px', fontSize: 32, fontWeight: 800, color: '#0F172A' }}>
                Experience Rovido on Android Today.
              </h2>
              <p style={{ margin: 0, color: '#475569', maxWidth: 540 }}>
                Download Rovido Customer for rides, travels &amp; carpools — or Rovido Rider to
                start earning as a verified partner.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button className="btn btn-primary" onClick={() => onNavigate('/support')}>
                <Smartphone size={17} /> Get Rovido Customer
              </button>
              <button className="btn btn-navy" onClick={() => onNavigate('/partner')}>
                Get Rovido Rider
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== LIVE 2-WAY SUPABASE REVIEWS ==================== */}
      <ReviewsSection />

      {/* ==================== FAQ ==================== */}
      <section className="section">
        <div className="container">
          <Reveal variant="up" className="section-head">
            <span className="section-tag">Quick Answers</span>
            <h2>Frequently Asked Questions</h2>
          </Reveal>

          <Reveal variant="up" className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`faq-item ${isOpen ? 'open' : ''}`} key={idx}>
                  <button
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0,
                        color: isOpen ? '#FF6B00' : '#64748B',
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-body">{item.a}</div>}
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>
    </>
  );
}
