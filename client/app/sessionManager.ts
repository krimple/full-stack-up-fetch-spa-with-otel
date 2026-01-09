import { RandomIdGenerator } from '@opentelemetry/sdk-trace-base';

const SESSION_ID_KEY = 'honeycomb.session.id';
const LAST_ACTIVITY_KEY = 'honeycomb.session.lastActivity';
const SESSION_TIMEOUT_MS = 4 * 60 * 60 * 1000; // 4 hours in milliseconds

const idGenerator = new RandomIdGenerator();

function generateSessionId(): string {
  return idGenerator.generateTraceId();
}

export function getSessionId(): string {
  const now = Date.now();
  const storedSessionId = sessionStorage.getItem(SESSION_ID_KEY);
  const lastActivity = sessionStorage.getItem(LAST_ACTIVITY_KEY);

  if (storedSessionId && lastActivity) {
    const timeSinceLastActivity = now - parseInt(lastActivity, 10);

    if (timeSinceLastActivity < SESSION_TIMEOUT_MS) {
      // Session is still valid, update last activity time
      sessionStorage.setItem(LAST_ACTIVITY_KEY, now.toString());
      return storedSessionId;
    } else {
      // Session has expired, clear it
      sessionStorage.removeItem(SESSION_ID_KEY);
      sessionStorage.removeItem(LAST_ACTIVITY_KEY);
    }
  }

  // Create new session
  const newSessionId = generateSessionId();
  sessionStorage.setItem(SESSION_ID_KEY, newSessionId);
  sessionStorage.setItem(LAST_ACTIVITY_KEY, now.toString());
  return newSessionId;
}
