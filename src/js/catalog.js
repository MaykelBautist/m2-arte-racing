import { categories, products, styleFilters } from '../data/products.js'
import {
  buildKey,
  findProduct,
  formatPrice,
  getDefaultSelection,
  getUnitPrice,
} from './productUtils.js'

// ===== AJUSTE =====
const PAGE_SIZE = 9 // cuántos productos se ven, y cuántos suma cada "Ver más"

// Los chips y las opciones cambian de estilo solos según aria-pressed
const chipClasses =
  'inline-flex items-center justify-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2 font-label text-label-lg text-light-on-surface transition-colors hover:border-light-on-surface aria-pressed:border-light-on-surface aria-pressed:bg-light-on-surface aria-pressed:text-light-inverse-on-surface'

const styleChipClasses =
  'inline-flex items-center justify-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-1.5 font-label text-label-lg text-light-on-surface transition-colors hover:border-light-on-surface aria-pressed:border-accent aria-pressed:bg-light-secondary-container aria-pressed:text-light-on-secondary-container'

const pickClasses =
  'inline-flex min-w-9 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1 font-mono text-label-sm text-light-on-surface transition-colors hover:border-light-on-surface aria-pressed:border-light-on-surface aria-pressed:bg-light-on-surface aria-pressed:text-light-inverse-on-surface'

// id de estilo → texto ("clasico" → "Clásicos · Solo foto")
const styleLabels = Object.fromEntries(
  Object.values(styleFilters).flatMap((group) =>
    group.items.map((item) => [item.id, item.label]),
  ),
)

// id de categoría → texto ("ropa" → "Polos y Ropa")
const categoryLabels = Object.fromEntries(categories.map((c) => [c.id, c.label]))

// ===== BÚSQUEDA =====
// Quita tildes y mayúsculas: "Pórsche" y "porsche" son lo mismo
const normalize = (text) =>
  String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

// Texto donde se busca de cada producto (se prepara una sola vez)
const searchText = new Map(
  products.map((p) => [
    p.id,
    normalize(
      [p.name, p.description, p.tag, categoryLabels[p.category], styleLabels[p.style]].join(' '),
    ),
  ]),
)

// Un producto coincide si contiene TODAS las palabras escritas
const matchesQuery = (product, query) =>
  normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => searchText.get(product.id).includes(word))

// ===== OPCIONES ELEGIDAS EN CADA TARJETA =====
// { 'cuadro-x': { size: '50x70', finish: 'Con marco' } }
const selected = {}
const selectionOf = (product) => selected[product.id] ?? getDefaultSelection(product)
const keyOf = (product) => buildKey(product, selectionOf(product))

function pickerRow(label, group, labels, current) {
  const pills = labels
    .map(
      (l) => `
      <button type="button" data-pick="${l}" data-group="${group}" aria-pressed="${l === current}" class="${pickClasses}">
        ${l}
      </button>`,
    )
    .join('')

  return `
    <div class="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label="${label}">
      <span class="font-mono text-label-sm uppercase text-light-on-surface-variant">${label}:</span>
      ${pills}
    </div>`
}

