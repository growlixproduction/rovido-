/// <reference types="vite/client" />
// Connects Rovido Official Website to the exact same Supabase database as Rovido Customer & Captain Apps.
// Reviews submitted on the website (REV:WEB:*) and in the mobile apps (REV:* / REV:TRV:*) share the same table & live count!

const SUPABASE_URL = (
  import.meta.env.VITE_SUPABASE_URL || 'https://kbkimegjsezmlopyrunv.supabase.co'
).trim();

const SUPABASE_ANON_KEY = (
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtia2ltZWdqc2V6bWxvcHlydW52Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzMzY3NzMsImV4cCI6MjExMDkxMjc3M30.kOBYvNYPsc6fSFHszqfBeDlC1U5JJyfwHqgyZt8FGOs'
).trim();

const SUPABASE_HEADERS: Record<string, string> = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
  'Content-Type': 'application/json',
  'x-client-info': 'rydo-verified-client/v2-9f8a4c2e7b1d',
};

export interface LiveRovidoReview {
  id: string;
  bookingCode: string;
  source: 'APP' | 'WEB';
  customerName: string;
  rating: number;
  comment: string;
  dateLabel: string;
}

export async function fetchLiveRovidoReviews(): Promise<{
  reviews: LiveRovidoReview[];
  avgRating: number;
  totalCount: number;
}> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return { reviews: [], avgRating: 4.9, totalCount: 0 };
  }
  try {
    const res = await fetch(
      SUPABASE_URL +
        '/rest/v1/wallet_transactions?select=id,user_id,amount,title,booking_code,created_at&booking_code=like.REV:*&order=created_at.desc&limit=100',
      { headers: SUPABASE_HEADERS }
    );
    if (!res.ok) return { reviews: [], avgRating: 4.9, totalCount: 0 };
    const rows = (await res.json()) as Array<{
      id: string;
      amount: number;
      title: string;
      booking_code: string;
      created_at?: string;
    }>;

    const reviews: LiveRovidoReview[] = rows.map((r) => {
      const code = String(r.booking_code ?? '');
      const parts = String(r.title ?? '').split('|||');
      const stars = Math.max(1, Math.min(5, Math.round(Number(r.amount ?? 5))));
      const dt = r.created_at
        ? new Date(r.created_at).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })
        : 'Verified';
      return {
        id: String(r.id),
        bookingCode: code.replace(/^REV:(TRV:|WEB:)?/, ''),
        source: code.startsWith('REV:WEB:') ? 'WEB' : 'APP',
        customerName: (parts[0] || 'Rovido Rider').trim(),
        rating: stars,
        comment: (parts[2] || 'Smooth & reliable ride with Rovido!').trim(),
        dateLabel: dt,
      };
    });

    const totalCount = reviews.length;
    const avgRating =
      totalCount > 0
        ? Number((reviews.reduce((sum, item) => sum + item.rating, 0) / totalCount).toFixed(2))
        : 4.9;

    return { reviews, avgRating, totalCount };
  } catch {
    return { reviews: [], avgRating: 4.9, totalCount: 0 };
  }
}

export async function submitWebRovidoReview(input: {
  name: string;
  rating: number;
  comment: string;
}): Promise<{ ok: boolean; error?: string }> {
  const cleanName = input.name.trim() || 'Rovido User';
  const cleanComment = input.comment.trim() || 'Great experience with Rovido!';
  const stars = Math.max(1, Math.min(5, Math.round(input.rating)));
  const code = 'REV:WEB:' + Date.now();

  try {
    const res = await fetch(SUPABASE_URL + '/rest/v1/wallet_transactions', {
      method: 'POST',
      headers: {
        ...SUPABASE_HEADERS,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        user_id: 'rovido-platform',
        type: 'COD_COLLECTED',
        amount: stars,
        title: cleanName + '||||||' + cleanComment,
        booking_code: code,
      }),
    });
    if (!res.ok) {
      const errTxt = await res.text().catch(() => 'Failed to save review');
      return { ok: false, error: errTxt.slice(0, 140) };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function submitWebSupportMessage(input: {
  name: string;
  contact: string;
  message: string;
}): Promise<boolean> {
  try {
    const res = await fetch(SUPABASE_URL + '/rest/v1/wallet_transactions', {
      method: 'POST',
      headers: {
        ...SUPABASE_HEADERS,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        user_id: 'web-support',
        type: 'COD_COLLECTED',
        amount: 0,
        title: JSON.stringify({
          name: input.name.trim(),
          contact: input.contact.trim(),
          message: input.message.trim(),
          createdAt: new Date().toISOString(),
        }),
        booking_code: 'WEB_SUP:' + Date.now(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
