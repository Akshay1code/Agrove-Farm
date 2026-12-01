// Small, dependency-free API helper for the Forgot Username flow.
// The project has no axios/api-service layer yet, so this uses fetch
// directly and mirrors the response shape already used by the backend's
// error middleware ({ success: false, message }) and controllers
// ({ status: true, ... }).

const runtimeEnv = import.meta.env || {};
const API_BASE = runtimeEnv.VITE_API_BASE_URL || (runtimeEnv.DEV ? 'http://localhost:3000' : 'https://agrove-farm.onrender.com');

/**
 * Looks up a username using the details already collected by the
 * Forgot Username questionnaire.
 *
 * Expected backend contract — POST `${API_BASE}/farm/auth/forgot-username`
 * Request body:  { email, mobileNo }
 * Success (200): { status: true, name, username, nickname?, location? }
 *   nickname/location are real fields on the Users schema — include them
 *   when set, omit/null when not, but never fabricate them.
 * Failure:       { success: false, message }
 */
export async function recoverUsername({ email, mobileNo }) {
  const response = await fetch(`${API_BASE}/farm/auth/forgot-username`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, mobileNo }),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data || data.status === false || data.success === false) {
    const message = data?.message || 'We could not verify your information.';
    throw new Error(message);
  }

  return {
    name: data.name,
    username: data.username,
    nickname: data.nickname || null,
    location: data.location || null,
  };
}
