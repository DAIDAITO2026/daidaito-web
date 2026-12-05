/**
 * Phase 2 endpoint (Prompt 2): validate, verify Turnstile, insert into Supabase `enquiries`
 * with SUPABASE_SERVICE_ROLE_KEY, notify NOTIFY_EMAIL_TO.
 * Until then it refuses requests so nothing is stored outside the agreed backend.
 */
export default async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  return new Response(
    JSON.stringify({ error: 'Enquiry endpoint not configured. Forms currently use Netlify Forms.' }),
    { status: 501, headers: { 'content-type': 'application/json' } },
  );
};
