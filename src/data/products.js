// 1) Categorías (tal como las tienes; el orden de aquí es el de los chips)
export const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'cuadros', label: 'Cuadros' },
  { id: 'ropa', label: 'Polos y Ropa' },
  { id: 'stickers', label: 'Stickers Vinilo' },
]

// 2) Subfiltros: aparecen al elegir una categoría (por ahora solo cuadros)
export const styleFilters = {
  cuadros: {
    label: 'Estilo de cuadro',
    all: 'Todos los cuadros',
    items: [
      { id: 'caracteristicas', label: 'Diseño Técnico' },
      { id: 'clasico', label: 'Estilo Clásico' },
      { id: 'motos', label: 'Motocicletas' },
      { id: 'circuito', label: 'Trazados Racing' },
    ],
  },
}

// 3) Opción Lámina / Con marco, compartida por todos los cuadros.
// "extra" se SUMA al precio de la medida: un número fijo o un precio por medida.
// ¡Los extras son de ejemplo! Pon los tuyos.
const LAMINA_O_MARCO = {
  label: 'Opción',
  default: 'Lámina',
  choices: [
    { label: 'Lámina', extra: 0 },
    {
      label: 'Con marco',
      extra: {
        '30x40': 14,
        '40x50': 18,
        '50x70': 17,
        '70x100': 25,
        A4: 6,
        A3: 9,
        default: 15, // para cualquier medida que no esté en la lista
      },
    },
  ],
}

