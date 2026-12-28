import { galleryItems } from '../data/gallery.js'

// ===== AJUSTE =====
const SPEED = 40 // píxeles por segundo. Sube el número para que vaya más rápido

const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )

// Una foto con bordes redondeados. La imagen va en absoluto para que el tamaño
// lo decida siempre la tarjeta (y no cambie nada cuando termina de cargar)
function photo(image, extraClasses = '') {
  return `
    <div class="relative overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low ${extraClasses}">
      <img src="${esc(image.src)}" alt="${esc(image.alt)}" loading="lazy" decoding="async"
           draggable="false" onerror="this.remove()"
           class="absolute inset-0 h-full w-full object-cover" />
    </div>`
}

function itemHtml(item) {
  // Dos fotos apiladas: una más baja y otra más alta (flip las intercambia)
  if (item.type === 'pair') {
    const rows = item.flip ? 'grid-rows-[4fr_3fr]' : 'grid-rows-[3fr_4fr]'
    return `
        <div class="grid h-(--gallery-h) aspect-4/5 shrink-0 gap-3 ${rows}">
        ${item.images.map((image) => photo(image)).join('')}
      </div>`
  }

  const ratio = item.type === 'square' ? 'aspect-square' : 'aspect-4/5'
  return photo(item, `h-(--gallery-h) ${ratio} shrink-0`)
}

export function initGallery() {
  const root = document.getElementById('gallery')
  if (!root || galleryItems.length === 0) return

  // Una "tanda" con todas las fotos. Se copia las veces necesarias para que
  // el bucle no tenga huecos, y al llegar al final de la primera vuelve a empezar
  const track = document.createElement('div')
  track.className = 'gallery-track'

  const set = document.createElement('div')
  set.className = 'gallery-set flex shrink-0 gap-3 pr-3'
  set.innerHTML = galleryItems.map(itemHtml).join('')

  track.append(set)
  root.replaceChildren(track)

  let lastSetWidth = 0
  let lastRootWidth = 0

  function build() {
    const setWidth = set.getBoundingClientRect().width
    const rootWidth = root.clientWidth
    if (!setWidth || !rootWidth) return

    // Si no cambió nada, no se toca (así la animación no da saltos)
    if (Math.abs(setWidth - lastSetWidth) < 1 && rootWidth === lastRootWidth) return
    lastSetWidth = setWidth
    lastRootWidth = rootWidth

    track.querySelectorAll('[data-clone]').forEach((node) => node.remove())

    // Con pocas fotos hacen falta más copias para llenar la pantalla
    const copies = Math.ceil(rootWidth / setWidth) + 1
    for (let i = 1; i < copies; i++) {
      const clone = set.cloneNode(true)
      clone.dataset.clone = ''
      clone.setAttribute('aria-hidden', 'true') // los lectores de pantalla no repiten las fotos
      clone.inert = true
      track.append(clone)
    }

    // Velocidad constante, tengas 5 fotos o 50
    root.style.setProperty('--gallery-shift', `-${setWidth}px`)
    root.style.setProperty('--gallery-duration', `${setWidth / SPEED}s`)
  }

  build()

  let frame = 0
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(build)
  })
  observer.observe(root)
  observer.observe(set)
}