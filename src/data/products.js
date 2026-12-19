export const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'cuadros', label: 'Cuadros' },
  { id: 'ropa', label: 'Polos y Ropa' },
  { id: 'stickers', label: 'Stickers Vinilo' },
]

// Subfiltros que aparecen al elegir una categoría (por ahora solo cuadros)
export const styleFilters = {
  cuadros: {
    label: 'Estilo de cuadro',
    all: 'Todos los cuadros',
    items: [
      { id: 'caracteristicas', label: 'Tecnica' },
      { id: 'clasico', label: 'Clasica' },
      { id: 'circuito', label: 'Circuitos' },
    ],
  },
}

export const products = [
  // ===== CUADROS: con medidas =====
  {
    id: 'cuadro-STRATOS',
    category: 'cuadros',
    style: 'caracteristicas', // ← nueva línea
    name: 'Cuadro Lancia Stratos HF V6',
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/LANCIA.webp',
    alt: 'Cuadro Lancia Stratos V6 enmarcado',
  },
  {
    id: 'cuadro-BMW_M3_E30',
    category: 'cuadros',
    style: 'caracteristicas', // ← nueva línea
    name: 'Cuadro BMW M3 E30 ',
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/BMW-E30.webp',
    alt: 'Cuadro BMW M3 E30 enmarcado',
  },
  {
    id: 'cuadro-GR86-CUP-TOYOTA',
    category: 'cuadros',
    name: 'Cuadro Toyota GR86 Cup ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/GR86-CUP.webp',
    alt: 'Cuadro Toyota GR86 Cup enmarcado',
  },

  {
    id: 'cuadro-Toyota_GR',
    category: 'cuadros',
    name: 'Cuadro Toyota GR Yaris',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/gr.webp',
    alt: 'Cuadro Toyota GR Yaris enmarcado',
  },
  {
    id: 'cuadro-SUBARU_WRC',
    category: 'cuadros',
    name: 'Cuadro SUBARU Impreza WRC ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/subaru.webp',
    alt: 'Cuadro SUBARU Impreza WRC enmarcado',
  },
  {
    id: 'cuadro-COBRA_AC',
    category: 'cuadros',
    name: 'Cuadro AC Cobra 427 ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/cobra.webp',
    alt: 'Cuadro AC Cobra 427 enmarcado',
  },

  {
    id: 'cuadro-toyota-gr-yaris',
    category: 'cuadros',
    name: 'Cuadro Toyota GR Yaris WRC ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/YARIS-WRC.webp',
    alt: 'Cuadro Toyota GR Yaris enmarcado',
  },
  {
    id: 'cuadro-BMW-M4',
    category: 'cuadros',
    name: 'Cuadro BMW M4 ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/BMW-M4.webp',
    alt: 'Cuadro BMW M4 enmarcado',
  },

  {
    id: 'cuadro-PORSCHE-911-GT3',
    category: 'cuadros',
    name: 'Cuadro Porsche 911 GT3 ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/PORSCHE-911-GT3.webp',
    alt: 'Cuadro Porsche 911 GT3 enmarcado',
  },
{
    id: 'cuadro-MAZDA-787B',
    category: 'cuadros',
    name: 'Cuadro Mazda 787B ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/MAZDA-787B.webp',
    alt: 'Cuadro Mazda 787B enmarcado',
  },
  {
    id: 'cuadro-PORSCHE-917K',
    category: 'cuadros',
    name: 'Cuadro Porsche 917K ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/PORSCHE-917K.webp',
    alt: 'Cuadro Porsche 917K enmarcado',
  },
  {
    id: 'cuadro-Lancer-EVO-IX',
    category: 'cuadros',
    name: 'Cuadro Mitsubishi EVO IX',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/lancer-evo.webp',
    alt: 'Cuadro Mitsubichi Evo IX enmarcado',
  },
  {
    id: 'cuadro-Lancer-EVO-IX',
    category: 'cuadros',
    name: 'Cuadro Mitsubishi EVO IX',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/lancer-evo.webp',
    alt: 'Cuadro Mitsubichi Evo IX enmarcado',
  },
  
    {
    id: 'cuadro-Nissan-gtr35',
    category: 'cuadros',
    name: 'Cuadro Nissan GT-R35 ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/nissan-gtr.webp',
    alt: 'Cuadro Nissan GT-R35 enmarcado',
  },
  
   {
    id: 'cuadro-shelbygt350',
    category: 'cuadros',
    name: 'Cuadro Shelby GT350R ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/shelby gt350.webp',
    alt: 'Cuadro Shelby GT350R enmarcado',
  },

    {
    id: 'cuadro-golf-gtimk2',
    category: 'cuadros',
    name: 'Cuadro Golf GTI MK2 ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/GTIMK2.webp',
    alt: 'Cuadro Golf GTI MK2 enmarcado',
  },

  {
    id: 'cuadro-ferrari-horizontal',
    category: 'cuadros',
    name: 'Cuadro Ferrari F40',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
       { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/f40-ferrari.webp',
    alt: 'Cuadro Ferrari F40 enmarcado',
  },
  
  {
    id: 'cuadro-M3',
    category: 'cuadros',
    name: 'BMW M3',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
       { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '40x50',
    image: '/images/BMW-M4.png',
    alt: 'Cuadro BMW M3 enmarcado',
  },

   {
    id: 'cuadro-R8',
    category: 'cuadros',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
       { label: '30x40', price: 19 },
      { label: '40x50', price: 25 },
      { label: '50x70', price: 30 },
      { label: '70x100', price: 45 },
    ],
    defaultOption: '40x50',
    image: '/images/Audi-R8.png',
    alt: 'Cuadro Audi A8 enmarcado',
  },
    
  // ===== A COTIZAR: lleva al formulario de personalizar =====
  {
    id: 'cuadro-Personalizado',
    category: 'cuadros',
    name: 'Personalizado',
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Podemos personalizar tu coche, escribenos como te gustaria',
    price: null,
    image: '/images/personalizacion.png',
    alt: 'Cuadro Mustang GT enmarcado',
  },

  // ===== ROPA: con tallas =====
  {
    id: 'polo-paddock',
    category: 'ropa',
    name: 'Polo Paddock Crema',
    tag: 'ROPA · ALGODÓN 240G',
    description: 'Corte boxy relajado con emblema M2 bordado en pecho.',
    optionLabel: 'Talla',
    options: [
      { label: 'S', price: 36 },
      { label: 'M', price: 38 },
      { label: 'L', price: 40 },
    ],
    defaultOption: 'M',
    image: '/images/polo-paddock.jpg',
    alt: 'Polo Paddock Crema 240g',
  },
  {
    id: 'polo-apex',
    category: 'ropa',
    name: 'Polo Apex Carbón',
    tag: 'ROPA · SERIGRAFÍA MATE',
    description: 'Estampado geométrico en espalda con tinta plastisol mate.',
    optionLabel: 'Talla',
    options: [
      { label: 'M', price: 40 },
      { label: 'L', price: 42 },
      { label: 'XL', price: 44 },
    ],
    defaultOption: 'L',
    image: '/images/polo-apex.jpg',
    alt: 'Polo Apex Carbón con estampado dorsal',
  },

  // ===== STICKERS: con tamaños =====
  {
    id: 'pack-trackday',
    category: 'stickers',
    name: 'Pack Vinilo Trackday x6',
    tag: 'STICKERS · VINILO LAMINADO UV',
    description: 'Resistentes al lavado a presión y sol directo hasta 5 años.',
    optionLabel: 'Tamaño',
    options: [
      { label: '5 cm', price: 12 },
      { label: '8 cm', price: 14 },
      { label: '12 cm', price: 18 },
    ],
    defaultOption: '8 cm',
    image: '/images/pack-trackday.jpg',
    alt: 'Pack de 6 stickers en vinilo Trackday',
  },
  {
    id: 'pack-dorsales',
    category: 'stickers',
    name: 'Pack Vinilo Dorsales x6',
    tag: 'STICKERS · VINILO LAMINADO UV',
    description: 'Resistentes al lavado a presión y sol directo hasta 5 años.',
    optionLabel: 'Tamaño',
    options: [
      { label: '5 cm', price: 12 },
      { label: '8 cm', price: 14 },
      { label: '12 cm', price: 18 },
    ],
    defaultOption: '8 cm',
    image: '/images/pack-dorsales.jpg',
    alt: 'Pack de 6 stickers en vinilo Trackday',
  },
  {
    id: 'pack-visera',
    category: 'stickers',
    name: 'Pack Vinilo Visera x6',
    tag: 'STICKERS · VINILO LAMINADO UV',
    description: 'Resistentes al lavado a presión y sol directo hasta 5 años.',
    optionLabel: 'Tamaño',
    options: [
      { label: '5 cm', price: 12 },
      { label: '8 cm', price: 14 },
      { label: '12 cm', price: 18 },
    ],
    defaultOption: '8 cm',
    image: '/images/pack-visera.jpg',
    alt: 'Pack de 6 stickers en vinilo Visera',
  },
  {
    id: 'pack-trackday',
    category: 'stickers',
    name: 'Pack Vinilo Marcs x6',
    tag: 'STICKERS · VINILO LAMINADO UV',
    description: 'Resistentes al lavado a presión y sol directo hasta 5 años.',
    optionLabel: 'Tamaño',
    options: [
      { label: '5 cm', price: 12 },
      { label: '8 cm', price: 14 },
      { label: '12 cm', price: 18 },
    ],
    defaultOption: '8 cm',
    image: '/images/pack_marc.jpg',
    alt: 'Pack de 6 stickers en vinilo Trackday',
  },
  

  // ===== A COTIZAR: lleva al formulario de personalizar =====
  {
    id: 'vinilo-custom',
    category: 'stickers',
    name: 'Vinilo Personalizado',
    tag: 'A MEDIDA · DESDE 10 UNIDADES',
    description: 'Tu dorsal, logo de club o diseño en vinilo de corte o troquelado.',
    price: null,
    image: '/images/coleccion-stickers.jpg',
    alt: 'Stickers en vinilo personalizados a medida',
  },
]