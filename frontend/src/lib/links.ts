/**
 * Build a Gmail compose deep link with the recipient pre-filled.
 * Opens Gmail's compose window in the browser (user must be signed in).
 */
export function gmailComposeUrl(email: string): string {
  const to = encodeURIComponent(email.trim());
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}`;
}
