// Where a visitor came from, captured once per session so the inquiry email can
// show the entry point instead of only the page the form happened to sit on.

const LANDING_KEY = 'hb_landing';
const REFERRER_KEY = 'hb_referrer';

function read(key) {
  try {
    return window.sessionStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

function write(key, value) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Private mode can block storage; source tracking is best-effort only.
  }
}

// Records the first page of the session. Called from Layout on every route so
// the value is set before the visitor reaches the inquiry form.
export function recordLanding() {
  if (typeof window === 'undefined') return;

  if (!read(LANDING_KEY)) {
    write(LANDING_KEY, window.location.pathname + window.location.search);
  }

  if (!read(REFERRER_KEY)) {
    write(REFERRER_KEY, document.referrer || '');
  }
}

function describeReferrer() {
  const raw = read(REFERRER_KEY) || document.referrer || '';
  if (!raw) return 'direct';

  try {
    const from = new URL(raw).hostname.replace(/^www\./, '');
    const self = window.location.hostname.replace(/^www\./, '');
    if (from === self) return 'internal';
    return raw.slice(0, 240);
  } catch {
    return 'direct';
  }
}

// Returns the three labels FormSubmit will render in the inquiry email.
export function getSourceFields(productId) {
  if (typeof window === 'undefined') {
    return { Referrer: 'server', 'Landing Page': '—', Product: productId || '—' };
  }

  const landing =
    read(LANDING_KEY) || window.location.pathname + window.location.search;

  let product = productId || '';
  if (!product) {
    const match = landing.match(/\/products\/([^/?#]+)/);
    if (match) product = match[1];
  }

  return {
    Referrer: describeReferrer(),
    'Landing Page': landing,
    Product: product || '—',
  };
}