function optionPicker(product) {
  const selection = selectionOf(product)
  let html = ''
  if (product.finish) {
    html += pickerRow(
      product.finish.label,
      'finish',
      product.finish.choices.map((c) => c.label),
      selection.finish,
    )
  }
  if (product.options) {
    html += pickerRow(
      product.optionLabel,
      'size',
      product.options.map((o) => o.label),
      selection.size,
    )
  }
  return html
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
    <button type="button" data-add-cart data-id="${product.id}" data-option="${keyOf(product)}"
      class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container">
      <span class="material-symbols-outlined text-title-md" aria-hidden="true">add_shopping_cart</span>
      Agregar al carrito
    </button>`
}

function productCard(product) {
  const isQuote = product.price === null
  const priceLabel = isQuote ? 'Cotizar' : formatPrice(getUnitPrice(product, keyOf(product)))
  const priceColor = isQuote ? 'text-light-primary' : 'text-light-on-surface'
  const kicker = product.style
    ? `<p class="font-mono text-label-sm uppercase text-light-primary">${styleLabels[product.style] ?? ''}</p>`
    : ''
  const tag = product.tag
    ? `<p class="font-mono text-label-sm text-light-on-surface-variant">${product.tag}</p>`
    : ''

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
          ${kicker}
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="font-title text-title-lg text-light-on-surface">${product.name}</h3>
              ${tag}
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

  // Buscador (opcional: si no existe en el HTML, la tienda funciona igual)
  const searchForm = document.getElementById('catalog-search-form')
  const searchInput = document.getElementById('catalog-search')
  const searchClear = document.getElementById('catalog-search-clear')

  // Fila de subfiltros (estilo de cuadro) y línea de resultados, encima de la cuadrícula
  const styleBar = document.createElement('div')
  grid.insertAdjacentElement('beforebegin', styleBar)

  const resultsInfo = document.createElement('p')
  resultsInfo.setAttribute('aria-live', 'polite')
  grid.insertAdjacentElement('beforebegin', resultsInfo)

  // Zona bajo la cuadrícula: botón "Ver más"
  const footer = document.createElement('div')
  grid.insertAdjacentElement('afterend', footer)

  let current = 'todos'
  let currentStyle = 'todos'
  let visibleCount = PAGE_SIZE
  let query = '' // texto escrito en el buscador

  // Un producto pasa si no hay búsqueda o si coincide con ella
  const hits = (product) => !query || matchesQuery(product, query)

  const inCategory = (id) =>
    id === 'todos' ? products : products.filter((p) => p.category === id)

  // Cuántos productos de una categoría coinciden con la búsqueda actual
  const countOf = (id) => inCategory(id).filter(hits).length

  // Chips de categoría con contador: "Todos (27)"
  filters.innerHTML = categories
    .map(
      (c) => `
      <button type="button" data-filter="${c.id}" aria-pressed="${c.id === 'todos'}" class="${chipClasses}">
        ${c.label}
        <span data-count="${c.id}" class="font-mono text-label-sm opacity-70">(${countOf(c.id)})</span>
      </button>`,
    )
    .join('')

  function renderStyleBar() {
    const group = styleFilters[current]
    if (!group) {
      styleBar.className = 'hidden'
      styleBar.innerHTML = ''
      return
    }

    styleBar.className = 'flex flex-wrap items-center gap-2'
    const items = [{ id: 'todos', label: group.all }, ...group.items]
    const count = (id) =>
      inCategory(current).filter((p) => (id === 'todos' || p.style === id) && hits(p)).length

    styleBar.innerHTML = `
      <span class="font-mono text-label-sm uppercase text-light-on-surface-variant">${group.label}:</span>
      ${items
        .map(
          (i) => `
        <button type="button" data-style="${i.id}" aria-pressed="${i.id === currentStyle}" class="${styleChipClasses}">
          ${i.label}
          <span class="font-mono text-label-sm opacity-70">(${count(i.id)})</span>
        </button>`,
        )
        .join('')}`
  }

  function render() {
    filters.querySelectorAll('[data-filter]').forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === current))
    })
    filters.querySelectorAll('[data-count]').forEach((el) => {
      el.textContent = `(${countOf(el.dataset.count)})`
    })
    renderStyleBar()

    let all = inCategory(current)
    if (styleFilters[current] && currentStyle !== 'todos') {
      all = all.filter((p) => p.style === currentStyle)
    }
    all = all.filter(hits)

    // Línea de resultados (textContent: lo escrito nunca se interpreta como HTML)
    if (query.trim()) {
      resultsInfo.className = 'font-body text-body-sm text-light-on-surface-variant'
      resultsInfo.textContent = `${all.length} ${all.length === 1 ? 'resultado' : 'resultados'} para «${query.trim()}»`
    } else {
      resultsInfo.className = 'hidden'
      resultsInfo.textContent = ''
    }

    // Sin resultados
    if (all.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full flex flex-col items-center gap-3 rounded-lg border border-dashed border-light-outline-variant px-6 py-section text-center">
          <span class="material-symbols-outlined text-headline-lg text-light-outline" aria-hidden="true">search_off</span>
          <p class="font-title text-title-md text-light-on-surface">
            ${query.trim() ? 'No encontramos piezas con esa búsqueda' : 'Todavía no hay piezas en esta categoría'}
          </p>
          <p class="font-body text-body-sm text-light-on-surface-variant">
            Prueba con otra palabra o pídenos un diseño a medida.
          </p>
          <div class="flex flex-wrap justify-center gap-3 pt-2">
            ${
              current !== 'todos'
                ? `<button type="button" data-search-all
                     class="inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 font-label text-label-lg text-light-on-surface transition-colors hover:border-light-on-surface">
                     Buscar en todo el catálogo
                   </button>`
                : ''
            }
            <a href="#personalizar"
               class="inline-flex items-center justify-center rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container">
              Pedir diseño a medida
            </a>
          </div>
        </div>`
      footer.className = 'hidden'
      footer.innerHTML = ''
      return
    }

    const shown = all.slice(0, visibleCount)
    const remaining = all.length - shown.length

    grid.innerHTML = shown.map(productCard).join('')
    footer.className = remaining > 0 ? 'flex justify-center' : 'hidden'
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
    currentStyle = 'todos'
    visibleCount = PAGE_SIZE
    render()
  }

  // Borra el texto del buscador (sin volver a dibujar)
  function resetSearch() {
    query = ''
    if (searchInput) searchInput.value = ''
    if (searchClear) searchClear.classList.add('invisible')
  }

  filters.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]')
    if (chip) applyFilter(chip.dataset.filter)
  })

  styleBar.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-style]')
    if (!chip) return
    currentStyle = chip.dataset.style
    visibleCount = PAGE_SIZE
    render()
  })

  footer.addEventListener('click', (e) => {
    if (e.target.closest('[data-load-more]')) {
      visibleCount += PAGE_SIZE
      render()
    }
  })

  // Eventos del buscador
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      query = searchInput.value
      visibleCount = PAGE_SIZE
      searchClear?.classList.toggle('invisible', !query)
      render()
    })
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      resetSearch()
      visibleCount = PAGE_SIZE
      render()
      searchInput?.focus()
    })
  }

  // Al pulsar Enter no se recarga la página: se baja a los resultados
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault()
      searchInput?.blur()
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  grid.addEventListener('click', (e) => {
    // Botón "Buscar en todo el catálogo" (cuando no hay resultados)
    if (e.target.closest('[data-search-all]')) {
      applyFilter('todos')
      return
    }

    // Elegir opción (Lámina / Con marco) o medida: actualiza solo esa tarjeta
    const pick = e.target.closest('[data-pick]')
    if (!pick) return

    const card = pick.closest('[data-product]')
    const product = findProduct(card.dataset.product)
    const { group } = pick.dataset

    selected[product.id] = { ...selectionOf(product), [group]: pick.dataset.pick }

    card.querySelectorAll(`[data-group="${group}"]`).forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn === pick))
    })

    const key = keyOf(product)
    card.querySelector('[data-price]').textContent = formatPrice(getUnitPrice(product, key))
    card.querySelector('[data-add-cart]').dataset.option = key
  })

  // Los enlaces del hero y de las colecciones también filtran
  // (y limpian la búsqueda, para que no se mezcle con la categoría que eliges)
  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      resetSearch()
      applyFilter(link.dataset.filterJump)
    })
  })

  render()
}