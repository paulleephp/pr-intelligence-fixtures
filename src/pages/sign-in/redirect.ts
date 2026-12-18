// Made-up fixture code for PR Intelligence manual checks.

/** Sends the user on after they sign in. */
export const redirectAfterSignIn = (): void => {
  const next = new URLSearchParams(window.location.search).get('next')
  console.debug('sign-in complete', { next })
  window.location.href = next ?? '/dashboard'
}
