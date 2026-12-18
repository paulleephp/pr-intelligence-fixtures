// Made-up fixture code for PR Intelligence manual checks.

/** Sends the shopper on after checkout. */
export const redirectAfterCheckout = (): void => {
  const next = new URLSearchParams(window.location.search).get('next')
  console.debug('checkout complete', { next })
  window.location.href = next ?? '/dashboard'
}
