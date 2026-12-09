import { config } from '../data/config.js'

export function initCustomForm() {
  const form = document.getElementById('custom-order-form')
  const feedback = document.getElementById('custom-feedback')
  if (!form || !feedback) return

  form.addEventListener('submit', (e) => {
    e.preventDefault()

    const type = form.elements.type.value
    const qty = form.elements.qty.value.trim()
    const notes = form.elements.notes.value.trim()

    if (config.whatsapp) {
      const message = `Hola M2 Arte Racing, quiero cotizar una personalización:\n\n• Producto: ${type}\n• Cantidad o medida: ${qty}\n• Detalles: ${notes || 'Sin detalles'}`
      window.open(
        `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener',
      )
      feedback.textContent = 'Abriendo WhatsApp con tu solicitud…'
    } else {
      feedback.textContent = `Solicitud recibida para ${type}. Te contactaremos en menos de 24 h.`
    }

    form.reset()
  })
}