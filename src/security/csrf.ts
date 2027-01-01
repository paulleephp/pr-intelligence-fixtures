// Compares a made-up CSRF token from a form with the one stored for the session.
export const csrfTokensMatch = (formToken: string, sessionToken: string): boolean =>
  formToken.length > 0 && formToken === sessionToken
