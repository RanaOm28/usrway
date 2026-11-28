export function openContactForm(industry = '') {
  window.dispatchEvent(
    new CustomEvent('usrway-open-contact', {
      detail: { industry },
    })
  )
}
