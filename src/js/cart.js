import { config } from '../data/config.js'
import { describeOption, findProduct, formatPrice, getUnitPrice } from './productUtils.js'

const STORAGE_KEY = 'm2-cart-v3'

const emptyMessage = `
  <p class="py-8 text-center font-body text-body-md text-light-on-surface-variant">
    Tu carrito está vacío. Agrega un cuadro, polo o pack de stickers.
  </p>`

const successMessage = `
  <div class="rounded-lg bg-light-secondary-container p-5 text-center font-body text-body-md text-light-on-secondary-container">
    ¡Pedido registrado! En breve nos pondremos en contacto contigo para coordinar el envío.
  </div>`

// Un producto es "el mismo" si coinciden id y opción (acabado + medida/talla)
const isSame = (item, id, option) => item.id === id && item.option === option

// Recupera el carrito guardado, descartando productos que ya no existan
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    return saved.filter((item) => {
      const product = findProduct(item.id)
      return product && product.price !== null && item.qty > 0
    })
  } catch {
    return []
  }
}

const linePrice = (item) => getUnitPrice(findProduct(item.id), item.option) * item.qty

function cartLine(item) {
  const product = findProduct(item.id)
  const detail = item.option ? describeOption(product, item.option) : ''
  const ids = `data-id="${item.id}" data-option="${item.option}"`

  return `
    <div class="flex items-start justify-between gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4">
      <div class="flex min-w-0 flex-col gap-1">
        <span class="font-title text-title-md text-light-on-surface">${product.name}</span>
        ${detail ? `<span class="font-mono text-label-sm text-light-on-surface-variant">${detail}</span>` : ''}
        <span class="font-mono text-mono-md tabular-nums text-light-primary">${formatPrice(linePrice(item))}</span>
      </div>
      <div class="flex shrink-0 flex-col items-end gap-2">
        <button type="button" data-action="remove" ${ids} aria-label="Quitar ${product.name}"
          class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors hover:border-light-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>
        </button>
        <div class="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest">
          <button type="button" data-action="decrease" ${ids} aria-label="Restar una unidad"
            class="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">remove</span>
          </button>
          <span class="min-w-6 text-center font-mono text-label-sm tabular-nums">${item.qty}</span>
          <button type="button" data-action="increase" ${ids} aria-label="Sumar una unidad"
            class="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
          </button>
        </div>
      </div>
    </div>`
}

export function initCart() {
  const drawer = document.getElementById('cart-drawer')
  const openBtn = document.getElementById('open-cart-btn')
  const closeBtn = document.getElementById('close-cart-btn')
  const backdrop = document.getElementById('cart-backdrop')
  const countEl = document.getElementById('cart-count')
  const itemsEl = document.getElementById('cart-items')
  const subtotalEl = document.getElementById('cart-subtotal')
  const checkoutBtn = document.getElementById('checkout-btn')
  if (!drawer || !openBtn) return

  let cart = loadCart() // [{ id, option, qty }]

  const total = () => cart.reduce((sum, item) => sum + linePrice(item), 0)

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
      /* si el navegador no deja guardar, el carrito sigue funcionando */
    }
  }

  function render() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)
    countEl.textContent = String(totalItems)
    subtotalEl.textContent = formatPrice(total())
    checkoutBtn.disabled = cart.length === 0
    itemsEl.innerHTML = cart.length === 0 ? emptyMessage : cart.map(cartLine).join('')
  }

  function update() {
    saveCart()
    render()
  }

  function addToCart(id, option) {
    const existing = cart.find((item) => isSame(item, id, option))
    if (existing) existing.qty += 1
    else cart.push({ id, option, qty: 1 })
    update()
  }

  function changeQty(id, option, delta) {
    const item = cart.find((i) => isSame(i, id, option))
    if (!item) return
    item.qty += delta
    if (item.qty <= 0) cart = cart.filter((i) => !isSame(i, id, option))
    update()
  }

  function removeFromCart(id, option) {
    cart = cart.filter((item) => !isSame(item, id, option))
    update()
  }

  function openCart() {
    drawer.classList.remove('hidden')
    document.body.classList.add('overflow-hidden')
    closeBtn.focus()
  }

  function closeCart() {
    drawer.classList.add('hidden')
    document.body.classList.remove('overflow-hidden')
    openBtn.focus()
  }

  function checkout() {
    if (cart.length === 0) return

    if (config.whatsapp) {
      const lines = cart.map((item) => {
        const p = findProduct(item.id)
        const detail = item.option ? ` (${describeOption(p, item.option)})` : ''
        return `• ${item.qty} x ${p.name}${detail} — ${formatPrice(linePrice(item))}`
      })
      const message = `Hola M2 Arte Racing, quiero hacer este pedido:\n\n${lines.join('\n')}\n\nTotal: ${formatPrice(total())}`
      window.open(
        `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener',
      )
    }

    cart = []
    update()
    itemsEl.innerHTML = successMessage
  }

  // Los botones "Agregar al carrito" se vuelven a dibujar al filtrar,
  // por eso escuchamos los clics en todo el documento
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-cart]')
    if (addBtn) {
      addToCart(addBtn.dataset.id, addBtn.dataset.option ?? '')
      openCart()
    }
  })

  itemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]')
    if (!btn) return
    const { action, id, option } = btn.dataset
    if (action === 'increase') changeQty(id, option, 1)
    if (action === 'decrease') changeQty(id, option, -1)
    if (action === 'remove') removeFromCart(id, option)
  })

  openBtn.addEventListener('click', openCart)
  closeBtn.addEventListener('click', closeCart)
  backdrop.addEventListener('click', closeCart)
  checkoutBtn.addEventListener('click', checkout)

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) closeCart()
  })

  render()
}