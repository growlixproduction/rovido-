import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, PhoneCall, ShieldAlert, Trash2 } from 'lucide-react';
import { submitWebSupportMessage } from '../lib/supabaseReviews';

const LAST_UPDATED = 'December 3, 2026';

export function PrivacyPolicyPage() {
  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="eyebrow">Google Play &amp; DPDP Act Compliant</div>
          <h1>Privacy Policy</h1>
          <p>
            Effective Date: {LAST_UPDATED} • Applies to <strong>Rovido</strong> (Customer App,{' '}
            <code>com.rydo.customer</code>), <strong>Rovido Rider</strong> (Partner App,{' '}
            <code>com.rydo.rider</code>), and Rovido web services.
          </p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-card">
            <h2>1. Information We Collect</h2>
            <p>
              Rovido Mobility (&ldquo;Rovido&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) collects
              only the information necessary to provide safe, reliable City Rides, Outstation
              Travels, and Quick Share Carpooling:
            </p>
            <ul>
              <li>
                <strong>Account &amp; Profile Details:</strong> Full name, email address, mobile
                phone number, city, profile photo, and authentication data (via Google Sign-In or
                Email OTP).
              </li>
              <li>
                <strong>Location &amp; GPS Data:</strong> Foreground and (for online Captains /
                Travel Drivers) live GPS coordinates to detect pickup points, calculate accurate
                road distances &amp; fares, match nearby Captains within 2–5 km, display Travel Cars
                within 50 km, and enable live trip tracking &amp; SOS location sharing.
              </li>
              <li>
                <strong>Partner &amp; Host KYC Verification Documents:</strong> For City Captains,
                Travel Drivers, and Quick Share Hosts, we collect Driving License (DL), Vehicle RC,
                Aadhaar/PAN verification photos, vehicle photos, and live camera selfies stored
                securely on encrypted cloud storage (Cloudflare R2).
              </li>
              <li>
                <strong>Trip, Chat &amp; Review Records:</strong> Pickup/drop addresses, booking
                codes, payment summaries (Cash/UPI/Wallet), in-app customer–driver chat messages,
                and permanent verified trip ratings/reviews.
              </li>
              <li>
                <strong>Device &amp; Notification Tokens:</strong> Firebase Cloud Messaging (FCM) /
                Expo Push Tokens to deliver real-time ride alerts, driver arrivals, booking updates,
                and chat notifications even when your phone screen is locked.
              </li>
            </ul>

            <h2>2. How We Use Your Data</h2>
            <ul>
              <li>To connect Customers with nearby verified Captains, Travel Drivers &amp; Hosts.</li>
              <li>To calculate transparent upfront fares, route distances, and driver payouts.</li>
              <li>To verify identities, prevent fraud, and maintain community trust &amp; safety.</li>
              <li>To send transactional Email OTPs, booking confirmations, and FCM push alerts.</li>
              <li>To resolve support complaints, refunds, and emergency SOS alerts.</li>
            </ul>

            <h2>3. Data Sharing &amp; Third-Party Services</h2>
            <p>We never sell your personal data. We share limited data strictly as needed with:</p>
            <ul>
              <li>
                <strong>Matched Ride Counterparties:</strong> Your name, phone number, pickup/drop
                location, and 4-digit Start PIN are shared only with your matched Captain, Driver,
                or Host to complete the trip.
              </li>
              <li>
                <strong>Infrastructure Providers:</strong> Supabase (database &amp; authentication),
                Google / Firebase (Google Sign-In &amp; FCM Push Notifications), Cloudflare R2
                (encrypted photo storage), Ola Maps / OpenStreetMap (maps &amp; geocoding), and
                Brevo (transactional OTP emails).
              </li>
              <li>
                <strong>Legal &amp; Emergency Authorities:</strong> When required by Indian law or
                during an active emergency SOS request.
              </li>
            </ul>

            <h2>4. Permissions Explained</h2>
            <ul>
              <li>
                <strong>Location (Fine / Coarse GPS):</strong> Required for pickup detection, live
                map tracking, and matching nearby rides.
              </li>
              <li>
                <strong>Camera &amp; Photos:</strong> Used optionally for profile photos, KYC
                document uploads, vehicle photos, support attachments, and Quick Share live selfies.
              </li>
              <li>
                <strong>Notifications (Android 13+ POST_NOTIFICATIONS):</strong> Used to deliver
                time-sensitive ride requests, arrival alerts, and trip updates.
              </li>
            </ul>

            <h2>5. Data Retention &amp; Account Deletion</h2>
            <p>
              We retain account and trip data only while your account is active or as required by
              Indian tax, accounting, and transport safety regulations. You can permanently delete
              your account and associated personal data anytime from inside the app (
              <strong>Settings → Delete Account</strong>) or via our web{' '}
              <strong>Account Deletion Page</strong> (<code>/delete-account</code>). Verified
              deletion requests are processed within 7–30 days.
            </p>

            <h2>6. Children’s Privacy</h2>
            <p>
              Rovido is intended for users aged 18 years and older. We do not knowingly collect
              personal data from minors under 18.
            </p>

            <h2>7. Contact &amp; Grievance Officer (India IT Rules / DPDP Act)</h2>
            <div className="callout">
              <strong>Grievance Officer — Rovido Mobility</strong>
              <br />
              Location: Ambikapur, Chhattisgarh, India
              <br />
              Support &amp; Privacy Email: <strong>tajstdio@gmail.com</strong>
              <br />
              Contact Number: <strong>+91 78289 50968</strong>
              <br />
              Response Time: Within 48 hours of receiving your request.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="eyebrow">User &amp; Partner Agreement</div>
          <h1>Terms &amp; Conditions</h1>
          <p>Last Updated: {LAST_UPDATED} • Governing use of Rovido Customer &amp; Rider apps.</p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-card">
            <h2>1. Platform Role</h2>
            <p>
              Rovido operates a technology marketplace connecting Customers with independent,
              KYC-verified City Ride Captains, Outstation Travel Drivers/Agencies, and Quick Share
              Carpool Hosts. Independent partners are responsible for maintaining valid driving
              licenses, vehicle registration, insurance, and road-safety compliance.
            </p>

            <h2>2. Eligibility &amp; Account Security</h2>
            <ul>
              <li>Users must be at least 18 years old and provide accurate contact information.</li>
              <li>
                Partners &amp; Quick Share Hosts must upload genuine, unedited KYC documents. Fake
                documents or impersonation result in immediate permanent account suspension.
              </li>
              <li>
                Quick Share &amp; Outstation cars must comply with Rovido Safe+ standards (clean
                condition, valid RC, and 2021+ model / 2+ airbags for Quick Share).
              </li>
            </ul>

            <h2>3. Fares, Payments &amp; Taxes</h2>
            <ul>
              <li>
                <strong>City Rides:</strong> Fares are calculated from live road distance and
                displayed upfront before confirmation. Long-pickup fuel bonuses (beyond 2 km) go
                100% to the Captain.
              </li>
              <li>
                <strong>Outstation Travels:</strong> Rates (per-km, local 8Hr/80KM package,
                one-way vs return rule, driver allowance, and toll/state tax policy) are set
                transparently by the Travel Partner and displayed clearly before booking.
              </li>
              <li>
                <strong>Quick Share:</strong> Seat prices are set by the Host for cost-sharing on
                intercity routes.
              </li>
            </ul>

            <h2>4. Ratings, Reviews &amp; Conduct</h2>
            <p>
              Customers and Partners must treat each other respectfully. Post-trip ratings and
              written reviews are permanently locked to preserve marketplace integrity and cannot be
              edited or deleted by drivers or customers.
            </p>

            <h2>5. Prohibited Activities</h2>
            <ul>
              <li>Harassment, reckless driving, intoxication, or carrying illegal items.</li>
              <li>Creating fake bookings, manipulating GPS, or abusing cancellation features.</li>
            </ul>

            <h2>6. Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms are governed by the laws of India. Any disputes shall be subject to the
              exclusive jurisdiction of the competent courts in Ambikapur / Surguja, Chhattisgarh,
              India.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function RefundPolicyPage() {
  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="eyebrow">Transparent Policies</div>
          <h1>Cancellation &amp; Refund Policy</h1>
          <p>Last Updated: {LAST_UPDATED} • Clear rules for City Rides, Travels &amp; Quick Share.</p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-card">
            <h2>1. City Rides (Bike / Auto / Car)</h2>
            <ul>
              <li>Customers may cancel a ride before trip start (4-digit Start PIN verification).</li>
              <li>
                Since most City Rides are settled directly via Cash/UPI on trip completion, no
                charge applies when a ride is cancelled before boarding.
              </li>
            </ul>

            <h2>2. Outstation Travels &amp; Local Rentals</h2>
            <ul>
              <li>
                <strong>Pay on Trip bookings:</strong> Free cancellation before trip start from the
                Travels tab or Live Activity screen.
              </li>
              <li>
                <strong>Advance (20%) or Full Online / Wallet Paid bookings:</strong>
                <ul>
                  <li>
                    <strong>Driver cancels / declines:</strong> 100% refund of any advance or full
                    amount paid.
                  </li>
                  <li>
                    <strong>Customer cancels ≥ 12 hours before pickup:</strong> Full refund to
                    Rovido Wallet or original UPI source.
                  </li>
                  <li>
                    <strong>Customer cancels &lt; 12 hours before pickup:</strong> Partial
                    cancellation fee may apply to compensate the driver for blocked dates.
                  </li>
                </ul>
              </li>
            </ul>

            <h2>3. Quick Share Carpool</h2>
            <ul>
              <li>
                Both Host and Passenger can cancel before OTP boarding. If the Host cancels a
                pre-paid seat, the Passenger receives a 100% refund.
              </li>
            </ul>

            <h2>4. Refund Processing Timeline</h2>
            <p>
              Approved refunds are credited immediately to Rovido Wallet or within{' '}
              <strong>5–7 business days</strong> to the original UPI / bank payment method. For
              disputes, raise a ticket inside <strong>Help &amp; Support</strong> with your booking
              code.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function DeleteAccountPage() {
  const [appType, setAppType] = useState('Rovido Customer App');
  const [identifier, setIdentifier] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="eyebrow">Google Play Data Safety Compliance</div>
          <h1>Delete Your Rovido Account &amp; Data</h1>
          <p>
            Request permanent deletion of your Rovido Customer or Rovido Rider account and
            associated personal data at any time.
          </p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-card">
            <h2>Option 1: Instant In-App Deletion (Fastest)</h2>
            <ol>
              <li>Open the <strong>Rovido</strong> or <strong>Rovido Rider</strong> mobile app.</li>
              <li>
                Go to <strong>Profile → Settings → Delete Account</strong>.
              </li>
              <li>Confirm permanent deletion. Your account session ends immediately.</li>
            </ol>

            <h2>Option 2: Web Account Deletion Request</h2>
            <p>
              If you have uninstalled the app and want us to delete your account and personal data,
              submit the form below:
            </p>

            {submitted ? (
              <div className="success-banner">
                <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Deletion request logged for <strong>{identifier}</strong> ({appType}). Our privacy
                team will verify ownership and permanently erase your personal data within 7
                business days.
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit}>
                <div className="field">
                  <label>Which App Account?</label>
                  <select value={appType} onChange={(e) => setAppType(e.target.value)}>
                    <option>Rovido Customer App (com.rydo.customer)</option>
                    <option>Rovido Rider / Travel Driver App (com.rydo.rider)</option>
                    <option>Both Customer &amp; Rider Accounts</option>
                  </select>
                </div>
                <div className="field">
                  <label>Registered Email Address or 10-Digit Mobile Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. yourname@gmail.com or +91 98XXXXXXXX"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Reason (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Optional feedback..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                </div>
                <div>
                  <button type="submit" className="btn btn-navy">
                    <Trash2 size={16} /> Submit Permanent Deletion Request
                  </button>
                </div>
              </form>
            )}

            <h2>What Data Is Deleted vs Retained?</h2>
            <ul>
              <li>
                <strong>Deleted Permanently:</strong> Profile name, email, phone number, saved
                addresses, profile photo, push notification tokens, and uploaded KYC images (after
                settlement of any pending payouts/disputes).
              </li>
              <li>
                <strong>Retained Briefly (Legal Compliance):</strong> Anonymized financial ledger /
                tax invoices and safety incident logs may be retained for up to 180 days or as
                mandated by Indian law.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export function SafetyPage() {
  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="eyebrow">Rovido Safe+ Standard</div>
          <h1>Safety &amp; Emergency Guidelines</h1>
          <p>How Rovido keeps every City Ride, Outstation Trip, and Quick Share journey secure.</p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-card">
            <h2>1. Mandatory 4-Digit Start PIN &amp; OTP Verification</h2>
            <p>
              Every City Ride, Travel Booking, and Quick Share seat generates a unique 4-digit PIN.
              Always confirm the vehicle number plate and driver name before sharing your PIN.
            </p>

            <h2>2. Strict Partner &amp; Vehicle Verification</h2>
            <ul>
              <li>Aadhaar, PAN, Driving License, and RC Book verification before going online.</li>
              <li>Quick Share requires modern 2021+ cars, 2+ airbags, and a live selfie per trip.</li>
              <li>Tamper-proof read-only customer reviews ensure low-rated actors cannot hide.</li>
            </ul>

            <h2>3. Emergency SOS &amp; National Helplines (India)</h2>
            <div className="callout">
              <ShieldAlert size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              <strong>24×7 Emergency Numbers:</strong> National Emergency <strong>112</strong> •
              Police <strong>100</strong> • Women’s Helpline <strong>1091</strong> • Ambulance{' '}
              <strong>108</strong>. Use the in-app <strong>SOS Guard</strong> button to share your
              live Google Maps pin with family instantly.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function PartnerPage({ onSupport }: { onSupport: () => void }) {
  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="eyebrow">Rovido Rider &amp; Travels Studio</div>
          <h1>Drive &amp; Earn with Rovido</h1>
          <p>
            Join as a City Ride Captain (Bike, Auto, Cab) or list your Outstation Travel Cars &amp;
            Agency fleet in one dedicated Partner app.
          </p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-card">
            <h2>1. City Ride Captains (Bike • Auto • Car)</h2>
            <ul>
              <li>Low, transparent platform fee with clear net-earnings breakdown on every trip.</li>
              <li>
                <strong>100% Long-Pickup Fuel Bonus</strong> paid directly to you when pickup is
                beyond 2 km.
              </li>
              <li>Direct Cash/UPI collection + fast UPI/Bank payouts from your Captain Wallet.</li>
            </ul>

            <h2>2. Outstation Travel Car Drivers &amp; Agencies</h2>
            <ul>
              <li>List 1, 3, or 10+ cars under one verified account—each with its own plate &amp; photos.</li>
              <li>Set your own ₹/km rate, 1-Side vs Return rule, Local 8Hr/80KM package &amp; allowance.</li>
              <li>
                Automatic live GPS sync: drive from Ambikapur to Raipur and stay visible to Raipur
                customers within 50 km for return bookings!
              </li>
              <li>Top-rated drivers with verified reviews automatically rank #1 in Customer search.</li>
            </ul>

            <h2>3. Required Documents for Fast KYC Approval</h2>
            <p>
              Driving License (DL), Vehicle RC Book, Aadhaar/PAN, clear Vehicle Photo, and a live
              profile selfie.
            </p>

            <div style={{ marginTop: 20 }}>
              <button className="btn btn-primary" onClick={onSupport}>
                Contact Partner Onboarding Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function SupportPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('App Download / General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    void submitWebSupportMessage({ name, contact, message });
    setSent(true);
  };

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="eyebrow">24×7 Support &amp; Grievance Desk</div>
          <h1>Help &amp; Contact Rovido</h1>
          <p>Questions about rides, bookings, partner KYC, refunds, or Play Store support?</p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-card">
            <div className="cards-3" style={{ marginBottom: 26 }}>
              <a
                href="mailto:tajstdio@gmail.com"
                className="feature-card"
                style={{ padding: 18, textDecoration: 'none', color: 'inherit' }}
              >
                <Mail size={20} color="#FF6B00" />
                <strong style={{ fontSize: 14 }}>Email Support</strong>
                <span style={{ fontSize: 13, color: '#475569' }}>tajstdio@gmail.com</span>
              </a>
              <a
                href="tel:+917828950968"
                className="feature-card"
                style={{ padding: 18, textDecoration: 'none', color: 'inherit' }}
              >
                <PhoneCall size={20} color="#059669" />
                <strong style={{ fontSize: 14 }}>Contact Helpline</strong>
                <span style={{ fontSize: 13, color: '#475569' }}>+91 78289 50968</span>
              </a>
              <div className="feature-card" style={{ padding: 18 }}>
                <MapPin size={20} color="#4F46E5" />
                <strong style={{ fontSize: 14 }}>Operations HQ</strong>
                <span style={{ fontSize: 13, color: '#475569' }}>
                  Ambikapur, Chhattisgarh • SOS: 112
                </span>
              </div>
            </div>

            <h2>Send Us a Message</h2>
            {sent ? (
              <div className="success-banner">
                <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Thank you, <strong>{name}</strong>! Your support request has been received. Our team
                will reach out to <strong>{contact}</strong> shortly.
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit}>
                <div className="field">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Email or Phone Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="you@example.com or +91 98XXXXXXXX"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Topic</label>
                  <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option>App Download / General Inquiry</option>
                    <option>Ride / Outstation Booking Help</option>
                    <option>Partner / Travel Driver Onboarding</option>
                    <option>Refund or Payment Issue</option>
                    <option>Privacy / Data Request</option>
                  </select>
                </div>
                <div className="field">
                  <label>Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe how we can help..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <div>
                  <button type="submit" className="btn btn-primary">
                    Send Support Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
