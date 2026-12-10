import { categories, products } from '../data/products.js'
import {
  findProduct,
  formatPrice,
  getDefaultOption,
  getUnitPrice,
} from './productUtils.js'

// ===== AJUSTE =====
const PAGE_SIZE = 9 // cuántos productos se ven, y cuántos suma cada "Ver más"

// Los chips y las opciones cambian de estilo solos según aria-pressed
const chipClasses =
  'inline-flex items-center justify-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2 font-label text-label-lg text-light-on-surface transition-colors hover:border-light-on-surface aria-pressed:border-light-on-surface aria-pressed:bg-light-on-surface aria-pressed:text-light-inverse-on-surface'

const pickClasses =
  'inline-flex min-w-9 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1 font-mono text-label-sm text-light-on-surface transition-colors hover:border-light-on-surface aria-pressed:border-light-on-surface aria-pressed:bg-light-on-surface aria-pressed:text-light-inverse-on-surface'

// Recuerda la opción elegida en cada producto: { 'polo-paddock': 'L' }
const selected = {}
const optionOf = (product) => selected[product.id] ?? getDefaultOption(product)

function optionPicker(product) {
  if (!product.options) return ''
  const current = optionOf(product)

  const pills = product.options
    .map(
      (o) => `
      <button type="button" data-pick="${o.label}" aria-pressed="${o.label === current}" class="${pickClasses}">
        ${o.label}
      </button>`,
    )
    .join('')

  return `
    <div class="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label="${product.optionLabel}">
      <span class="font-mono text-label-sm uppercase text-light-on-surface-variant">${product.optionLabel}:</span>
      ${pills}
    </div>`
}

function productAction(product) {
  // Sin precio: el botón lleva al formulario de personalizar
  if (product.price === null) {
    return `
      <a href="#personalizar"
         class="inline-flex w-full items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 font-label text-label-lg text-light-on-surface transition-colors hover:bg-light-surface-container-low">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">tune</span>
        Configurar pedido
      </a>`
  }

  return `
    <button type="button" data-add-cart data-id="${product.id}" data-option="${optionOf(product)}"
      class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container">
      <span class="material-symbols-outlined text-title-md" aria-hidden="true">add_shopping_cart</span>
      Agregar al carrito
    </button>`
}

function productCard(product) {
  const isQuote = product.price === null
  const priceLabel = isQuote
    ? 'Cotizar'
    : formatPrice(getUnitPrice(product, optionOf(product)))
  const priceColor = isQuote ? 'text-light-primary' : 'text-light-on-surface'

  return `
    <article data-product="${product.id}" class="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest transition-colors hover:border-light-outline">
      <div class="flex flex-col">
        <div class="relative grid aspect-3/4 place-items-center overflow-hidden bg-light-surface-container-low">
          <span class="material-symbols-outlined text-headline-lg text-light-outline" aria-hidden="true">image</span>
          <img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async"
             width="600" height="800" onerror="this.remove()"
             class="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div class="flex flex-col gap-2 p-5">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="font-title text-title-lg text-light-on-surface">${product.name}</h3>
              <p class="font-mono text-label-sm text-light-on-surface-variant">${product.tag}</p>
            </div>
            <span data-price class="font-mono text-mono-md tabular-nums ${priceColor}">${priceLabel}</span>
          </div>
          <p class="text-pretty font-body text-body-sm text-light-on-surface-variant">${product.description}</p>
          ${optionPicker(product)}
        </div>
      </div>
      <footer class="px-5 pb-5 pt-1">${productAction(product)}</footer>
    </article>`
}

export function initCatalog() {
  const grid = document.getElementById('product-grid')
  const filters = document.getElementById('catalog-filters')
  if (!grid || !filters) return

  // Zona bajo la cuadrícula: botón "Ver más"
  const footer = document.createElement('div')
  footer.className = 'flex justify-center'
  grid.insertAdjacentElement('afterend', footer)

  let current = 'todos'
  let visibleCount = PAGE_SIZE

  const countOf = (id) =>
    id === 'todos' ? products.length : products.filter((p) => p.category === id).length

  // Chips con contador: "Todos (12)"
  filters.innerHTML = categories
    .map(
      (c) => `
      <button type="button" data-filter="${c.id}" aria-pressed="${c.id === 'todos'}" class="${chipClasses}">
        ${c.label}
        <span class="font-mono text-label-sm opacity-70">(${countOf(c.id)})</span>
      </button>`,
    )
    .join('')

  function render() {
    filters.querySelectorAll('[data-filter]').forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === current))
    })

    const all =
      current === 'todos' ? products : products.filter((p) => p.category === current)
    const shown = all.slice(0, visibleCount)
    const remaining = all.length - shown.length

    grid.innerHTML = shown.map(productCard).join('')
    footer.innerHTML =
      remaining > 0
        ? `<button type="button" data-load-more
             class="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-7 py-3 font-label text-label-lg text-light-on-surface transition-colors hover:border-light-on-surface">
             Ver más
             <span class="font-mono text-label-sm text-light-on-surface-variant">(${remaining})</span>
             <span class="material-symbols-outlined text-title-md" aria-hidden="true">expand_more</span>
           </button>`
        : ''
  }

  function applyFilter(categoryId) {
    current = categoryId
    visibleCount = PAGE_SIZE
    render()
  }

  filters.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]')
    if (chip) applyFilter(chip.dataset.filter)
  })

  footer.addEventListener('click', (e) => {
    if (e.target.closest('[data-load-more]')) {
      visibleCount += PAGE_SIZE
      render()
    }
  })

  // Elegir talla, medida o tamaño: actualiza solo esa tarjeta (precio y botón)
  grid.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-pick]')
    if (!pick) return

    const card = pick.closest('[data-product]')
    const product = findProduct(card.dataset.product)
    const option = pick.dataset.pick

    selected[product.id] = option
    card.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.pick === option))
    })
    card.querySelector('[data-price]').textContent = formatPrice(
      getUnitPrice(product, option),
    )
    card.querySelector('[data-add-cart]').dataset.option = option
  })

  // Los enlaces del hero y de las colecciones también filtran
  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => applyFilter(link.dataset.filterJump))
  })

  render()
}