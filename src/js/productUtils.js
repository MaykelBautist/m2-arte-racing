import { products } from '../data/products.js'

// Si un producto tiene "finish", la opción se guarda como "Con marco|50x70"
const SEP = '|'

export const formatPrice = (value) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value)

export const findProduct = (id) => products.find((p) => p.id === id)

// Selección inicial de un producto: { size, finish }
export function getDefaultSelection(product) {
  return {
    size: product.options ? (product.defaultOption ?? product.options[0].label) : '',
    finish: product.finish
      ? (product.finish.default ?? product.finish.choices[0].label)
      : '',
  }
}

// Se mantiene por compatibilidad con código anterior
export const getDefaultOption = (product) => getDefaultSelection(product).size

// Une medida/talla y acabado en un solo texto, que es lo que guarda el carrito
export const buildKey = (product, { size, finish }) =>
  product.finish ? `${finish}${SEP}${size}` : size

export function parseKey(product, key = '') {
  if (!product.finish) return { size: key, finish: '' }
  // Carritos antiguos (sin acabado): se tratan como lámina
  if (!key.includes(SEP)) {
    return { size: key, finish: product.finish.default ?? product.finish.choices[0].label }
  }
  const [finish, size] = key.split(SEP)
  return { size, finish }
}

// Extra del acabado: número fijo o precio por medida
function getExtra(choice, size) {
  const extra = choice?.extra ?? 0
  return typeof extra === 'number' ? extra : (extra[size] ?? extra.default ?? 0)
}

// Precio de una unidad = precio de la medida + extra del acabado
export function getUnitPrice(product, key = '') {
  const { size, finish } = parseKey(product, key)
  const option = product.options?.find((o) => o.label === size) ?? product.options?.[0]
  const base = product.options ? option.price : product.price
  if (!product.finish) return base

  const choice =
    product.finish.choices.find((c) => c.label === finish) ?? product.finish.choices[0]
  return base + getExtra(choice, option?.label ?? size)
}

// Texto para el carrito y el mensaje de WhatsApp: "Con marco · 50x70"
export function describeOption(product, key) {
  if (!key) return ''
  if (!product.finish) return `${product.optionLabel}: ${key}`
  const { size, finish } = parseKey(product, key)
  return [finish, size].filter(Boolean).join(' · ')
}