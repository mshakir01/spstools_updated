/* One list of security headers, used by the test server and every host. */
const csp = {
  'default-src': "'none'",
  'script-src': "'self'", // no inline scripts, so injected code cannot run
  'style-src': "'self'",
  'img-src': "'self'",
  'font-src': "'self'",
  'connect-src': "'self'",
  'form-action': "'self'",
  'base-uri': "'none'",
  'frame-ancestors': "'none'", // other sites cannot show this one in a frame
  'upgrade-insecure-requests': '',
};

export const securityHeaders = {
  'Content-Security-Policy': Object.entries(csp).map(([k, v]) => `${k} ${v}`.trim()).join('; '),
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};
