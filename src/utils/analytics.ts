import { AppState, QuizResult } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env
  .VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY as string | undefined;

const isDev = import.meta.env.DEV;

function getCidFromSession(): string {
  return sessionStorage.getItem('satrack_cid') || 'unknown';
}

function getRestBase(): string {
  if (!SUPABASE_URL) throw new Error('Missing VITE_SUPABASE_URL');
  return `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1`;
}

function getHeaders(prefer?: string): HeadersInit {
  if (!SUPABASE_ANON_KEY) throw new Error('Missing VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY');

  const h: Record<string, string> = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
  };

  if (prefer) h.Prefer = prefer;
  return h;
}

async function upsertCustomer(cid: string) {
  // Crea un customer mínimo si no existe (esto evita fallos por FK)
  // Upsert por PK cid: /customers?on_conflict=cid  + Prefer: resolution=merge-duplicates
  const base = getRestBase();
  const url = `${base}/customers?on_conflict=cid`;

  const payload = [
    {
      cid,
      last_seen_at: new Date().toISOString(),
    },
  ];

  const res = await fetch(url, {
    method: 'POST',
    headers: getHeaders('resolution=merge-duplicates,return=minimal'),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`upsertCustomer failed (${res.status}): ${txt}`);
  }
}

async function insertRow(table: string, row: Record<string, any>) {
  const base = getRestBase();
  const url = `${base}/${table}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: getHeaders('return=minimal'),
    body: JSON.stringify([row]), // PostgREST espera array
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`insert ${table} failed (${res.status}): ${txt}`);
  }
}

/**
 * trackEvent: registra cualquier evento (page_view, start_quiz, complete_quiz, etc.)
 */
export async function trackEvent(eventName: string, props: Record<string, any> = {}) {
  // Si no hay env vars, no rompas la app: solo no trackees.
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return;

  const cid = getCidFromSession();

  try {
    await upsertCustomer(cid);

    await insertRow('experiment_events', {
      cid,
      event_name: eventName,
      props,
      page_url: window.location.href,
      referrer: document.referrer || null,
      user_agent: navigator.userAgent,
    });
  } catch (e) {
    if (isDev) console.warn('[trackEvent] failed', e);
  }
}

/**
 * submitQuiz: guarda el resultado final en benchmark_responses
 * (App.tsx en tu zip lo llama como submitQuiz(state, quizResult))
 */
export async function submitQuiz(state: AppState, result: QuizResult) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return;

  const cid = state.cid || getCidFromSession();

  try {
    await upsertCustomer(cid);

    await insertRow('benchmark_responses', {
      cid,
      answers: state.answers,
      score: result.score,
      profile: result.profile,
      language: state.language,
    });
  } catch (e) {
    if (isDev) console.warn('[submitQuiz] failed', e);
  }
}
