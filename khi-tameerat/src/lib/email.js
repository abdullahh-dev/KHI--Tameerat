/**
 * Gmail web compose link with recipient, subject and body pre-filled.
 * Works without a desktop mail client (unlike mailto:), opens in a new tab.
 */
export function gmailComposeUrl({ to, subject = '', body = '' }) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/** Standard mailto: link with subject and body pre-filled. */
export function mailtoUrl({ to, subject = '', body = '' }) {
  const params = new URLSearchParams({ subject, body });
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${to}?${params.toString().replace(/\+/g, '%20')}`;
}
