/**
 * ==========================================================================
 * CATÁLOGO DE MATERIALES — 4 FAMILIAS DE SUPERFICIES
 * Dodera Hermanos Marmolería (DH Mármoles)
 *
 * Rutas específicas pendientes de desarrollo futuro:
 * - /materiales/granito
 * - /materiales/cuarzo
 * - /materiales/sinterizados
 * - /materiales/marmol
 * Mientras tanto, `href` conserva la consulta funcional directa por WhatsApp
 * sin generar enlaces rotos (404).
 * ==========================================================================
 */

import { getWhatsAppUrl } from '../config/site';

/**
 * Flag global para la beta privada: las fotografías actuales son ilustrativas
 * hasta incorporar el muestrario definitivo de placas del Drive.
 */
export const MATERIALES_MEDIA_IS_PROVISIONAL = false;

export interface MaterialFamily {
  id: 'granito' | 'cuarzo' | 'sinterizados' | 'marmol';
  code: string;
  name: string;
  exploreLabel: string;
  referenceNote: string;
  primaryImage: string;
  detailImage?: string;
  alt: string;
  detailAlt?: string;
  href: string;
  pendingRoute: string;
  isProvisional: boolean;
}

export const MATERIALES_HERO_CONTENT = {
  eyebrow: 'CATÁLOGO / MATERIALES',
  title: 'El carácter de cada material.',
  description: 'Explorá nuestras cuatro familias: granito, cuarzo, sinterizados y mármol.'
} as const;

export const MATERIALES_PROVISIONAL_NOTICE =
  'Imágenes ilustrativas de referencia. El catálogo completo de placas y modelos se incorporará próximamente.';

export const MATERIALES_FAMILIES: MaterialFamily[] = [
  {
    id: 'granito',
    code: 'M / 01',
    name: 'GRANITO',
    exploreLabel: 'EXPLORAR GRANITO',
    referenceNote: '24 modelos',
    primaryImage: '/assets/materiales/01-granito.webp',
    detailImage: '/assets/materiales/01-granito-hover.webp',
    alt: 'Placa de granito natural Blue Night con vetas oscuras y doradas',
    detailAlt: 'Isla y mesada de cocina realizada en granito natural Blue Night',
    href: '/materiales/granito',
    pendingRoute: '/materiales/granito',
    isProvisional: false
  },
  {
    id: 'cuarzo',
    code: 'M / 02',
    name: 'CUARZO',
    exploreLabel: 'EXPLORAR CUARZO',
    referenceNote: '88 modelos',
    primaryImage: '/assets/materiales/02-cuarzo.webp',
    detailImage: '/assets/materiales/02-cuarzo-hover.webp',
    alt: 'Placa de cuarzo Palisades Gold con vetas cálidas sutiles',
    detailAlt: 'Cocina con isla en cascada y alzada retroiluminada en cuarzo Palisades Gold',
    href: '/materiales/cuarzo',
    pendingRoute: '/materiales/cuarzo',
    isProvisional: false
  },
  {
    id: 'sinterizados',
    code: 'M / 03',
    name: 'SINTERIZADOS',
    exploreLabel: 'EXPLORAR SINTERIZADOS',
    referenceNote: '103 modelos',
    primaryImage: '/assets/materiales/03-sinterizados.webp',
    detailImage: '/assets/materiales/03-sinterizados-hover.webp',
    alt: 'Placa de superficie sinterizada Coralina en tono arena natural',
    detailAlt: 'Mesada y alzada continua realizadas en superficie sinterizada Coralina',
    href: '/materiales/sinterizados',
    pendingRoute: '/materiales/sinterizados',
    isProvisional: false
  },
  {
    id: 'marmol',
    code: 'M / 04',
    name: 'MÁRMOL',
    exploreLabel: 'EXPLORAR MÁRMOL',
    referenceNote: '32 modelos',
    primaryImage: '/assets/materiales/04-marmol.webp',
    detailImage: '/assets/materiales/04-marmol-hover.webp',
    alt: 'Placa de mármol natural Tundra Grey con vetas orgánicas grises',
    detailAlt: 'Mesada y bacha monolítica esculpida en mármol natural Tundra Grey',
    href: '/materiales/marmol',
    pendingRoute: '/materiales/marmol',
    isProvisional: false
  }
];

export const MATERIALES_PREFOOTER_CONTENT = {
  question: '¿No sabés qué material elegir?',
  actionLabel: 'Consultanos →',
  actionMessage:
    'Hola Dodera Hermanos Marmolería, quisiera asesoramiento para elegir el material adecuado para mi proyecto.'
} as const;
