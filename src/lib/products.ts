import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Vaso Terracota',
    price: 45.0,
    category: 'Decoración',
    imageId: 'product-1',
    description: 'Elegante vaso de terracota con un diseño minimalista.',
    longDescription:
      'Añade un toque de calidez rústica a cualquier habitación con este vaso de terracota. Hecho a mano por artesanos, su acabado mate y su forma orgánica lo convierten en una pieza central perfecta, con o sin flores. Su color terroso complementa una variedad de paletas de colores.',
    specifications: {
      Altura: '25cm',
      Diámetro: '15cm',
      Peso: '1.2kg',
    },
    materials: ['Terracota', 'Esmalte no tóxico'],
    reviews: [
      { id: 'r1', author: 'Ana G.', rating: 5, text: '¡Absolutamente hermoso! El color es perfecto.', date: '2023-05-10' },
      { id: 'r2', author: 'Carlos M.', rating: 4, text: 'Muy buena calidad, aunque un poco más pequeño de lo que esperaba.', date: '2023-05-12' },
    ],
  },
  {
    id: '2',
    name: 'Velas Aromáticas',
    price: 25.0,
    category: 'Velas',
    imageId: 'product-2',
    description: 'Set de dos velas de cera de soja con aroma a rosa.',
    longDescription:
      'Crea una atmósfera relajante con nuestro set de velas aromáticas. Con una infusión de aceites esenciales de rosa y lavanda, estas velas de cera de soja se queman limpiamente durante más de 40 horas. Vienen en elegantes frascos de vidrio de color rosa empolvado que sirven como una hermosa decoración por sí mismos.',
    specifications: {
      Contenido: '2x 200g',
      'Tiempo de combustión': 'Aprox. 40 horas por vela',
      Cera: '100% Soja',
    },
    materials: ['Cera de soja', 'Aceites esenciales', 'Frasco de vidrio'],
    reviews: [
      { id: 'r3', author: 'Lucía P.', rating: 5, text: 'El olor es increíble, muy relajante.', date: '2023-06-01' },
    ],
  },
  {
    id: '3',
    name: 'Manta de Algodón',
    price: 79.99,
    category: 'Textiles',
    imageId: 'product-3',
    description: 'Manta suave de algodón tejido en color beige.',
    longDescription:
      'Acurrúcate con nuestra manta de algodón tejido, la compañera perfecta para noches frescas. Hecha de algodón 100% orgánico, es increíblemente suave y transpirable. Su sutil patrón de tejido y su color beige neutro la hacen lo suficientemente versátil para cualquier sofá o cama.',
    specifications: {
      Dimensiones: '130cm x 170cm',
      'Instrucciones de cuidado': 'Lavar a máquina en frío, secar en secadora a baja temperatura',
    },
    materials: ['100% Algodón orgánico'],
    reviews: [
       { id: 'r4', author: 'Javier S.', rating: 5, text: 'Súper suave y de gran calidad. Vale cada céntimo.', date: '2023-04-20' },
       { id: 'r5', author: 'Isabel V.', rating: 5, text: 'El color es precioso y es muy calentita.', date: '2023-04-22' },
    ],
  },
  {
    id: '4',
    name: 'Reloj de Pared Minimalista',
    price: 95.0,
    category: 'Decoración de pared',
    imageId: 'product-4',
    description: 'Reloj de pared minimalista con manecillas doradas.',
    longDescription:
      'Mide el tiempo con estilo con nuestro reloj de pared minimalista. Con una cara limpia y sin números y elegantes manecillas doradas, esta pieza es una declaración de simplicidad moderna. El movimiento de cuarzo silencioso asegura que no te molestará ningún tic-tac.',
    specifications: {
      Diámetro: '30cm',
      Mecanismo: 'Cuarzo silencioso',
      Batería: '1x AA (no incluida)',
    },
    materials: ['Metal', 'Aluminio'],
    reviews: [],
  },
  {
    id: '5',
    name: 'Set de Macetas de Cerámica',
    price: 65.0,
    category: 'Plantas',
    imageId: 'product-5',
    description: 'Set de tres macetas de cerámica en tonos tierra.',
    longDescription:
      'Dale a tus plantas un hogar elegante con nuestro set de tres macetas de cerámica. Con un diseño degradado en tonos terracota y beige, estas macetas añaden un toque de color y textura. Cada maceta incluye un orificio de drenaje y un platillo a juego.',
    specifications: {
      Tamaños: 'Pequeña (10cm), Mediana (15cm), Grande (20cm)',
      'Orificio de drenaje': 'Sí',
    },
    materials: ['Cerámica', 'Esmalte'],
    reviews: [
      { id: 'r6', author: 'Elena R.', rating: 5, text: '¡Son preciosas! Mis plantas se ven geniales en ellas.', date: '2023-07-15' },
    ],
  },
  {
    id: '6',
    name: 'Lámina "Líneas"',
    price: 35.0,
    category: 'Decoración de pared',
    imageId: 'product-6',
    description: 'Lámina de arte abstracto en un marco negro delgado.',
    longDescription:
      'Eleva tus paredes con "Líneas", una cautivadora pieza de arte abstracto. La simplicidad de la obra y el audaz contraste del negro sobre blanco la convierten en un punto focal en cualquier habitación. Impresa en papel de archivo de alta calidad y enmarcada profesionalmente.',
    specifications: {
      Dimensiones: '40cm x 50cm',
      Papel: 'Papel mate de archivo 250g',
      Marco: 'Madera pintada de negro',
    },
    materials: ['Papel', 'Madera', 'Vidrio acrílico'],
    reviews: [
      { id: 'r7', author: 'Marcos B.', rating: 5, text: 'Simple, elegante y exactamente lo que buscaba.', date: '2023-07-02' },
    ],
  },
  {
    id: '7',
    name: 'Cojín Geométrico',
    price: 39.99,
    category: 'Textiles',
    imageId: 'product-7',
    description: 'Cojín decorativo en rosa empolvado con patrón geométrico.',
    longDescription:
      'Añade un toque de color y patrón con nuestro cojín geométrico. La funda, hecha de una mezcla de lino y algodón, presenta un patrón bordado en relieve. El relleno de plumón sintético es suave y de apoyo. El tono rosa empolvado combina a la perfección con nuestra paleta de colores.',
    specifications: {
      Dimensiones: '45cm x 45cm',
      Funda: 'Mezcla de lino y algodón, extraíble con cremallera',
      Relleno: 'Plumón sintético hipoalergénico',
    },
    materials: ['Lino', 'Algodón', 'Poliéster'],
    reviews: [],
  },
  {
    id: '8',
    name: 'Bandeja de Madera Rústica',
    price: 55.0,
    category: 'Cocina',
    imageId: 'product-8',
    description: 'Bandeja de servicio de madera rústica con asas de metal.',
    longDescription:
      'Sirve a tus invitados con estilo o crea una viñeta decorativa en tu mesa de centro con esta bandeja de madera rústica. Hecha de madera de mango recuperada, cada bandeja tiene un grano y carácter únicos. Las asas de metal negro proporcionan un contraste industrial moderno.',
    specifications: {
      Dimensiones: '40cm x 30cm x 5cm',
      Madera: 'Mango recuperado',
    },
    materials: ['Madera de mango', 'Metal'],
    reviews: [
      { id: 'r8', author: 'Sofía L.', rating: 5, text: 'Robusta y hermosa. La uso para todo.', date: '2023-06-25' },
    ],
  },
  {
    id: '9',
    name: 'Cubertería Dorada',
    price: 120.0,
    category: 'Cocina',
    imageId: 'product-9',
    description: 'Juego de cubertería dorada para 4 personas.',
    longDescription:
      'Añade un toque de glamour a tu mesa con este juego de cubertería dorada. Hecho de acero inoxidable con un acabado de titanio dorado, este juego de 16 piezas es duradero y deslumbrante. Perfecto para ocasiones especiales o para elevar tus comidas diarias.',
    specifications: {
      'El juego incluye': '4 tenedores, 4 cuchillos, 4 cucharas, 4 cucharillas',
      'Apto para lavavajillas': 'Sí, pero se recomienda lavar a mano',
    },
    materials: ['Acero inoxidable', 'Recubrimiento de titanio'],
    reviews: [],
  },
  {
    id: '10',
    name: 'Set de Posavasos de Mármol',
    price: 49.0,
    category: 'Cocina',
    imageId: 'product-10',
    description: 'Set de cuatro posavasos de mármol blanco con incrustaciones doradas.',
    longDescription:
      'Protege tus superficies con un toque de lujo. Nuestro set de posavasos está hecho de mármol blanco macizo, cada uno con un patrón de vetas único y una elegante incrustación de latón. Una base de corcho evita arañazos en tus muebles.',
    specifications: {
      Diámetro: '10cm',
      Cantidad: '4 posavasos',
    },
    materials: ['Mármol', 'Latón', 'Corcho'],
    reviews: [
      { id: 'r9', author: 'David F.', rating: 5, text: '¡Son espectaculares! Muy pesados y de alta calidad.', date: '2023-07-21' },
    ],
  },
];
