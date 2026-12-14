/**
 * ==========================================================================
 * DATOS DE OBRAS DESTACADAS — DODERA HERMANOS MARMOLERÍA
 * Fotografías y fichas de proyectos para Homepage y Galería.
 * ==========================================================================
 */

/**
 * Flag de beta privada: las tarjetas actuales de 02 / Obras muestran fotos de referencia
 * hasta recibir la selección final de obras reales para la Galería definitiva.
 */
export const OBRAS_GALLERY_IS_PROVISIONAL = false;

export interface ObraItem {
  id: string;
  title: string;
  specs: string;
  image: string;
  imageAlt: string;
  category?: string;
  isProvisionalPhoto?: boolean;
}

export const OBRAS_PROVISIONAL_NOTICE =
  'Imágenes ilustrativas. Las fotografías de obras realizadas se incorporarán próximamente.';

export const OBRAS_DESTACADAS: ObraItem[] = [
  {
    id: 'cocina-residencial',
    title: 'Cocinas e islas centrales',
    specs: 'Superficies continuas e integración a medida',
    image: '/assets/obras/obra-real-01-isla.webp',
    imageAlt: 'Isla central en cascada de granito oscuro con bacha integrada realizada por Dodera Hermanos Marmolería',
    category: 'Cocinas e Islas',
    isProvisionalPhoto: false
  },
  {
    id: 'bano-principal',
    title: 'Mesadas y bachas integradas',
    specs: 'Encuentros limpios y terminaciones a medida',
    image: '/assets/obras/obra-real-02-mesada-bacha.webp',
    imageAlt: 'Mesada blanca de cocina con bacha de acero inoxidable y revestimiento veteado realizada por Dodera Hermanos Marmolería',
    category: 'Mesadas y Bachas',
    isProvisionalPhoto: false
  },
  {
    id: 'quincho-galeria',
    title: 'Mesadas de cocina a medida',
    specs: 'Superficies continuas y terminaciones de precisión',
    image: '/assets/obras/obra-real-03-mesada-cocina.webp',
    imageAlt: 'Mesada continua de cocina en piedra clara veteada con bacha negra realizada por Dodera Hermanos Marmolería',
    category: 'Mesadas a Medida',
    isProvisionalPhoto: false
  }
];

export const GALERIA_COMPLETA: ObraItem[] = [
  ...OBRAS_DESTACADAS,
  {
    id: 'isla-calacatta-central',
    title: 'Espacios residenciales de gran escala',
    specs: 'Imágenes ilustrativas de referencia arquitectónica',
    image: '/assets/hero/hero-obra-principal.jpg',
    imageAlt: 'Ambiente de cocina con isla central en piedra',
    category: 'Cocinas e Islas',
    isProvisionalPhoto: true
  },
  {
    id: 'pileta-integrada-piedra',
    title: 'Piletas y mesadas monolíticas',
    specs: 'Imágenes ilustrativas de referencia en taller',
    image: '/assets/catalogos/02-piletas.jpg',
    imageAlt: 'Pileta y mesada continua en piedra',
    category: 'Piletas y Bachas',
    isProvisionalPhoto: true
  },
  {
    id: 'consola-recibidor-marmol',
    title: 'Mobiliario en piedra y hierro',
    specs: 'Imágenes ilustrativas de piezas de apoyo a medida',
    image: '/assets/catalogos/03-mesas-arrime.jpg',
    imageAlt: 'Mesa de arrime con tapa de piedra y base metálica',
    category: 'Mobiliario',
    isProvisionalPhoto: true
  }
];
