import React, { useEffect, useState } from 'react';
import { CheckCircle2, Globe, Send, Smartphone, Star } from 'lucide-react';
import {
  fetchLiveRovidoReviews,
  LiveRovidoReview,
  submitWebRovidoReview,
} from '../lib/supabaseReviews';

export function ReviewsSection() {
  const [reviews, setReviews] = useState<LiveRovidoReview[]>([]);
  const [avgRating, setAvgRating] = useState<number>(4.9);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadReviews = async () => {
    const res = await fetchLiveRovidoReviews();
    setReviews(res.reviews);
    setAvgRating(res.avgRating);
    setTotalCount(res.totalCount);
    setLoading(false);
  };

  useEffect(() => {
    void loadReviews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim() || submitting) return;
    setSubmitting(true);
    setErrorMsg(null);
    const res = await submitWebRovidoReview({ name, rating, comment });
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.error || 'Could not submit review right now. Please try again.');
      return;
    }
    setSubmittedOk(true);
    setName('');
    setComment('');
    setRating(5);
    await loadReviews();
  };

  return (
    <section className="section section-warm" id="reviews">
      <div className="container">
        <div className="section-head">
          <span className="section-tag">Live Synced With Rovido App</span>
          <h2>Real Customer Reviews</h2>
          <p>
            Every rating here is synced live with our Supabase database — reviews from the Rovido
            Android App &amp; Website count together in real time.
          </p>
        </div>

        {/* Live Summary Strip */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            background: '#FFFFFF',
            borderRadius: 24,
            padding: '22px 28px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 14px 36px rgba(15, 23, 42, 0.05)',
            marginBottom: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 18,
                background: '#FFD800',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: 22,
                color: '#0F172A',
              }}
            >
              {avgRating.toFixed(1)}
            </div>
            <div>
              <div style={{ display: 'flex', gap: 3, marginBottom: 4 }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={18}
                    fill={s <= Math.round(avgRating) ? '#F59E0B' : 'none'}
                    color="#F59E0B"
                  />
                ))}
              </div>
              <div style={{ fontWeight: 800, color: '#0F172A', fontSize: 15 }}>
                {loading
                  ? 'Syncing live ratings...'
                  : `${totalCount} Verified ${totalCount === 1 ? 'Review' : 'Reviews'} (App + Web)`}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#ECFDF5',
              color: '#047857',
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            <CheckCircle2 size={16} /> Tamper-Proof Live Database
          </div>
        </div>

        {/* Reviews Grid + Write Review Form */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 22,
            alignItems: 'start',
          }}
        >
          {/* Left: Live Reviews List */}
          <div style={{ display: 'grid', gap: 16 }}>
            {loading ? (
              <div className="card-3d" style={{ padding: 24, color: '#64748B' }}>
                Loading verified reviews from Rovido database...
              </div>
            ) : reviews.length === 0 ? (
              <div className="card-3d" style={{ padding: 24, color: '#64748B' }}>
                Be the first to leave a verified review for Rovido!
              </div>
            ) : (
              reviews.slice(0, 6).map((rev) => (
                <div
                  key={rev.id}
                  className="card-3d"
                  style={{
                    padding: 20,
                    background: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, color: '#0F172A', fontSize: 15 }}>
                        {rev.customerName}
                      </div>
                      <div style={{ fontSize: 12, color: '#64748B' }}>{rev.dateLabel}</div>
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 11.5,
                        fontWeight: 800,
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: rev.source === 'APP' ? '#FEF3C7' : '#EFF6FF',
                        color: rev.source === 'APP' ? '#92400E' : '#1D4ED8',
                      }}
                    >
                      {rev.source === 'APP' ? <Smartphone size={12} /> : <Globe size={12} />}
                      {rev.source === 'APP' ? 'App Verified' : 'Website Verified'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 2 }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={15}
                        fill={s <= rev.rating ? '#F59E0B' : 'none'}
                        color="#F59E0B"
                      />
                    ))}
                  </div>

                  <p style={{ margin: 0, color: '#334155', fontSize: 14, lineHeight: 1.55 }}>
                    “{rev.comment}”
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Right: Submit a Live Review Form */}
          <div
            className="card-3d"
            style={{
              padding: 26,
              background: '#FFFFFF',
              border: '1.5px solid #FDE047',
            }}
          >
            <h3 style={{ margin: '0 0 6px', fontSize: 21, fontWeight: 800, color: '#0F172A' }}>
              Share Your Rovido Experience
            </h3>
            <p style={{ margin: '0 0 18px', fontSize: 13.5, color: '#64748B' }}>
              Your review is saved directly to Rovido’s shared database and counts across both the
              website &amp; mobile app.
            </p>

            {submittedOk ? (
              <div className="success-banner" style={{ marginBottom: 14 }}>
                <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Thank you! Your verified review is now live and synced with the Rovido App.
              </div>
            ) : null}

            {errorMsg ? (
              <div
                style={{
                  background: '#FEF2F2',
                  color: '#DC2626',
                  border: '1px solid #FECACA',
                  borderRadius: 12,
                  padding: '10px 14px',
                  fontSize: 13,
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                {errorMsg}
              </div>
            ) : null}

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="field">
                <label>Your Rating</label>
                <div style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setRating(s)}
                      aria-label={`Rate ${s} stars`}
                      style={{
                        background: s <= rating ? '#FEF3C7' : '#F8FAFC',
                        border: s <= rating ? '1.5px solid #F59E0B' : '1px solid #E2E8F0',
                        borderRadius: 12,
                        padding: '8px 10px',
                        cursor: 'pointer',
                      }}
                    >
                      <Star
                        size={20}
                        fill={s <= rating ? '#F59E0B' : 'none'}
                        color="#F59E0B"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label>Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Your Review *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="How was your City Ride, Outstation Travel, or Quick Share trip?"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
                style={{ justifyContent: 'center', opacity: submitting ? 0.7 : 1 }}
              >
                <Send size={16} /> {submitting ? 'Publishing Review...' : 'Publish Verified Review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
