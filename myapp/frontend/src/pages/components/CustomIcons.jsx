import * as React from 'react';

export function GoogleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...props}>
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.79-.07-1.54-.2-2.27H12v4.3h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.33 2.98-7.55Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.24-2.5c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.58A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.41 13.91A6.0 6.0 0 0 1 6.41 8.3V5.72H3.07a10 10 0 0 0 0 16.38l3.34-2.59Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.08c1.47 0 2.8.5 3.84 1.49l2.87-2.87A9.99 9.99 0 0 0 3.07 5.72l3.34 2.58c.79-2.36 2.99-4.12 5.59-4.12Z"
      />
    </svg>
  );
}

export function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...props}>
      <path
        fill="#1877F2"
        d="M13.5 22v-9h3l.45-3.5H13.5V4.66c0-1.01.28-1.7 1.73-1.7h1.85V.15c-.32-.04-1.42-.14-2.7-.14-2.67 0-4.5 1.63-4.5 4.63V9.5H6v3.5h3.38V22h4.12Z"
      />
    </svg>
  );
}

export function SitemarkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" {...props}>
      <path fill="currentColor" d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.18 7 3.89v8.86l-7 3.89-7-3.89V8.07l7-3.89Z" />
    </svg>
  );
}