const baseProducts = [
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/shelby-gt350.webp',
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
     { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/gtimk2.webp',
    alt: 'Cuadro Golf GTI MK2 enmarcado',
  },

   {
    id: 'cuadro-cupra-ibiza-amarillo',
    category: 'cuadros',
    name: 'Cuadro Cupra Seat Ibiza   ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
     { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/cupra-ibiza.webp',
    alt: 'Cuadro  CUPRA Seat Ibiza  enmarcado',
  },

   {
    id: 'cuadro-i20-wrc-hiunday',
    category: 'cuadros',
    name: 'Cuadro Hyundai i20 WRC ',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
     { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/i20_performance.webp',
    alt: 'Cuadro Hyundai i20 WRC enmarcado',
  },

   {
    id: 'cuadro-Mustang-boss-429',
    category: 'cuadros',
    name: 'Cuadro Mustang Boss 429',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
     { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/Mustang_boss_429.webp',
    alt: 'Cuadro  Mustang Boss 429 enmarcado',
  },

   // ===== A COTIZAR: lleva al formulario de personalizar para caracteristicas=====
  {
    id: 'cuadro-Personalizado-caracteristicas',
    category: 'cuadros',
    name: 'Personalizado',
    style: 'caracteristicas', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Podemos personalizar tu coche, escribenos como te gustaria',
    price: null,
    finish: null,
    image: '/images/personalizado_caracteristicas.webp',
    alt: 'Cuadro para personalizar tu propio coche enmarcado',
  },

  {
    id: 'cuadro-maserati-amarillo',
    category: 'cuadros',
    name: 'Cuadro Maserati Ghibli',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Ilustración clásica en papel museográfico 170g.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/clasicos/clasico_maserati_amarillo.webp',
    alt: 'Cuadro Maserati Ghibli enmarcado',
  },
  
  {
    id: 'cuadro-lamborguini-naranja',
    category: 'cuadros',
    name: 'Cuadro Lamborguini Miura',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/clasicos/clasico_lamborguini_naranja.webp',
    alt: 'Cuadro Lamborguini Miura enmarcado',
  },

   {
    id: 'cuadro-ferrari-250',
    category: 'cuadros',
    name: 'Cuadro Ferrari 250 GTO',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/clasicos/clasico_ferrari_250.webp',
    alt: 'Cuadro Ferrari 250 GTO enmarcado',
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
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '50x70', // opcional: si lo quitas, queda la primera
    image: '/images/clasicos/Clasico_f40_blanco.webp',
    alt: 'Cuadro Ferrari F40 enmarcado',
  },
  
  {
    id: 'cuadro-subaru-wrc-clasico',
    category: 'cuadros',
    name: ' Cuadro Subaru Impreza WRC',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/clasicos/clasico_subaru_azul.webp',
    alt: 'Cuadro Subaru Impreza WRC enmarcado',
  },

   {
    id: 'cuadro-Corvette-c1',
    category: 'cuadros',
    name: 'Cuadro Corvette C1',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/clasicos/clasico_corvette_c1.webp',
    alt: 'Cuadro Corvette C1 enmarcado',
  },
    
  // ===== A COTIZAR: lleva al formulario de personalizar para clasicos=====
  {
    id: 'cuadro-Personalizado-clasicos',
    category: 'cuadros',
    name: 'Personalizado',
    style: 'clasico', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Podemos personalizar tu coche, escribenos como te gustaria',
    price: null,
    finish: null,
    image: '/images/clasicos/personalizacion_clasico.webp',
    alt: 'Cuadro Mustang GT enmarcado',
  },

  // ===== Apartado de Motocicletas =====

  {
    id: 'cuadro-moto-triumph-negro',
    category: 'cuadros',
    name: 'Cuadro Triumph Rocket III',
    style: 'motos', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/motocicletas/moto_triumph_negro.webp',
    alt: 'Cuadro Triumph Rocket III enmarcado',
  },

  {
    id: 'cuadro-yamaha-amarillo',
    category: 'cuadros',
    name: 'Cuadro Yamaha World Champion',
    style: 'motos', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/motocicletas/moto_yamaha_amarillo.webp',
    alt: 'Cuadro Yamaha World Champion enmarcado',
  },

  {
    id: 'cuadro-bmw-1000',
    category: 'cuadros',
    name: 'Cuadro BMW S 1000 RR',
    style: 'motos', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/motocicletas/moto_bmw_1000.webp',
    alt: 'Cuadro BMW S 1000 RR enmarcado',
  },

    {
    id: 'cuadro-ducati-v4',
    category: 'cuadros',
    name: 'Cuadro Ducati Panigale V4',
    style: 'motos', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/motocicletas/moto_ducati_v4.webp',
    alt: 'Cuadro Ducati Panigale V4 enmarcado',
  },
    
     {
    id: 'cuadro-honda-650r',
    category: 'cuadros',
    name: 'Cuadro Honda CBR 650R',
    style: 'motos', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Fotografía editorial con paspartú libre de ácido.',
    optionLabel: 'Medida (cm)',
    options: [
      { label: '30x40', price: 5 },
      { label: '40x50', price: 7 },
      { label: '50x70', price: 13 },
      { label: '70x100', price: 20 },
    ],
    defaultOption: '40x50',
    image: '/images/motocicletas/moto_honda_650r.webp',
    alt: 'Cuadro Honda CBR 650R enmarcado',
  },
    
  // ===== A COTIZAR: lleva al formulario de personalizar para moto =====
  {
    id: 'cuadro-Personalizado-motocicletas',
    category: 'cuadros',
    name: 'Personalizado',
    style: 'motos', // ← nueva línea
    tag: 'CUADRO · MARCO NEGRO - BLANCO',
    description: 'Podemos personalizar tu coche, escribenos como te gustaria',
    price: null,
    finish: null,
    image: '/images/motocicletas/personalizacion.webp',
    alt: 'Cuadro para cotizar motocicleta enmarcado',
  },


  // ===== ROPA: con tallas =====
  {
    id: 'polo-skyline',
    category: 'ropa',
    name: 'Camiseta Skyline R34 Nissan - Azul Marino',
    tag: 'ROPA · ALGODÓN 240G',
    description: 'Corte boxy relajado con Skyline en el pecho.',
    optionLabel: 'Talla',
    options: [
      { label: 'S', price: 22 },
      { label: 'M', price: 22 },
      { label: 'L', price: 22 },
      { label: 'XL', price: 22 },
    ],
    defaultOption: 'M',
    image: '/images/Nissan-skyline.webp',
    alt: 'Polo Paddock Crema 240g',
  },

  {
    id: 'polo-mustang',
    category: 'ropa',
    name: 'Camiseta Ford Shelby GT500 "Eleanor" -  Blanco',
    tag: 'ROPA · ALGODÓN 240G',
    description: 'Corte boxy relajado con Skyline en el pecho.',
    optionLabel: 'Talla',
    options: [
      { label: 'S', price: 22 },
      { label: 'M', price: 22 },
      { label: 'L', price: 22 },
      { label: 'XL', price: 22 },
    ],
    defaultOption: 'M',
    image: '/images/ropa_ford_shelby_gt500.webp',
    alt: 'Polo Paddock Crema 240g',
  },
   {
    id: 'polo-subaru-wrc',
    category: 'ropa',
    name: 'Camiseta Subaru Impreza WRC - Gris',
    tag: 'ROPA · ALGODÓN 240G',
    description: 'Corte boxy relajado con Subaru Impreza WRC en el pecho.',
    optionLabel: 'Talla',
    options: [
      { label: 'S', price: 22 },
      { label: 'M', price: 22 },
      { label: 'L', price: 22 },
      { label: 'XL', price: 22 },
    ],
    defaultOption: 'M',
    image: '/images/subaru-impreza-wrc.webp',
    alt: 'Polo Paddock Crema 240g',
  },
  {
    id: 'polo-paddock',
    category: 'ropa',
    name: 'Polo Paddock Crema',
    tag: 'ROPA · ALGODÓN 240G',
    description: 'Corte boxy relajado con emblema M2 bordado en pecho.',
    optionLabel: 'Talla',
    options: [
      { label: 'S', price: 30 },
      { label: 'M', price: 30 },
      { label: 'L', price: 30 },
      { label: 'XL', price: 30 },
    ],
    defaultOption: 'M',
    image: '/images/polo-paddock.jpg',
    alt: 'Polo Paddock Crema 240g',
  },
  {
    id: 'polo-apex',
    category: 'ropa',
    name: 'Camiseta Apex Carbón',
    tag: 'ROPA · SERIGRAFÍA MATE',
    description: 'Estampado geométrico en espalda con tinta plastisol mate.',
    optionLabel: 'Talla',
    options: [
     { label: 'S', price: 22 },
      { label: 'M', price: 22 },
      { label: 'L', price: 22 },
      { label: 'XL', price: 22 },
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

// 5) Todos los cuadros reciben la opción Lámina / Con marco automáticamente.
// Para que un cuadro concreto NO la tenga, ponle dentro:  finish: null,
export const products = baseProducts.map((p) =>
  p.category === 'cuadros' && p.finish === undefined
    ? { ...p, finish: LAMINA_O_MARCO }
    : p,
)