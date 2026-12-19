import { products } from '../data/products.js'

export const formatPrice = (value) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value)

export const findProduct = (id) => products.find((p) => p.id === id)

// Opción preseleccionada (talla, medida o tamaño)
export function getDefaultOption(product) {
  if (!product.options) return ''
  return product.defaultOption ?? product.options[0].label
}

// Precio de una unidad según la opción elegida
export function getUnitPrice(product, optionLabel) {
  if (!product.options) return product.price
  const option =
    product.options.find((o) => o.label === optionLabel) ?? product.options[0]
  return option.price
}