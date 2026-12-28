// Galería "Trabajos realizados & entregas".
//
// PARA AÑADIR UNA FOTO: copia una línea, cambia "src" y "alt" y guarda.
// Guarda las fotos en public/images/trabajos/  (WebP, unos 800 px de ancho).
//
// type: 'portrait' → foto vertical (4:5)
//       'square'   → foto cuadrada (1:1)
//       'pair'     → dos fotos apiladas en una misma columna
//                    (flip: true cambia cuál de las dos es más alta)
//
// El orden de este archivo es el orden en la galería.
export const galleryItems = [
  {
    type: 'square',
    src: '/images/trabajos/Proyecto_ropa_002.webp',
    alt: 'Clientes junto a un Porsche clásico en un evento de coches',
  },
  
  {
    type: 'pair',
    images: [
      { src: '/images/trabajos/Proyecto_ropa_m2.webp', alt: 'Tres cuadros enmarcados de coches rojos en una pared' },
      { src: '/images/trabajos/Proyecto_ropa_001.webp', alt: 'Camisetas de diferentes marcas, en estampado.' },
    ],
  },
  {
    type: 'portrait',
    src: '/images/trabajos/Proyecto_001.webp',
    alt: 'Caja de pedido abierta con polo y stickers de M2 Arte Racing',
  },
  {
    type: 'portrait',
    src: '/images/trabajos/Proyecto_002.webp',
    alt: 'Póster de Porsche enmarcado en un garaje con sillón de cuero',
  },
  {
    type: 'pair',
    flip: true,
    images: [
      { src: '/images/trabajos/Proyecto_calendario.webp', alt: 'Calendarios disponibles en tus primeras compras' },
      { src: '/images/trabajos/Proyecto_calendario_002.webp', alt: 'Calendarios disponibles en tus primeras compras' },
    ],
  },
]